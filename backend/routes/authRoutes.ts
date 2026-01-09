/**
 * AUTH ROUTES
 * Endpoints for auth management.
 */

import { Router } from 'express';
import { signinUser } from '../controllers/authController';
import { signinUserSchema } from '../schemas/user.schema';
import validate from '../middlewares/validateResource';

const router = Router();

// POST /api/auth/signin
// Register a new user
router.post('/signin', validate(signinUserSchema), signinUser);

export default router;