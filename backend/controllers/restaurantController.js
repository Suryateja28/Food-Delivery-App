const Restaurant = require('../models/Restaurant');
const FoodItem = require('../models/FoodItem');

exports.createRestaurant = async (req, res) => {
  try {
    const { name, image, description, address, isActive } = req.body;  
    const imageUrl = req.file ? req.file.path : image;
    const r = await Restaurant.create({ name, image: imageUrl, description, address, isActive });
    res.status(201).json(r);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.listRestaurants = async (req, res) => {
  try {
    const list = await Restaurant.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
    res.json(restaurant);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateRestaurant = async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (req.file) updateData.image = req.file.path;
    const updated = await Restaurant.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updated) return res.status(404).json({ message: 'Restaurant not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteRestaurant = async (req, res) => {
  try {
    await FoodItem.deleteMany({ restaurantId: req.params.id });
    await Restaurant.findByIdAndDelete(req.params.id);
    res.json({ message: 'Restaurant deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
