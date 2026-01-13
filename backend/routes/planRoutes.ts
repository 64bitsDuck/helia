/**
 * PLANS ROUTES
 * Endpoints for plan management.
 */

import { Router } from 'express';
import { createPlan, disablePlan, getAllPlans, getPlanById, updatePlan } from '../controllers/planController';
import { requireAuth } from '../middlewares/authMiddleware';
import { checkRole } from '../middlewares/roleMiddleware';

const router = Router();

// GET /api/plans
// Retrieve all plans
router.get('/', getAllPlans);

// GET /api/plans/:id
// Retrieve a specific plan by ID
router.get('/:id', getPlanById);

// POST /api/plans
// Create a new plan
router.post('/', requireAuth, checkRole(['ADMIN', 'STAFF']), createPlan);

// PATCH /api/plans/:id
// Update an existing plan
router.patch('/:id', requireAuth, checkRole(['ADMIN', 'STAFF']), updatePlan);

// DELETE /api/plans/:id
// Delete a plan
router.delete('/:id', requireAuth, checkRole(['ADMIN', 'STAFF']), disablePlan);

export default router;