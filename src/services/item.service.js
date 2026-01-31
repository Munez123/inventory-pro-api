const Item = require('../models/Item');
const auditService = require('./audit.service');

exports.createItem = async (itemData) => {
    return await Item.create(itemData);
};

exports.getAllItems = async (queryObject) => {
    // 1. Advanced Filtering (Price, Quantity: [gte, gt, lte, lt])
    let queryStr = JSON.stringify(queryObject);
    
    // This allows us to use MongoDB operators like $gte (Greater than or equal) 
    // by typing ?quantity[gte]=10 in the URL
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);

    // 2. Finding resource
    let query = Item.find(JSON.parse(queryStr));

    // 3. Select Fields (e.g., ?select=name,sku)
    if (queryObject.select) {
        const fields = queryObject.select.split(',').join(' ');
        query = query.select(fields);
    }

    // 4. Sort (e.g., ?sort=-createdAt)
    if (queryObject.sort) {
        const sortBy = queryObject.sort.split(',').join(' ');
        query = query.sort(sortBy);
    } else {
        query = query.sort('-createdAt'); // Default sort
    }

    // 5. Execution
    return await query.populate({
        path: 'user',
        select: 'name'
    });
};

/*
exports.getAllItems = async () => {
    return await Item.find().populate({
        path: 'user',
        select: 'name role'
    });
};
*/

exports.getItemById = async (id) => {
    return await Item.findById(id);
};

exports.updateItem = async (id, updateData, userId) => {
    // 1. Fetch the original state
    const oldItem = await Item.findById(id);
    
    // 2. Execute the update
    const newItem = await Item.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true
    });

    // 3. Logic: Log the specific change (e.g., Quantity or Status)
    // We only want to see what actually moved
    await auditService.createLog({
        item: id,
        user: userId,
        action: 'update',
        changes: {
            before: oldItem.toObject(), // Simplified for now
            after: newItem.toObject()
        }
    });

    return newItem;
};

/*
exports.getItemById = async (id) => {
    return await Item.findById(id).populate({
        path: 'user',
        select: 'name role'
    });
};
*/
/*
exports.updateItem = async (id, updateData, userId) => {
    // 1. Get the item before update
    const oldItem = await Item.findById(id);
    
    // 2. Perform the update
    const newItem = await Item.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true
    });

    // 3. Create Audit Log
    await auditService.createLog({
        item: id,
        user: userId,
        action: 'update',
        changes: {
            before: { quantity: oldItem.quantity },
            after: { quantity: newItem.quantity }
        }
    });

    return newItem;
};

exports.updateItem = async (id, updateData) => {
    return await Item.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true
    });
};
*/

exports.deleteItem = async (id) => {
    return await Item.findByIdAndDelete(id);
};