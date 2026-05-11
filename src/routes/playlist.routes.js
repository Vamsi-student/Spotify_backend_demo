const express = require('express');
const PlaylistController = require('../controllers/playlist.controller');
const { authenticateToken, authUser } = require('../middlewares/auth.middleware');
const { strictLimiter } = require('../middlewares/rateLimiter.middleware');
const router = express.Router();

router.post('/create', authenticateToken, strictLimiter, PlaylistController.createPlaylist);
router.get('/all', authUser, PlaylistController.getPlaylists);
router.get('/:id', authUser, PlaylistController.getPlaylistById);
router.put('/:id', authenticateToken, strictLimiter, PlaylistController.updatePlaylist);
router.delete('/:id', authenticateToken, PlaylistController.deletePlaylist);
router.post('/:id/music', authenticateToken, PlaylistController.addMusicToPlaylist);
router.delete('/:id/music/:musicId', authenticateToken, PlaylistController.removeMusicFromPlaylist);

module.exports = router;
