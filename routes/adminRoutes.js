const express = require('express');
const { loginAdmin } = require('../controllers/adminController');
const { registerAdmin } = require('../controllers/adminController');

const router = express.Router();

// Register admin
router.post('/register', registerAdmin);

// Admin login
router.post('/login', loginAdmin);

module.exports = router;
