const Razorpay = require('razorpay');
const crypto = require('crypto');
const Order = require('../models/Order');
const Cart = require('../models/Cart');

// Validate keys at startup
const KEY_ID = process.env.RAZORPAY_KEY_ID;
const KEY_SECRET = process.env.RAZORPAY_KEY_SECRET;

if (!KEY_ID || KEY_ID.includes('XXXX') || !KEY_SECRET || KEY_SECRET.includes('XXXX')) {
    console.warn('⚠️  WARNING: Razorpay keys are missing or still set to placeholder values in .env!');
}

const razorpay = new Razorpay({
    key_id: KEY_ID,
    key_secret: KEY_SECRET,
});

// Helper to extract a readable message from Razorpay errors
function getRazorpayMessage(err) {
    // Razorpay SDK wraps errors inside err.error
    if (err && err.error) {
        return err.error.description || err.error.reason || JSON.stringify(err.error);
    }
    return err.message || 'Unknown error from Razorpay';
}

// Step 1: Create a Razorpay order (called before showing payment modal)
exports.createRazorpayOrder = async (req, res) => {
    try {
        // Guard: keys must be real
        if (!KEY_ID || KEY_ID.includes('XXXX') || !KEY_SECRET || KEY_SECRET.includes('XXXX')) {
            return res.status(500).json({
                message: 'Payment gateway not configured. Please add real Razorpay API keys to backend/.env and restart the server.'
            });
        }

        const { deliveryAddress } = req.body;
        if (!deliveryAddress) {
            return res.status(400).json({ message: 'Delivery address is required' });
        }

        // Get the user's cart to calculate amount
        const cart = await Cart.findOne({ userId: req.user._id }).populate('items.foodId');
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        const totalAmount = cart.items.reduce(
            (sum, item) => sum + item.foodId.price * item.quantity,
            0
        );

        // Razorpay amount is in paise (1 INR = 100 paise)
        const razorpayOrder = await razorpay.orders.create({
            amount: Math.round(totalAmount * 100),
            currency: 'INR',
            receipt: `receipt_${Date.now()}`,
            notes: {
                userId: req.user._id.toString(),
                deliveryAddress,
            },
        });

        res.json({
            razorpayOrderId: razorpayOrder.id,
            amount: razorpayOrder.amount,
            currency: razorpayOrder.currency,
            keyId: KEY_ID,
        });
    } catch (err) {
        console.error('Razorpay order creation error:', JSON.stringify(err, null, 2));
        res.status(500).json({ message: getRazorpayMessage(err) });
    }
};

// Step 2: Verify payment signature and place the order in DB
exports.verifyPayment = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            deliveryAddress,
        } = req.body;

        // Verify the signature using HMAC SHA256
        const body = razorpay_order_id + '|' + razorpay_payment_id;
        const expectedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(body.toString())
            .digest('hex');

        if (expectedSignature !== razorpay_signature) {
            return res.status(400).json({ message: 'Payment verification failed: Invalid signature' });
        }

        // Payment is valid — now place the order
        const cart = await Cart.findOne({ userId: req.user._id }).populate('items.foodId');
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        const orderItems = cart.items.map(item => ({
            foodId: item.foodId._id,
            name: item.foodId.name,
            price: item.foodId.price,
            quantity: item.quantity,
        }));

        const totalAmount = orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

        const order = await Order.create({
            userId: req.user._id,
            items: orderItems,
            totalAmount,
            deliveryAddress,
            paymentMethod: 'Online',
            paymentStatus: 'Paid',
            razorpayOrderId: razorpay_order_id,
            razorpayPaymentId: razorpay_payment_id,
            status: 'Pending',
        });

        // Clear the cart
        cart.items = [];
        cart.totalAmount = 0;
        await cart.save();

        res.status(201).json({ message: 'Payment verified and order placed', order });
    } catch (err) {
        console.error('Payment verification error:', err);
        res.status(500).json({ message: err.message });
    }
};
