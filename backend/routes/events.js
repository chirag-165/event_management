import express from 'express';
import {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} from '../controllers/eventController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

/**
 * @route   GET /api/events
 * @desc    Get all events
 * @access  Public
 */
router.get('/', getEvents);

/**
 * @route   GET /api/events/:id
 * @desc    Get single event by ID
 * @access  Public
 */
router.get('/:id', getEventById);

/**
 * @route   POST /api/events
 * @desc    Create new event
 * @access  Admin only
 */
router.post('/', protect, authorize('admin', 'superadmin'), createEvent);

/**
 * @route   PUT /api/events/:id
 * @desc    Update event
 * @access  Admin only
 */
router.put('/:id', protect, authorize('admin', 'superadmin'), updateEvent);

/**
 * @route   DELETE /api/events/:id
 * @desc    Delete event
 * @access  Admin only
 */
router.delete('/:id', protect, authorize('admin', 'superadmin'), deleteEvent);

export default router;


