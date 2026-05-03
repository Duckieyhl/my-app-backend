const mongoose = require('mongoose');

const postInfo = new mongoose.Schema({
    title: { type: String, required: true, unique: true },
    slug: { type: String, required: true },
    description: { type: String, required: true }
}, {
    timestamps: true
});

module.exports = mongoose.model('post', postInfo);