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

/**
 * @swagger
 * /api/subscriptions:
 *   post:
 *     tags:
 *       - Subscriptions
 *     summary: Create a subscription
 *     description: Subscribe the authenticated user to a plan.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - planId
 *             properties:
 *               planId:
 *                 type: number
 *                 description: ID of the subscription plan
 *                 example: 1
 *     responses:
 *       201:
 *         description: Subscription created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *       400:
 *         description: Invalid plan ID
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       500:
 *         description: Server error
 */
router.post('/', requireAuth, checkRole(['USER']), createSubscription);

/**
 * @swagger
 * /api/subscriptions/cancel:
 *   post:
 *     tags:
 *       - Subscriptions
 *     summary: Cancel the current subscription
 *     description: Cancel the active subscription of the authenticated user.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - planId
 *             properties:
 *               planId:
 *                 type: number
 *                 description: ID of the subscription plan to cancel
 *                 example: 1
 *     responses:
 *       200:
 *         description: Subscription canceled
 *       400:
 *         description: Invalid plan ID
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       500:
 *         description: Server error
 */
router.post('/cancel', requireAuth, checkRole(['USER']), cancelSubscription);

// GET /api/subscriptions/me
// Get current user's subscription (Required for Dashboard)
router.get('/me', requireAuth, checkRole(['USER', 'ADMIN']), getMySubscription);

export default router;