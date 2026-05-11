const express = require('express');
const AuthController = require('../controllers/Auth.controller');
const router = express.Router();

// Register route
router.post('/register', AuthController.registerUser);
router.post('/login', AuthController.loginUser);
module.exports = router;