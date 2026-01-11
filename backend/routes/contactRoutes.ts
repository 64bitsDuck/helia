/**
 * CONTACT ROUTES
 * Endpoints for contact management.
 */

import { Router } from 'express';
import { submitContactForm } from '../controllers/contactController';
import { contactSchema } from '../schemas/contact.schema';
import validate from '../middlewares/validateResource';

const router = Router();

// POST /api/contact
// Submit a contact form
router.post('/', validate(contactSchema), submitContactForm);

export default router;