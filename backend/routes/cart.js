const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const {
    getCart,
    addToCart,
    removeFromCart,
    updateQuantity
} = require('../controllers/cartController');

router.get('/', authMiddleware, getCart);
router.post('/add', authMiddleware, addToCart);
router.put('/update', authMiddleware, updateQuantity);
router.delete('/remove/:foodId', authMiddleware, removeFromCart);

module.exports = router;
