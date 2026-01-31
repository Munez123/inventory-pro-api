const express = require('express');
const { getAuditLogs } = require('../controllers/audit.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

const router = express.Router();

// Apply protection to all audit routes
router.use(protect);
router.use(authorize('admin'));

router.get('/', getAuditLogs);

module.exports = router;