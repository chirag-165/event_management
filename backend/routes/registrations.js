import express from 'express';
import {
  registerForEvent,
  getRegistrations,
} from '../controllers/registrationController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

/**
 * @route   POST /api/registrations
 * @desc    Register for an event
 * @access  Protected (Authenticated users)
 */
router.post('/', protect, registerForEvent);

/**
 * @route   GET /api/registrations
 * @desc    Get all registrations
 * @access  Admin only
 */
router.get('/', protect, authorize('admin', 'superadmin'), getRegistrations);

export default router;


