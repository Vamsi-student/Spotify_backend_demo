const userModel = require('../models/user.model');
const { uploadMusic } = require('../services/storage.service');

async function getProfile(req, res) {
    const userId = req.params.id || req.user.userId;
    
    const user = await userModel.findById(userId)
        .select('-password -isDeleted')
        .populate('followers', 'username avatar')
        .populate('following', 'username avatar');

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
        message: 'Profile retrieved successfully',
        user
    });
}

async function updateProfile(req, res) {
    const { username, email, bio } = req.body;
    const userId = req.user.userId;

    const updateData = {};
    if (username) updateData.username = username;
    if (email) updateData.email = email;
    if (bio !== undefined) updateData.bio = bio;

    const updatedUser = await userModel.findByIdAndUpdate(
        userId,
        updateData,
        { new: true, runValidators: true }
    ).select('-password -isDeleted');

    res.status(200).json({
        message: 'Profile updated successfully',
        user: updatedUser
    });
}

async function uploadAvatar(req, res) {
    const userId = req.user.userId;
    const file = req.file;

    if (!file) {
        return res.status(400).json({ message: 'No avatar file uploaded' });
    }

    const result = await uploadMusic(file.buffer.toString('base64'));

    const updatedUser = await userModel.findByIdAndUpdate(
        userId,
        { avatar: result.url },
        { new: true }
    ).select('-password -isDeleted');

    res.status(200).json({
        message: 'Avatar uploaded successfully',
        user: updatedUser
    });
}

async function toggleFollow(req, res) {
    const { id } = req.params;
    const userId = req.user.userId;

    if (userId === id) {
        return res.status(400).json({ message: 'Cannot follow yourself' });
    }

    const userToFollow = await userModel.findById(id);
    if (!userToFollow) {
        return res.status(404).json({ message: 'User not found' });
    }

    const currentUser = await userModel.findById(userId);
    const isFollowing = currentUser.following.includes(id);

    if (isFollowing) {
        await userModel.findByIdAndUpdate(userId, { $pull: { following: id } });
        await userModel.findByIdAndUpdate(id, { $pull: { followers: userId } });
        return res.status(200).json({ message: 'Unfollowed successfully', following: false });
    }

    await userModel.findByIdAndUpdate(userId, { $addToSet: { following: id } });
    await userModel.findByIdAndUpdate(id, { $addToSet: { followers: userId } });

    res.status(200).json({ message: 'Followed successfully', following: true });
}

module.exports = {
    getProfile,
    updateProfile,
    uploadAvatar,
    toggleFollow
};
