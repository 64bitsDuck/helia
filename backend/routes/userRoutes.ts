/**
 * USER ROUTES
 * Endpoints for user management.
 */

import { Router } from 'express';
import { registerUser, getAllUsers, getUserById, softDeleteUser, updateUser } from '../controllers/userController';
import validate from '../middlewares/validateResource';
import { registerUserSchema } from '../schemas/user.schema';
import { requireAuth } from '../middlewares/authMiddleware';
import { checkRole } from '../middlewares/roleMiddleware';

const router = Router();

// POST /api/users/register
// Register a new user
router.post('/register', validate(registerUserSchema), registerUser);

// GET /api/users
// Retrieve all active users
router.get('/', requireAuth, checkRole('ADMIN'), getAllUsers);

// GET /api/users/:id
// Retrieve specific user profile
router.get('/:id', requireAuth, checkRole(['ADMIN', 'USER']), getUserById);

// PATCH /api/users/:id
// Update user profile
router.patch('/:id', requireAuth, checkRole(['ADMIN', 'USER']), updateUser);

// DELETE /api/users/:id
// Soft delete a user (mark as deleted_at = NOW())
router.delete('/:id', requireAuth, checkRole(['ADMIN', 'USER']), softDeleteUser);
export default router;