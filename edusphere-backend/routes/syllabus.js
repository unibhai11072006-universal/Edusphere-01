const express = require('express');
const router = express.Router();
const Syllabus = require('../models/syllabus');

// 1. सभी परीक्षाओं का सिलेबस और रोडमैप एक साथ पाने के लिए (Get All Roadmaps)
router.get('/', async (req, res) => {
    try {
        const syllabusList = await Syllabus.find();
        res.status(200).json(syllabusList);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. किसी एक खास परीक्षा का सिलेबस ढूंढने के लिए (Get Single Exam Details)
router.get('/:examName', async (req, res) => {
    try {
        const examData = await Syllabus.findOne({ examName: req.params.examName });
        if (!examData) return res.status(404).json({ message: "इस परीक्षा का सिलेबस अभी उपलब्ध नहीं है।" });
        res.status(200).json(examData);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. नया सिलेबस डेटाबेस में जोड़ने के लिए (Admin Tool - Only for setup)
router.post('/add', async (req, res) => {
    try {
        const { examName, category, description, steps, pdfUrl } = req.body;
        const newSyllabus = new Syllabus({ examName, category, description, steps, pdfUrl });
        await newSyllabus.save();
        res.status(201).json({ message: "सिलेबस और रोडमैप सफलतापूर्वक डेटाबेस में जुड़ गया!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
