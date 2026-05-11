const express = require('express');
const LikeController = require('../controllers/like.controller');
const { authenticateToken, authUser } = require('../middlewares/auth.middleware');
const { strictLimiter } = require('../middlewares/rateLimiter.middleware');
const router = express.Router();

router.post('/music/:id', authenticateToken, strictLimiter, LikeController.toggleLike);
router.get('/my-likes', authUser, LikeController.getUserLikes);
router.get('/music/:id', LikeController.getMusicLikes);

module.exports = router;
