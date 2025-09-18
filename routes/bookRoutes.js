const express = require('express');
const router = express.Router();
const { authenticateToken, verifyAdmin } = require('../middlewares/authMiddleware');
const {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook
} = require('../controllers/bookController');

// Create Book (Admins only)
router.post('/create', authenticateToken, verifyAdmin, createBook);

// Get All Books (Admins only, for now)
router.get('/', authenticateToken, verifyAdmin, getAllBooks);

// Get Book by ID (Admins only, for now)
router.get('/:id', authenticateToken, verifyAdmin, getBookById);

// Update Book (Admins only)
router.put('/:id', authenticateToken, verifyAdmin, updateBook);

// Delete Book (Admins only)
router.delete('/:id', authenticateToken, verifyAdmin, deleteBook);

module.exports = router;