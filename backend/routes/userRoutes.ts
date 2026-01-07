/**
 * USER ROUTES
 * Endpoints for user management.
 */

import { Router } from 'express';
import { getAllUsers, getUserById, softDeleteUser } from '../controllers/userController';

const router = Router();

// GET /api/users
// Retrieve all active users
router.get('/', getAllUsers);

// GET /api/users/:id
// Retrieve specific user profile
router.get('/:id', getUserById);

// DELETE /api/users/:id
// Soft delete a user (mark as deleted_at = NOW())
router.delete('/:id', softDeleteUser);

export default router;