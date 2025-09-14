const express = require('express');
const { body } = require('express-validator');
const booksController = require('../controllers/booksController');
const auth = require('../middlewares/auth');

const router = express.Router();

// Add Book
router.post(
  '/',
  auth,
  [
    body('title').notEmpty().withMessage('Title is required'),
    body('author').notEmpty().withMessage('Author is required'),
    body('genre').optional().isString(),
  ],
  booksController.createBook
);

// Get all books (pagination + filters)
router.get('/', booksController.getBooks);

// Search books
router.get('/search', booksController.searchBooks);

// Get book by ID (with reviews & average rating)
router.get('/:id', booksController.getBookById);

// Add review to book
router.post(
  '/:id/reviews',
  auth,
  [
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1-5'),
    body('comment').notEmpty().withMessage('Comment is required'),
  ],
  booksController.addReviewForBook
);

module.exports = router;