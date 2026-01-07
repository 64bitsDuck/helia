/**
 * SUBSCRIPTION ROUTES
 * Endpoints for plans, subscriptions, and billing.
 */

import { Router } from 'express';
import { getPlans, getUserSubscription, getBillingSchedule } from '../controllers/subscriptionController';

const router = Router();

// GET /api/subscriptions/plans
// Public endpoint to list available subscription offers
router.get('/plans', getPlans);

// GET /api/subscriptions/user/:userId
// Get current subscription status for a user
router.get('/user/:userId', getUserSubscription);

// GET /api/subscriptions/user/:userId/schedule
// Get billing schedule (échéancier) from history
router.get('/user/:userId/schedule', getBillingSchedule);

export default router;