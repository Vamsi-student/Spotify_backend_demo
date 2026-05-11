const express = require('express');
const MusicController = require('../controllers/music.controller');
const { authenticateToken,authUser } = require('../middlewares/auth.middleware');
const router = express.Router();
const multer = require('multer');
const upload = multer({
    storage: multer.memoryStorage(),
});
router.post('/create', authenticateToken, upload.single('music'), MusicController.createMusic);
router.post('/album', authenticateToken, MusicController.createAlbum);
router.get('/all', authUser, MusicController.getallMusic);
router.get('/albums', authUser, MusicController.getAlbums);
router.get('/album/:id', authUser, MusicController.getAlbumbyId);
module.exports = router;