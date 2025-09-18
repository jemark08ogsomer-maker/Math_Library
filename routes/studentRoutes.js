const express = require('express');
const { getAllStudent, getStudentById, createStudent, updateStudent, deleteStudent } = require('../controllers/studentController');
const { authenticateToken } = require('../middlewares/authMiddleware');

const router = express.Router();

// Public route for registration
router.post('/register', createStudent);  

// Protected routes
router.get('/', authenticateToken, getAllStudent);
router.get('/:id', authenticateToken, getStudentById);
router.put('/:id', authenticateToken, updateStudent);
router.delete('/:id', authenticateToken, deleteStudent);

module.exports = router;