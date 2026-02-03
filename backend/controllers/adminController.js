import User from '../models/User.js';
import Event from '../models/Event.js';
import Registration from '../models/Registration.js';
import AuditLog from '../models/AuditLog.js';

/**
 * @desc    Get all users
 * @route   GET /api/admin/users
 * @access  Admin only
 */
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });

    console.log(`📋 Retrieved ${users.length} users`);

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update user role
 * @route   PATCH /api/admin/users/:id/role
 * @access  Superadmin or Admin (with restrictions)
 */
export const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    const { id } = req.params;

    // Validate input
    if (!role || !['user', 'admin', 'superadmin'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid role: user, admin, or superadmin',
      });
    }

    // Find target user
    const targetUser = await User.findById(id);
    if (!targetUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Authorization check
    const currentUserRole = req.user.role;
    const currentTargetRole = targetUser.role;

    // Only superadmin can create another superadmin
    if (role === 'superadmin' && currentUserRole !== 'superadmin') {
      return res.status(403).json({
        success: false,
        message: 'Only superadmin can promote users to superadmin',
      });
    }

    // Admin can promote users up to admin (but not superadmin)
    if (currentUserRole === 'admin' && role === 'superadmin') {
      return res.status(403).json({
        success: false,
        message: 'Admin cannot promote users to superadmin',
      });
    }

    // Prevent self-demotion to user
    if (req.user.id === id && role === 'user' && currentUserRole !== 'user') {
      return res.status(403).json({
        success: false,
        message: 'You cannot demote yourself',
      });
    }

    // Update user role
    const oldRole = targetUser.role;
    targetUser.role = role;
    await targetUser.save();

    // Determine action type
    const action = role === 'superadmin' || (role === 'admin' && oldRole === 'user')
      ? 'promote_user'
      : 'demote_user';

    // Create audit log
    await AuditLog.create({
      action: action,
      performedBy: req.user.id,
      targetUser: id,
      details: {
        oldRole: oldRole,
        newRole: role,
        targetUserName: targetUser.name,
        targetUserEmail: targetUser.email,
      },
    });

    console.log(`✅ User role updated: ${targetUser.email} from ${oldRole} to ${role} by ${req.user.id}`);

    res.status(200).json({
      success: true,
      message: 'User role updated successfully',
      data: {
        id: targetUser._id,
        name: targetUser.name,
        email: targetUser.email,
        role: targetUser.role,
        oldRole: oldRole,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get audit logs
 * @route   GET /api/admin/audit-logs
 * @access  Admin only
 */
export const getAuditLogs = async (req, res, next) => {
  try {
    const auditLogs = await AuditLog.find()
      .populate('performedBy', 'name email role')
      .populate('targetUser', 'name email role')
      .sort({ timestamp: -1 })
      .limit(100); // Limit to last 100 logs

    console.log(`📋 Retrieved ${auditLogs.length} audit logs`);

    res.status(200).json({
      success: true,
      count: auditLogs.length,
      data: auditLogs,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get dashboard statistics
 * @route   GET /api/admin/dashboard
 * @access  Admin only
 */
export const dashboardStats = async (req, res, next) => {
  try {
    // Get totals
    const totalUsers = await User.countDocuments();
    const totalEvents = await Event.countDocuments();
    const totalRegistrations = await Registration.countDocuments();

    // Get registrations per event using aggregation
    const registrationsPerEvent = await Registration.aggregate([
      {
        $group: {
          _id: '$event',
          count: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: 'events',
          localField: '_id',
          foreignField: '_id',
          as: 'event',
        },
      },
      {
        $unwind: '$event',
      },
      {
        $project: {
          _id: 1,
          eventTitle: '$event.title',
          eventDate: '$event.date',
          registrationCount: '$count',
        },
      },
      {
        $sort: { registrationCount: -1 },
      },
    ]);

    console.log(`📊 Dashboard stats retrieved`);

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalEvents,
        totalRegistrations,
        registrationsPerEvent,
      },
    });
  } catch (error) {
    next(error);
  }
};


