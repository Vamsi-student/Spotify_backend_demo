const musicModel = require('../models/music.model');
const {uploadMusic}=require('../services/storage.service');
const albumModel = require('../models/album.model');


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
module.exports = { createMusic, createAlbum , getallMusic, getAlbums, getAlbumbyId};