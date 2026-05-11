const mongoose = require('mongoose');

const likeSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User is required']
    },
    music: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Music',
        required: [true, 'Music is required']
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

likeSchema.index({ user: 1, music: 1, isDeleted: 1 });
likeSchema.index({ music: 1, isDeleted: 1 });

likeSchema.pre('find', function() {
    this.where({ isDeleted: false });
});

likeSchema.pre('findOne', function() {
    this.where({ isDeleted: false });
});

likeSchema.index({ user: 1, music: 1 }, { unique: true });

module.exports = mongoose.model('Like', likeSchema);

