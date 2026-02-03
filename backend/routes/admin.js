import express from 'express';
import {
  getAllUsers,
  updateUserRole,
  getAuditLogs,
  dashboardStats,
} from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// All admin routes require authentication and admin/superadmin role
router.use(protect);
router.use(authorize('admin', 'superadmin'));

/**
 * @route   GET /api/admin/users
 * @desc    Get all users
 * @access  Admin only
 */
router.get('/users', getAllUsers);

/**
 * @route   PATCH /api/admin/users/:id/role
 * @desc    Update user role
 * @access  Superadmin or Admin (with restrictions)
 */
router.patch('/users/:id/role', updateUserRole);

/**
 * @route   GET /api/admin/audit-logs
 * @desc    Get audit logs
 * @access  Admin only
 */
router.get('/audit-logs', getAuditLogs);

/**
 * @route   GET /api/admin/dashboard
 * @desc    Get dashboard statistics
 * @access  Admin only
 */
router.get('/dashboard', dashboardStats);

export default router;


