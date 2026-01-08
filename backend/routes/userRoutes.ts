/**
 * USER ROUTES
 * Endpoints for user management.
 */

import { Router } from 'express';
import { registerUser, getAllUsers, getUserById, softDeleteUser } from '../controllers/userController';
import validate from '../middlewares/validateResource';
import { registerUserSchema } from '../schemas/user.schema';

const router = Router();

// POST /api/users/register
// Register a new user
router.post('/register', validate(registerUserSchema), registerUser);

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