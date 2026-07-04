const mongoose = require('mongoose');

const SyllabusSchema = new mongoose.Schema({
    examName: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String },
    steps: [{ type: String }],
    pdfUrl: { type: String },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Syllabus', SyllabusSchema);
