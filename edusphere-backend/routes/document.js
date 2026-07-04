const express = require('express');
const router = express.Router();
const Document = require('../models/Document');

// 1. छात्र के सभी अपलोडेड डॉक्यूमेंट्स देखना (Fetch Student Documents)
router.get('/my-vault/:studentId', async (req, res) => {
    try {
        const docs = await Document.find({ studentId: req.params.studentId });
        res.status(200).json(docs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. नया डॉक्यूमेंट वॉल्ट में जोड़ना (Upload/Add Document Records)
router.post('/upload', async (req, res) => {
    try {
        const { studentId, documentName, documentUrl } = req.body;
        
        // एक रैंडम और यूनीक वेरिफिकेशन कोड जनरेट करना
        const verificationCode = "EDU-" + Math.floor(100000 + Math.random() * 900000);

        const newDoc = new Document({
            studentId,
            documentName,
            documentUrl,
            verificationCode,
            isVerified: true // अभी टेस्टिंग के लिए हम इसे डायरेक्ट ट्रू रख रहे हैं
        });

        await newDoc.save();
        res.status(201).json({ message: "डॉक्यूमेंट आपके वॉल्ट में सुरक्षित जोड़ दिया गया है!", document: newDoc });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. यूनीक कोड के ज़रिए डॉक्यूमेंट वेरीफाई करना (Verification Engine)
router.get('/verify/:code', async (req, res) => {
    try {
        const doc = await Document.findOne({ verificationCode: req.params.code }).populate('studentId', 'name email');
        
        if (!doc) {
            return res.status(404).json({ message: "गलत वेरिफिकेशन कोड! यह डॉक्यूमेंट हमारे डेटाबेस में नहीं है।" });
        }

        res.status(200).json({
            message: "सफलतापूर्वक सत्यापित (Successfully Verified)!",
            documentName: doc.documentName,
            verificationStatus: doc.isVerified ? "ORIGINAL & VERIFIED" : "PENDING",
            studentName: doc.studentId.name,
            fileUrl: doc.documentUrl
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. रोल नंबर/एप्लिकेशन नंबर से सर्टिफिकेट ढूंढना और डाउनलोड करना (Document Search & Download)
router.post('/search-download', async (req, res) => {
    const { idNumber, docType, studentName } = req.body;

    if (!idNumber || !docType || !studentName) {
        return res.status(400).json({ message: "कृपया सभी फ़ील्ड्स (नाम, नंबर और दस्तावेज़ का प्रकार) भरें।" });
    }

    // एक रैंडम और यूनीक सीरियल नंबर जनरेट करना जो सर्टिफिकेट पर छपेगा
    const serialNo = "EDU-CERT-" + Math.floor(100000 + Math.random() * 900000);

    // डमी डेटा जो असली सरकारी डिजिटल सर्टिफिकेट जैसा दिखेगा
    res.status(200).json({
        serialNumber: serialNo,
        studentName: studentName,
        idNumber: idNumber,
        docType: docType, // Marksheet, Diploma, or Certificate
        issueDate: "27-06-2026",
        authority: "National Board of Skill Development (EduSphere)",
        status: "VALID & VERIFIED",
        pdfUrl: "https://w3.org" // डमी डाउनलोड पीडीएफ लिंक
    });
});


// 5. सभी दस्तावेज़ों की सूची प्राप्त करने का API (Get All Documents for Admin)
router.get('/all', async (req, res) => {
    try {
        const docs = await Document.find().populate('studentId', 'name email').sort({ uploadedAt: -1 });
        res.status(200).json(docs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 6. दस्तावेज़ को सत्यापित करने का API (Toggle Document Verification status)
router.put('/verify-doc/:id', async (req, res) => {
    try {
        const { isVerified } = req.body;
        const doc = await Document.findByIdAndUpdate(
            req.params.id,
            { isVerified: !!isVerified },
            { new: true }
        ).populate('studentId', 'name email');

        if (!doc) {
            return res.status(404).json({ message: "दस्तावेज़ नहीं मिला।" });
        }

        res.status(200).json({ 
            message: doc.isVerified ? "दस्तावेज़ सफलतापूर्वक सत्यापित कर दिया गया है!" : "दस्तावेज़ का सत्यापन हटा दिया गया है!", 
            document: doc 
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


module.exports = router;
