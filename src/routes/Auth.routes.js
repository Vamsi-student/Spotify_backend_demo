const express = require('express');
const AuthController = require('../controllers/auth.controller');
const { validateRegister, validateLogin } = require('../middlewares/validator.middleware');
const { authLimiter } = require('../middlewares/rateLimiter.middleware');
const router = express.Router();

router.post('/register', authLimiter, validateRegister, AuthController.registerUser);
router.post('/login', authLimiter, validateLogin, AuthController.loginUser);
router.post('/logout', AuthController.logoutUser);
module.exports = router;