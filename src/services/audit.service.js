const AuditLog = require('../models/AuditLog');

exports.createLog = async (logData) => {
    return await AuditLog.create(logData);
};