/**
 * SUBSCRIPTION ROUTES
 * Endpoints for plans, subscriptions, and billing.
 */

import { Router } from 'express';
import { cancelSubscription, createSubscription, getMySubscription } from '../controllers/subscriptionController';
import { requireAuth } from '../middlewares/authMiddleware';
import { checkRole } from '../middlewares/roleMiddleware';

const router = Router();

// POST /api/subscriptions
// Create subscription
router.post('/', requireAuth, checkRole(['USER']), createSubscription);

// POST /api/subscriptions/cancel
// Cancel subscription
router.post('/cancel', requireAuth, checkRole(['USER']), cancelSubscription);

// GET /api/subscriptions/me
// Get current user's subscription (Required for Dashboard)
router.get('/me', requireAuth, checkRole(['USER', 'ADMIN']), getMySubscription);

export default router;