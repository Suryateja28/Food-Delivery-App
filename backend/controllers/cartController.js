const Cart = require('../models/Cart');
const FoodItem = require('../models/FoodItem');

exports.getCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: req.user._id }).populate('items.foodId');
        if (!cart) cart = { userId: req.user._id, items: [], totalAmount: 0 };
        res.json(cart);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.addToCart = async (req, res) => {
    try {
        const { foodId, quantity } = req.body;
        const food = await FoodItem.findById(foodId);
        if (!food) return res.status(404).json({ message: 'Food item not found' });

        let cart = await Cart.findOne({ userId: req.user._id });
        if (!cart) {
            cart = await Cart.create({ userId: req.user._id, items: [], totalAmount: 0 });
        }

        const idx = cart.items.findIndex(item => item.foodId.toString() === foodId);
        if (idx > -1) {
            cart.items[idx].quantity += (quantity || 1);
        } else {
            cart.items.push({ foodId, quantity: quantity || 1 });
        }

        // Recalculate total
        let total = 0;
        for (const item of cart.items) {
            const f = await FoodItem.findById(item.foodId);
            if (f) total += f.price * item.quantity;
        }
        cart.totalAmount = total;
        await cart.save();

        cart = await Cart.findOne({ userId: req.user._id }).populate('items.foodId');
        res.json(cart);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.removeFromCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.user._id });
        if (!cart) return res.status(404).json({ message: 'Cart not found' });

        cart.items = cart.items.filter(item => item.foodId.toString() !== req.params.foodId);

        // Recalculate total
        let total = 0;
        for (const item of cart.items) {
            const f = await FoodItem.findById(item.foodId);
            if (f) total += f.price * item.quantity;
        }
        cart.totalAmount = total;
        await cart.save();

        const updated = await Cart.findOne({ userId: req.user._id }).populate('items.foodId');
        res.json(updated);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateQuantity = async (req, res) => {
    try {
        const { foodId, quantity } = req.body;
        const cart = await Cart.findOne({ userId: req.user._id });
        if (!cart) return res.status(404).json({ message: 'Cart not found' });

        const idx = cart.items.findIndex(item => item.foodId.toString() === foodId);
        if (idx === -1) return res.status(404).json({ message: 'Item not in cart' });

        if (quantity <= 0) {
            cart.items.splice(idx, 1);
        } else {
            cart.items[idx].quantity = quantity;
        }

        // Recalculate total
        let total = 0;
        for (const item of cart.items) {
            const f = await FoodItem.findById(item.foodId);
            if (f) total += f.price * item.quantity;
        }
        cart.totalAmount = total;
        await cart.save();

        const updated = await Cart.findOne({ userId: req.user._id }).populate('items.foodId');
        res.json(updated);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
