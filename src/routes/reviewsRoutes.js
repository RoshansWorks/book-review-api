const express = require('express');
const { body } = require('express-validator');
const reviewsController = require('../controllers/reviewsController');
const auth = require('../middlewares/auth');

const router = express.Router();

// Update Review
router.put(
  '/:id',
  auth,
  [
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1-5'),
    body('comment').notEmpty().withMessage('Comment is required'),
  ],
  reviewsController.updateReview
);

// Delete Review
router.delete('/:id', auth, reviewsController.deleteReview);

module.exports = router;