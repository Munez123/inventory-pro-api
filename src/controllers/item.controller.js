const asyncHandler = require('../middleware/async.middleware');
const itemService = require('../services/item.service');
const path = require('path');

// @desc    Get all items
// @route   GET /api/v1/items
// @access  Private
exports.getItems = asyncHandler(async (req, res, next) => {
    // Pass the URL parameters (req.query) to the service
    const items = await itemService.getAllItems(req.query);

    res.status(200).json({ 
        success: true, 
        count: items.length, 
        data: items 
    });
});

/*
exports.getItems = asyncHandler(async (req, res, next) => {
    const items = await itemService.getAllItems();
    res.status(200).json({ success: true, count: items.length, data: items });
});
*/
// @desc    Get single item
// @route   GET /api/v1/items/:id
// @access  Private
exports.getItem = asyncHandler(async (req, res, next) => {
    const item = await itemService.getItemById(req.params.id);

    // 1. Check if item actually exists
    if (!item) {
        return res.status(404).json({ 
            success: false, 
            error: `Item not found with id of ${req.params.id}` 
        });
    }

    res.status(200).json({ success: true, data: item });
});

// @desc    Create new item
// @route   POST /api/v1/items
// @access  Private (Managers and Admins only)
exports.createItem = asyncHandler(async (req, res, next) => {
    // Add user to req.body from the auth middleware
    req.body.user = req.user.id;

    const item = await itemService.createItem(req.body);

    res.status(201).json({ success: true, data: item });
});

// @desc    Update item
// @route   PUT /api/v1/items/:id
// @access  Private (Manager/Admin)
exports.updateItem = asyncHandler(async (req, res, next) => {
    let item = await itemService.getItemById(req.params.id);

    if (!item) {
        return res.status(404).json({ success: false, error: 'Item not found' });
    }

    // Pass the item ID, the new data, AND the user ID for the audit log
    item = await itemService.updateItem(req.params.id, req.body, req.user.id);

    res.status(200).json({ success: true, data: item });
});

/*
// @desc    Update item
// @route   PUT /api/v1/items/:id
// @access  Private (Manager/Admin)
exports.updateItem = asyncHandler(async (req, res, next) => {
    let item = await itemService.getItemById(req.params.id);

    if (!item) {
        return res.status(404).json({ success: false, error: 'Item not found' });
    }

    item = await itemService.updateItem(req.params.id, req.body);

    res.status(200).json({ success: true, data: item });
});
*/

// @desc    Delete item
// @route   DELETE /api/v1/items/:id
// @access  Private (Admin only)
exports.deleteItem = asyncHandler(async (req, res, next) => {
    const item = await itemService.getItemById(req.params.id);

    if (!item) {
        return res.status(404).json({ success: false, error: 'Item not found' });
    }

    await itemService.deleteItem(req.params.id);

    res.status(200).json({ success: true, data: {} });
});

// @desc    Upload photo for item
// @route   PUT /api/v1/items/:id/photo
// @access  Private (Manager/Admin)
exports.itemPhotoUpload = asyncHandler(async (req, res, next) => {
    const item = await itemService.getItemById(req.params.id);

    if (!item) {
        return res.status(404).json({ error: 'Item not found' });
    }

    if (!req.files) {
        return res.status(400).json({ error: 'Please upload a file' });
    }

    const file = req.files.file;

    // Make sure the image is a photo
    if (!file.mimetype.startsWith('image')) {
        return res.status(400).json({ error: 'Please upload an image file' });
    }

    // Create custom filename (e.g., photo_65a123...jpg)
    file.name = `photo_${item._id}${path.parse(file.name).ext}`;

    // Move file to our public/uploads folder
    file.mv(`${process.env.FILE_UPLOAD_PATH || './src/public/uploads'}/${file.name}`, async (err) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Problem with file upload' });
        }

        await itemService.updateItem(req.params.id, { image: file.name });

        res.status(200).json({ success: true, data: file.name });
    });
});



