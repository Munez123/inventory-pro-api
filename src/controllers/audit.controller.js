const asyncHandler = require('../middleware/async.middleware');
const AuditLog = require('../models/AuditLog');

// @desc    Get all audit logs
// @route   GET /api/v1/audit
// @access  Private (Admin only)
exports.getAuditLogs = asyncHandler(async (req, res, next) => {
    const logs = await AuditLog.find()
        .populate({
            path: 'item',
            select: 'name sku'
        })
        .populate({
            path: 'user',
            select: 'name email role'
        })
        .sort('-timestamp'); // Newest logs first

    res.status(200).json({
        success: true,
        count: logs.length,
        data: logs
    });
});