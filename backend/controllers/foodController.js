const FoodItem = require('../models/FoodItem');

exports.createFood = async (req, res) => {  
    try {
        const { name, image, price, category, isAvailable } = req.body;
        const imageUrl = req.file ? req.file.path : image;
        const food = await FoodItem.create({
            restaurantId: req.params.restaurantId,
            name, image: imageUrl, price, category, isAvailable
        });
        res.status(201).json(food);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getFoods = async (req, res) => {
    try {
        const foods = await FoodItem.find({ restaurantId: req.params.restaurantId }).sort({ createdAt: -1 });
        res.json(foods);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateFood = async (req, res) => {
    try {
        const updateData = { ...req.body };
        if (req.file) updateData.image = req.file.path;
        const updated = await FoodItem.findByIdAndUpdate(req.params.id, updateData, { new: true });
        if (!updated) return res.status(404).json({ message: 'Food item not found' });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteFood = async (req, res) => {
    try {
        await FoodItem.findByIdAndDelete(req.params.id);
        res.json({ message: 'Food item deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
