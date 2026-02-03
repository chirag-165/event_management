import AuditLog from '../models/AuditLog.js';

/**
 * Utility function to create audit logs
 * @param {string} action - Action performed (e.g., "promote_user", "create_event")
 * @param {string} performedBy - User ID who performed the action
 * @param {string} targetUser - User ID who was targeted (optional)
 * @param {Object} details - Additional details about the action
 * @returns {Promise<Object>} Created audit log
 */
export const createAuditLog = async (action, performedBy, targetUser = null, details = {}) => {
  try {
    const auditLog = await AuditLog.create({
      action,
      performedBy,
      targetUser,
      details,
    });

    console.log(`📝 Audit log created: ${action} by ${performedBy}`);
    return auditLog;
  } catch (error) {
    console.error('❌ Error creating audit log:', error.message);
    // Don't throw error - audit logging failure shouldn't break the main operation
    return null;
  }
};

