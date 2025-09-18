const express = require('express');
const { register, login, loginAdmin } = require('../controllers/authController');
const { createStudent, loginStudent } = require('../controllers/studentController');

const router = express.Router();

// Admin/User Auth
router.post('/register', register);        // User registration
router.post('/login', login);              // User login
router.post('/login/admin', loginAdmin);   // Admin login

// Student Auth
router.post('/register/student', createStudent);
router.post('/login/student', loginStudent);

module.exports = router;