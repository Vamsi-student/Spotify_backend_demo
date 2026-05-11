const likeModel = require('../models/like.model');
const musicModel = require('../models/music.model');
const { softDelete } = require('../utils/softDelete.util');

async function toggleLike(req, res) {
    const { id } = req.params;
    const userId = req.user.userId;

    const music = await musicModel.findById(id);
    if (!music) {
        return res.status(404).json({ message: 'Music not found' });
    }

    const existingLike = await likeModel.findOne({ user: userId, music: id });

    if (existingLike) {
        await softDelete(likeModel, existingLike._id);
        return res.status(200).json({ message: 'Music unliked', liked: false });
    }

    const newLike = await likeModel.create({
        user: userId,
        music: id
    });

    res.status(201).json({
        message: 'Music liked successfully',
        liked: true,
        like: newLike
    });
}

async function getUserLikes(req, res) {
    const userId = req.user.userId;
    const { page = 1, limit = 20 } = req.query;

    const likes = await likeModel.find({ user: userId })
        .populate('music', 'title uri artist plays')
        .skip((page - 1) * limit)
        .limit(parseInt(limit));

    const total = await likeModel.countDocuments({ user: userId });

    res.status(200).json({
        message: 'Likes retrieved successfully',
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit),
        likes: likes.map(like => like.music)
    });
}

async function getMusicLikes(req, res) {
    const { id } = req.params;

    const music = await musicModel.findById(id);
    if (!music) {
        return res.status(404).json({ message: 'Music not found' });
    }

    const likeCount = await likeModel.countDocuments({ music: id });
    const isLiked = req.user ? await likeModel.exists({ user: req.user.userId, music: id }) : false;

    res.status(200).json({
        message: 'Music likes retrieved successfully',
        musicId: id,
        likeCount,
        isLiked: !!isLiked
    });
}

module.exports = {
    toggleLike,
    getUserLikes,
    getMusicLikes
};
