const express = require('express');
const UserController = require('../controllers/user.controller');
const { authenticateToken, authUser } = require('../middlewares/auth.middleware');
const { strictLimiter } = require('../middlewares/rateLimiter.middleware');
const multer = require('multer');
const router = express.Router();

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit for avatars
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed'));
        }
    },
});

router.get('/profile/:id?', authUser, UserController.getProfile);
router.put('/profile', authenticateToken, strictLimiter, UserController.updateProfile);
router.post('/avatar', authenticateToken, upload.single('avatar'), UserController.uploadAvatar);
router.post('/follow/:id', authenticateToken, strictLimiter, UserController.toggleFollow);

module.exports = router;
