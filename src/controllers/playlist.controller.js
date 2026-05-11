const playlistModel = require('../models/playlist.model');
const musicModel = require('../models/music.model');
const { softDelete } = require('../utils/softDelete.util');

async function createPlaylist(req, res) {
    const { name, description, musicIds, isPublic } = req.body;

    const newPlaylist = await playlistModel.create({
        name,
        description,
        owner: req.user.userId,
        musics: musicIds || [],
        isPublic: isPublic !== undefined ? isPublic : true
    });

    res.status(201).json({
        message: 'Playlist created successfully',
        playlist: newPlaylist
    });
}

async function getPlaylists(req, res) {
    const { public: publicOnly } = req.query;
    const filter = { isDeleted: false };

    if (publicOnly === 'true') {
        filter.isPublic = true;
    } else {
        filter.owner = req.user.userId;
    }

    const playlists = await playlistModel.find(filter)
        .populate('owner', 'username email')
        .populate('musics', 'title uri artist');

    res.status(200).json({
        message: 'Playlists retrieved successfully',
        count: playlists.length,
        playlists
    });
}

async function getPlaylistById(req, res) {
    const { id } = req.params;
    const playlist = await playlistModel.findById(id)
        .populate('owner', 'username email')
        .populate('musics', 'title uri artist plays');

    if (!playlist) {
        return res.status(404).json({ message: 'Playlist not found' });
    }

    res.status(200).json({
        message: 'Playlist retrieved successfully',
        playlist
    });
}

async function updatePlaylist(req, res) {
    const { id } = req.params;
    const { name, description, isPublic } = req.body;

    const playlist = await playlistModel.findById(id);
    if (!playlist) {
        return res.status(404).json({ message: 'Playlist not found' });
    }

    if (playlist.owner.toString() !== req.user.userId) {
        return res.status(403).json({ message: 'Not authorized to update this playlist' });
    }

    const updatedPlaylist = await playlistModel.findByIdAndUpdate(
        id,
        { name, description, isPublic },
        { new: true, runValidators: true }
    );

    res.status(200).json({
        message: 'Playlist updated successfully',
        playlist: updatedPlaylist
    });
}

async function deletePlaylist(req, res) {
    const { id } = req.params;
    const playlist = await playlistModel.findById(id);

    if (!playlist) {
        return res.status(404).json({ message: 'Playlist not found' });
    }

    if (playlist.owner.toString() !== req.user.userId) {
        return res.status(403).json({ message: 'Not authorized to delete this playlist' });
    }

    await softDelete(playlistModel, id);

    res.status(200).json({ message: 'Playlist deleted successfully' });
}

async function addMusicToPlaylist(req, res) {
    const { id } = req.params;
    const { musicId } = req.body;

    const playlist = await playlistModel.findById(id);
    if (!playlist) {
        return res.status(404).json({ message: 'Playlist not found' });
    }

    if (playlist.owner.toString() !== req.user.userId) {
        return res.status(403).json({ message: 'Not authorized to modify this playlist' });
    }

    const music = await musicModel.findById(musicId);
    if (!music) {
        return res.status(404).json({ message: 'Music not found' });
    }

    if (playlist.musics.includes(musicId)) {
        return res.status(400).json({ message: 'Music already in playlist' });
    }

    playlist.musics.push(musicId);
    await playlist.save();

    res.status(200).json({
        message: 'Music added to playlist successfully',
        playlist
    });
}

async function removeMusicFromPlaylist(req, res) {
    const { id, musicId } = req.params;

    const playlist = await playlistModel.findById(id);
    if (!playlist) {
        return res.status(404).json({ message: 'Playlist not found' });
    }

    if (playlist.owner.toString() !== req.user.userId) {
        return res.status(403).json({ message: 'Not authorized to modify this playlist' });
    }

    playlist.musics = playlist.musics.filter(m => m.toString() !== musicId);
    await playlist.save();

    res.status(200).json({
        message: 'Music removed from playlist successfully',
        playlist
    });
}

module.exports = {
    createPlaylist,
    getPlaylists,
    getPlaylistById,
    updatePlaylist,
    deletePlaylist,
    addMusicToPlaylist,
    removeMusicFromPlaylist
};

