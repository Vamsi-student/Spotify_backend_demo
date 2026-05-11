const musicModel = require('../models/music.model');
const {uploadMusic}=require('../services/storage.service');
const albumModel = require('../models/album.model');
const { softDelete } = require('../utils/softDelete.util');


async function createMusic(req,res){
    const {title}= req.body;
    const file = req.file;
    
    if (!file) {
        return res.status(400).json({ message: 'No music file uploaded' });
    }
    
    const result = await uploadMusic(file.buffer.toString('base64'));
    const newMusic = await musicModel.create(
        {
            uri: result.url,
            title,
            artist: req.user.userId
        }
    );
    res.status(201).json({ message: 'Music created successfully', music:{
        id: newMusic._id,
        title: newMusic.title,
        uri: newMusic.uri,
        artist: newMusic.artist
    }});
    }


async function createAlbum(req,res){
        const {title, musicIds}= req.body;
        const musics = await musicModel.find({_id: {$in: musicIds}, artist: req.user.userId});
        if(musics.length !== musicIds.length){
            return res.status(400).json({ message: 'Some music ids are invalid or do not belong to the artist' });
        }
        const newAlbum = await albumModel.create(
            {
                title,
                artist: req.user.userId,
                musics: musicIds
            }
        );
        res.status(201).json({ message: 'Album created successfully', album:{
            id: newAlbum._id,
            title: newAlbum.title,
            artist: newAlbum.artist,
            musics: newAlbum.musics
        }});
}

async function getallMusic(req,res){
    const musics = await musicModel.find().populate("artist","username email");
    res.status(200).json(
        { 
        message: 'Musics retrieved successfully',    
        musics: musics.map(music => ({
            id: music._id,
            title: music.title,
            uri: music.uri,
            artist: music.artist
        }))
    });
}

async function getAlbums(req,res){
    const albums = await albumModel.find().select("title artist").populate("artist","username email");
    res.status(200).json(
        { 
        message: 'Albums retrieved successfully',    
        albums
});
    
}

async function getAlbumbyId(req,res){
    const id = req.params.id;
    const album = await albumModel.findById(id).populate("artist","username email").populate("musics","title uri");
    if(!album){
        return res.status(404).json({ message: 'Album not found' });
    }
    res.status(200).json(
        { 
        message: 'Album retrieved successfully',
        album
        }
    );

}
async function deleteMusic(req, res) {
    const { id } = req.params;
    const music = await musicModel.findById(id);
    
    if (!music) {
        return res.status(404).json({ message: 'Music not found' });
    }
    
    if (music.artist.toString() !== req.user.userId) {
        return res.status(403).json({ message: 'Not authorized to delete this music' });
    }
    
    const deletedMusic = await softDelete(musicModel, id);
    
    res.status(200).json({ message: 'Music deleted successfully', music: deletedMusic });
}

async function deleteAlbum(req, res) {
    const { id } = req.params;
    const album = await albumModel.findById(id);
    
    if (!album) {
        return res.status(404).json({ message: 'Album not found' });
    }
    
    if (album.artist.toString() !== req.user.userId) {
        return res.status(403).json({ message: 'Not authorized to delete this album' });
    }
    
    const deletedAlbum = await softDelete(albumModel, id);
    
    res.status(200).json({ message: 'Album deleted successfully', album: deletedAlbum });
}

async function updateMusic(req, res) {
    const { id } = req.params;
    const { title } = req.body;
    
    const music = await musicModel.findById(id);
    if (!music) {
        return res.status(404).json({ message: 'Music not found' });
    }
    
    if (music.artist.toString() !== req.user.userId) {
        return res.status(403).json({ message: 'Not authorized to update this music' });
    }
    
    const updatedMusic = await musicModel.findByIdAndUpdate(
        id,
        { title },
        { new: true, runValidators: true }
    );
    
    res.status(200).json({ message: 'Music updated successfully', music: updatedMusic });
}

async function updateAlbum(req, res) {
    const { id } = req.params;
    const { title, musicIds } = req.body;
    
    const album = await albumModel.findById(id);
    if (!album) {
        return res.status(404).json({ message: 'Album not found' });
    }
    
    if (album.artist.toString() !== req.user.userId) {
        return res.status(403).json({ message: 'Not authorized to update this album' });
    }
    
    const updatedAlbum = await albumModel.findByIdAndUpdate(
        id,
        { title, musics: musicIds },
        { new: true, runValidators: true }
    );
    
    res.status(200).json({ message: 'Album updated successfully', album: updatedAlbum });
}

async function searchMusic(req, res) {
    const { query, artist } = req.query;
    const filter = { isDeleted: false };
    
    if (query) {
        filter.$text = { $search: query };
    }
    
    if (artist) {
        filter.artist = artist;
    }
    
    const musics = await musicModel.find(filter)
        .populate('artist', 'username email')
        .limit(50);
    
    res.status(200).json({
        message: 'Search completed successfully',
        count: musics.length,
        musics: musics.map(music => ({
            id: music._id,
            title: music.title,
            uri: music.uri,
            artist: music.artist,
            plays: music.plays
        }))
    });
}

async function streamMusic(req, res) {
    const { id } = req.params;
    
    const music = await musicModel.findById(id);
    if (!music) {
        return res.status(404).json({ message: 'Music not found' });
    }
    
    // Increment play count
    await musicModel.findByIdAndUpdate(id, { $inc: { plays: 1 } });
    
    // Redirect to the music URI (assuming it's a direct URL)
    res.redirect(music.uri);
}

module.exports = { 
    createMusic, 
    createAlbum, 
    getallMusic, 
    getAlbums, 
    getAlbumbyId, 
    deleteMusic, 
    deleteAlbum,
    updateMusic,
    updateAlbum,
    searchMusic,
    streamMusic 
};