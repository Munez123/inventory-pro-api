const express = require('express');
const { getItems, createItem, updateItem, deleteItem, itemPhotoUpload, getItem } = require('../controllers/item.controller');

// Import the security guards
const { protect, authorize } = require('../middleware/auth.middleware');

const router = express.Router();

// All routes here will require being logged in
router.use(protect);

// New route for photo upload
router
    .route('/:id/photo')
    .put(authorize('manager', 'admin'), itemPhotoUpload);

router
    .route('/')
    .get(getItems) // Anyone logged in can view
    .post(authorize('manager', 'admin'), createItem); // Only Managers/Admins can create

router
    .route('/:id')
    .get(getItem) // Anyone logged in can view
    .put(authorize('manager', 'admin'), updateItem)
    .delete(authorize('admin'), deleteItem); // Only Admin can delete!

module.exports = router;