import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { calculateEndDate } from "../lib/date";
import { processFakePayment } from "../services/payement.service";

export const createSubscription = async (req: any, res: any) => {
  const userId = req.user?.id;
  const { planId } = req.body;

  if (!userId || !planId) {
    return res.status(400).json({ error: "Données manquantes" });
  }

  // Récupérer le plan
  const plan = await prisma.plan.findUnique({ where: { id: Number(planId) } });
  if (!plan) return res.status(404).json({ error: "Plan introuvable" });

  // For free plans, we can mark payment as SUCCEEDED immediately or skip logic
  // But to keep consistency with the stored procedure, we create a record.
  const isFree = plan.price === 0;

  const payment = await prisma.payment.create({
    data: {
      userId: BigInt(userId),
      amount: plan.price,
      currency: plan.currency,
      status: isFree ? "SUCCEEDED" : "PENDING",
      provider: "FAKE",
    },
  });

  try {
    if (!isFree) {
        await processFakePayment(plan.price, plan.currency);
    }

    await prisma.$transaction(async (tx) => {
      if (!isFree) {
          await tx.payment.update({
            where: { id: payment.id },
            data: {
              status: "SUCCEEDED",
              providerTransactionId: "fake_txn_" + Date.now(),
            },
          });
      }

      // Calculs
      const now = new Date();
      // If plan has trial logic built into interval (e.g. Free plan is 4 weeks)
      const periodEnd = calculateEndDate(
        now,
        plan.intervalUnit,
        plan.intervalCount
      );
      const status = "active";

      // Appel SQL (Le Trigger s'occupe de l'historique)
      await tx.$executeRaw`CALL proc_subscribe_user(
        ${BigInt(userId)}, 
        ${Number(planId)}, 
        ${status}, 
        ${now}, 
        ${periodEnd}
      )`;

      const sub = await tx.subscription.findUnique({
        where: { userId: BigInt(userId) },
      });

      if (sub) {
        await tx.payment.update({
          where: { id: payment.id },
          data: { subscriptionId: sub.id },
        });
      }
    });

    return res.status(201).json({ success: true });

  } catch (error) {
    // Si ÉCHEC du paiement
    await prisma.payment.update({
      where: { id: payment.id },
      data: { status: "FAILED" },
    });

    return res.status(402).json({ error: "Paiement refusé" });
  }
};

export const cancelSubscription = async (req: any, res: any) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: "Non authentifié" });

    const sub = await prisma.subscription.findUnique({
      where: { userId: BigInt(userId) },
    });

    if (!sub || sub.status !== "active") {
      return res.status(400).json({ error: "Aucun abonnement actif" });
    }

    if (sub.cancelAtPeriodEnd) {
      return res
        .status(400)
        .json({ error: "L'abonnement est déjà en cours d'annulation" });
    }

    await prisma.$executeRaw`CALL proc_cancel_subscription(${BigInt(userId)})`;

    const updatedSub = await prisma.subscription.findUnique({
      where: { userId: BigInt(userId) },
    });

    const responseData = JSON.stringify(updatedSub, (key, value) =>
      typeof value === "bigint" ? value.toString() : value
    );

    return res.status(200).json({
      message: "Abonnement annulé avec succès",
      subscription: JSON.parse(responseData),
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erreur lors de l'annulation" });
  }
};

// Kept to ensure Frontend Dashboard works
export const getMySubscription = async (req: any, res: any) => {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: "Non authentifié" });

    try {
        const sub = await prisma.subscription.findUnique({
            where: { userId: BigInt(userId) },
            include: { plan: true }
        });

        if (!sub) {
            return res.status(404).json({ message: "Aucun abonnement actif" });
        }

        // Serialize BigInt
        const serialized = JSON.parse(JSON.stringify(sub, (key, value) =>
            typeof value === 'bigint' ? value.toString() : value
        ));

        return res.json(serialized);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Erreur serveur" });
    }
};