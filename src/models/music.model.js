const mongoose = require('mongoose');

const musicSchema = new mongoose.Schema({
    uri:{
        type: String,
        required: [true, 'Music URI is required'],
        trim: true
    },
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        minlength: [1, 'Title must be at least 1 character'],
        maxlength: [100, 'Title cannot exceed 100 characters']
    },  
    artist: {
        type:mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Artist is required']
    },
    plays: {
        type: Number,
        default: 0
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

musicSchema.index({ artist: 1, isDeleted: 1 });
musicSchema.index({ title: 'text' });

musicSchema.pre('find', function() {
    this.where({ isDeleted: false });
});

musicSchema.pre('findOne', function() {
    this.where({ isDeleted: false });
});

module.exports = mongoose.model('Music', musicSchema);