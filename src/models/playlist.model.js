const mongoose = require('mongoose');

const playlistSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Playlist name is required'],
        trim: true,
        minlength: [1, 'Name must be at least 1 character'],
        maxlength: [100, 'Name cannot exceed 100 characters']
    },
    description: {
        type: String,
        trim: true,
        maxlength: [500, 'Description cannot exceed 500 characters'],
        default: ''
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Owner is required']
    },
    musics: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Music'
    }],
    isPublic: {
        type: Boolean,
        default: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

playlistSchema.index({ owner: 1, isDeleted: 1 });
playlistSchema.index({ isPublic: 1, isDeleted: 1 });
playlistSchema.index({ name: 'text' });

playlistSchema.pre('find', function() {
    this.where({ isDeleted: false });
});

playlistSchema.pre('findOne', function() {
    this.where({ isDeleted: false });
});

playlistSchema.pre('findById', function() {
    this.where({ isDeleted: false });
});

module.exports = mongoose.model('Playlist', playlistSchema);

