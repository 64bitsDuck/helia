import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { calculateEndDate } from '../lib/date';
import { processFakePayment } from '../services/payement.service';

export const createSubscription = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const { planId } = req.body;

    if (!userId || !planId) return res.status(400).json({ error: "Données manquantes" });

    // 1. Récupérer le plan
    const plan = await prisma.plan.findUnique({ where: { id: Number(planId) } });
    if (!plan) return res.status(404).json({ error: "Plan introuvable" });

    // 2. Paiement
    await processFakePayment(plan.price, plan.currency);

    // 3. Calculs
    const now = new Date();
    const periodEnd = calculateEndDate(now, plan.intervalUnit, plan.intervalCount);
    const status = 'active';

    // 4. Appel SQL (Le Trigger s'occupe de l'historique)
    await prisma.$executeRaw`CALL proc_subscribe_user(
        ${BigInt(userId)}, 
        ${Number(planId)}, 
        ${status}, 
        ${now}, 
        ${periodEnd}
    )`;

    // 5. Réponse
    const updatedSubscription = await prisma.subscription.findUnique({
      where: { userId: BigInt(userId) }
    });

    const responseData = JSON.stringify(updatedSubscription, (key, value) =>
      typeof value === 'bigint' ? value.toString() : value
    );

    return res.status(201).json(JSON.parse(responseData));
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erreur abonnement" });
  }
};

export const cancelSubscription = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: "Non authentifié" });

    // 1. Vérifier si l'abonnement existe
    const sub = await prisma.subscription.findUnique({ 
        where: { userId: BigInt(userId) } 
    });
    
    if (!sub || sub.status !== 'active') {
        return res.status(400).json({ error: "Aucun abonnement actif à annuler" });
    }

    // 2. Appel Procédure Stockée
    await prisma.$executeRaw`CALL proc_cancel_subscription(${BigInt(userId)})`;

    return res.status(200).json({ message: "Abonnement annulé (finira à la fin de la période)" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erreur lors de l'annulation" });
  }
};
