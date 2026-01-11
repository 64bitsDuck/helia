import { Request, Response } from 'express';
import { PlanDTO } from '../models/Plan';
import { SubscriptionDTO, SubscriptionHistoryDTO } from '../models/Subscription';

// --- MOCK DATABASE ---
const MOCK_PLANS: PlanDTO[] = [
    { id: 1, name: "Essentiel", priceCents: 999, interval: 'month', description: "Pour les familles débutantes" },
    { id: 2, name: "Sérénité", priceCents: 1999, interval: 'month', description: "Accès illimité et visio HD" },
    { id: 3, name: "Annuel", priceCents: 9990, interval: 'year', description: "2 mois offerts" }
];

const MOCK_SUBSCRIPTIONS: SubscriptionDTO[] = [
    {
        id: 101,
        userId: 1,
        planId: 2,
        status: 'active',
        startDate: new Date('2023-01-15'),
        endDate: new Date('2024-01-15')
    }
];

export const getPlans = (req: Request, res: Response) => {
    // SQL: SELECT * FROM plans
    res.json(MOCK_PLANS);
};

export const getUserSubscription = (req: Request, res: Response) => {
    const userIdParam = req.params.userId;
    const userId = parseInt(Array.isArray(userIdParam) ? userIdParam[0] : userIdParam);
    // SQL: SELECT * FROM subscriptions WHERE user_id = ?
    const sub = MOCK_SUBSCRIPTIONS.find(s => s.userId === userId);
    
    if (!sub) {
        return res.status(404).json({ message: "Aucun abonnement actif" });
    }
    res.json(sub);
};

export const getBillingSchedule = (req: Request, res: Response) => {
    const userIdParam = req.params.userId;
    const userId = parseInt(Array.isArray(userIdParam) ? userIdParam[0] : userIdParam);
        // SQL COMPLEXITY:
    // This endpoint simulates retrieving the billing schedule.
    // In the real DB, this queries `subscription_history` which is populated by Triggers.
    
    // Mocking the history/schedule based on the user's subscription
    const history: SubscriptionHistoryDTO[] = [
        { id: 501, subscriptionId: 101, amountCents: 1999, eventDate: new Date('2023-01-15'), eventType: 'invoice' },
        { id: 502, subscriptionId: 101, amountCents: 1999, eventDate: new Date('2023-02-15'), eventType: 'invoice' },
        { id: 503, subscriptionId: 101, amountCents: 1999, eventDate: new Date('2023-03-15'), eventType: 'invoice' },
        // ... future dates would be calculated based on interval
    ];
    
    res.json({
        userId,
        schedule: history,
        note: "Cet échéancier est généré depuis la table subscription_history (alimentée par Triggers)"
    });
};