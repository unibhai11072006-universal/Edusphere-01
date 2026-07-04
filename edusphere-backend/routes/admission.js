const express = require('express');
const router = express.Router();
const Admission = require('../models/Admission');

// 1. नए एडमिशन के लिए अप्लाई करना (Apply for School/University)
router.post('/apply', async (req, res) => {
    try {
        const { studentId, studentName, instituteName, courseName } = req.body;
        
        const newApplication = new Admission({ studentId, studentName, instituteName, courseName });
        await newApplication.save();
        
        res.status(201).json({ message: "आपका आवेदन सफलतापूर्वक सबमिट हो गया है!", application: newApplication });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. छात्र के सभी आवेदनों का स्टेटस देखना (Check Application Status)
router.get('/status/:studentId', async (req, res) => {
    try {
        const applications = await Admission.find({ studentId: req.params.studentId });
        res.status(200).json(applications);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. लाइव रिज़ल्ट चेकर रूट (Result Checking Simulation)
// फ्रंटएंड से रोल नंबर मिलने पर यह तुरंत मार्कशीट का डेटा वापस भेजेगा
// 3. लाइव रिज़ल्ट चेकर रूट (Updated with Class, Board, District, and Captcha)
// 3. यूनिवर्सल लाइव रिज़ल्ट चेकर रूट (Updated with State, High School, Higher Secondary, University & Entrance Exams)
router.post('/check-result', async (req, res) => {
    const { rollNumber, examClass, boardName, stateName, userCaptcha, correctCaptcha } = req.body;
    
    // बुनियादी जाँच
    if (!rollNumber || !examClass || !boardName || !stateName || !userCaptcha) {
        return res.status(400).json({ message: "कृपया सभी फ़ील्ड्स (अनुक्रमांक, परीक्षा श्रेणी, बोर्ड/संस्था, राज्य और कैप्चा) भरें।" });
    }

    // कैप्चा वेरिफिकेशन
    if (userCaptcha !== correctCaptcha) {
        return res.status(400).json({ message: "गलत कैप्चा कोड! कृपया दोबारा प्रयास करें।" });
    }

    // डमी रिस्पॉन्स डेटा (हर परीक्षा श्रेणी के लिए अनुकूल)
    res.status(200).json({
        rollNumber: rollNumber,
        studentName: "आकाश कुमार (Rahul Kumar)",
        examClass: examClass,
        boardName: boardName,
        stateName: stateName,
        status: "QUALIFIED / SUCCESS",
        percentage: "86.4% / रैंक: AIR 1420",
        subjects: [
            { name: "Section A (Core/Theory)", theory: 85, practical: 0, total: 85 },
            { name: "Section B (Aptitude/Practical)", theory: 90, practical: 0, total: 90 },
            { name: "General Awareness / Language", theory: 84, practical: 0, total: 84 }
        ]
    });
});

// 4. सभी आवेदनों की सूची प्राप्त करने का API (Get All Applications for Admin)
router.get('/all', async (req, res) => {
    try {
        const applications = await Admission.find().sort({ appliedAt: -1 });
        res.status(200).json(applications);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 5. आवेदन का स्टेटस अपडेट करने का API (Approve/Reject Admission Application)
router.put('/update-status/:id', async (req, res) => {
    try {
        const { status } = req.body;
        if (!['Approved', 'Rejected', 'Pending'].includes(status)) {
            return res.status(400).json({ message: "अमान्य स्टेटस। केवल Approved, Rejected, या Pending ही स्वीकार्य है।" });
        }

        const application = await Admission.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );

        if (!application) {
            return res.status(404).json({ message: "आवेदन नहीं मिला।" });
        }

        res.status(200).json({ message: `आवेदन सफलतापूर्वक ${status} कर दिया गया है!`, application });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;