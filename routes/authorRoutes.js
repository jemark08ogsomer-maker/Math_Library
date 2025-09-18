const express = require('express');
const {getAllAuthor, getAuthorById, createAuthor, updateAuthor, deleteAuthor} = require('../controllers/authorController');
const { authenticateToken } = require('../middlewares/authMiddleware');


const router = express.Router();

router.get('/', authenticateToken, getAllAuthor);
router.get('/:id', authenticateToken, getAuthorById);
router.post('/', createAuthor);
router.put('/:id', authenticateToken, updateAuthor);
router.delete('/:id', authenticateToken, deleteAuthor);

module.exports = router;