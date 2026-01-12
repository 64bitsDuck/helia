/**
 * SUBSCRIPTION ROUTES
 * Endpoints for plans, subscriptions, and billing.
 */

import { Router } from 'express';
import { cancelSubscription, createSubscription } from '../controllers/subscriptionController';
import { requireAuth } from '../middlewares/authMiddleware';
import { checkRole } from '../middlewares/roleMiddleware';

const router = Router();

// POST /api/subscriptions
router.post('/', requireAuth, checkRole(['USER']), createSubscription);

// POST /api/subscriptions/cancel
router.post('/cancel', requireAuth, checkRole(['USER']), cancelSubscription);

export default router;