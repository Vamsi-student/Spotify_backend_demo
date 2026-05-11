const mongoose = require('mongoose');

const albumSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Album title is required'],
        trim: true,
        minlength: [1, 'Title must be at least 1 character'],
        maxlength: [100, 'Title cannot exceed 100 characters']
    },  
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Artist is required']
    },
    musics:{
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'Music',
        validate: {
            validator: function(v) {
                return !v || v.length > 0;
            },
            message: 'Album must contain at least one music'
        }
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

albumSchema.index({ artist: 1, isDeleted: 1 });
albumSchema.index({ title: 'text' });

albumSchema.pre('find', function() {
    this.where({ isDeleted: false });
});

albumSchema.pre('findOne', function() {
    this.where({ isDeleted: false });
});

albumSchema.pre('findById', function() {
    this.where({ isDeleted: false });
});

const Album = mongoose.model('Album', albumSchema);

module.exports = Album;