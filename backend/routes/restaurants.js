const express = require('express');
const router = express.Router();
const { authMiddleware, adminOnly } = require('../middleware/auth');
const {
  createRestaurant,
  listRestaurants,
  getRestaurant,
  updateRestaurant,
  deleteRestaurant
} = require('../controllers/restaurantController');

const upload = require('../middleware/upload');

router.get('/', listRestaurants);
router.get('/:id', getRestaurant);

router.post('/', authMiddleware, adminOnly, upload.single('image'), createRestaurant);
router.put('/:id', authMiddleware, adminOnly, upload.single('image'), updateRestaurant);
router.delete('/:id', authMiddleware, adminOnly, deleteRestaurant);

module.exports = router;
