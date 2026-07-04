const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: 'student' }, // यहाँ छात्र, एडमिन या वेरीफायर हो सकता है
    currentEducation: { type: String, default: '' }, // जैसे: '12th', 'UPSC Aspirant'
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
