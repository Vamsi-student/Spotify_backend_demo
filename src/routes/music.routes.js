const express = require('express');
const MusicController = require('../controllers/music.controller');
const { authenticateToken, authUser } = require('../middlewares/auth.middleware');
const { validateMusic, validateAlbum } = require('../middlewares/validator.middleware');
const { strictLimiter } = require('../middlewares/rateLimiter.middleware');
const router = express.Router();
const multer = require('multer');
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 50 * 1024 * 1024, // 50MB limit
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('audio/')) {
            cb(null, true);
        } else {
            cb(new Error('Only audio files are allowed'));
        }
    },
});
router.post('/create', authenticateToken, strictLimiter, upload.single('music'), validateMusic, MusicController.createMusic);
router.post('/album', authenticateToken, strictLimiter, validateAlbum, MusicController.createAlbum);
router.get('/all', authUser, MusicController.getallMusic);
router.get('/albums', authUser, MusicController.getAlbums);
router.get('/album/:id', authUser, MusicController.getAlbumbyId);
router.get('/search', authUser, MusicController.searchMusic);
router.get('/stream/:id', MusicController.streamMusic);
router.delete('/music/:id', authenticateToken, MusicController.deleteMusic);
router.delete('/album/:id', authenticateToken, MusicController.deleteAlbum);
router.put('/music/:id', authenticateToken, validateMusic, MusicController.updateMusic);
router.put('/album/:id', authenticateToken, validateAlbum, MusicController.updateAlbum);
module.exports = router;