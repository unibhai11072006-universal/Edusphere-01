const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    github: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    leetcode: { type: String, default: '' },
    qualification: { type: String, default: '' },
    projects: { type: String, default: '' },
    techSkills: { type: String, default: '' },
    softSkills: { type: String, default: '' },
    communicationStyle: { type: String, default: '' },
    profileImage: { type: String, default: '' },
    score: { type: Number, default: 0 },
    status: { type: String, default: 'GOOD / NEED MORE DETAILS' },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Profile', ProfileSchema);
