const express = require('express');
const router = express.Router();
const { authMiddleware, adminOnly } = require('../middleware/auth');
const {
    createFood,
    getFoods, // Changed from getFoodsByRestaurant
    updateFood,
    deleteFood
} = require('../controllers/foodController');
const upload = require('../middleware/upload'); // Added this line

router.post('/:restaurantId', authMiddleware, adminOnly, upload.single('image'), createFood); // Modified
router.get('/:restaurantId', getFoods); // Modified
router.put('/:id', authMiddleware, adminOnly, upload.single('image'), updateFood); // Modified
router.delete('/:id', authMiddleware, adminOnly, deleteFood);

module.exports = router;
