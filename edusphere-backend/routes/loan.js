const express = require('express');
const router = express.Router();
const Loan = require('../models/Loan');

// 1. लोन आवेदन सबमिट करने का API (Apply Loan and Persist in Database)
router.post('/apply', async (req, res) => {
    try {
        const { studentId, studentName, courseName, instituteName, loanAmount, parentIncome, loanType } = req.body;

        if (!studentId || !studentName || !courseName || !instituteName || !loanAmount || !parentIncome || !loanType) {
            return res.status(400).json({ message: "कृपया लोन फॉर्म के सभी फ़ील्ड्स को ध्यानपूर्वक भरें।" });
        }

        // यूनीक लोन एप्लीकेशन नंबर जनरेट करना
        const loanAppNo = "EDU-LOAN-" + Math.floor(100000 + Math.random() * 900000);

        // डिसीजन मेकिंग लॉजिक (सॉफ्टवेयर खुद तय करेगा कि छात्र योग्य है या नहीं)
        let initialStatus = "In Review (सत्यापन जारी)";
        let remarks = "आपके दस्तावेजों की जांच बैंक अधिकारियों द्वारा की जा रही है।";
        let rateOfInterest = "8.2% (Standard)";

        if (parseInt(parentIncome) < 150000 && loanType === "Government Subsidy Loan") {
            initialStatus = "Conditionally Approved (शर्तों के साथ स्वीकृत)";
            remarks = "आप सरकारी ब्याज सब्सिडी योजना के लिए पात्र हैं। जल्द ही फंड ट्रांसफर होगा।";
            rateOfInterest = "4.5% (Subsidized)";
        }

        const newLoan = new Loan({
            studentId,
            studentName,
            courseName,
            instituteName,
            loanAmount: parseInt(loanAmount),
            parentIncome: parseInt(parentIncome),
            loanType,
            applicationNumber: loanAppNo,
            status: initialStatus,
            remarks: remarks,
            interestRate: rateOfInterest
        });

        await newLoan.save();

        res.status(200).json({
            message: "🎉 आपका लोन आवेदन सफलतापूर्वक पंजीकृत कर लिया गया है!",
            applicationNumber: loanAppNo,
            status: initialStatus,
            remarks: remarks,
            amount: loanAmount,
            interestRate: rateOfInterest,
            loan: newLoan
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. छात्र के सभी शिक्षा ऋण आवेदनों की सूची प्राप्त करने का API (Get All User Loans)
router.get('/my-loans/:studentId', async (req, res) => {
    try {
        const loans = await Loan.find({ studentId: req.params.studentId }).sort({ appliedAt: -1 });
        res.status(200).json(loans);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. सभी लोन आवेदनों की सूची प्राप्त करने का API (Get All Loans for Admin)
router.get('/all', async (req, res) => {
    try {
        const loans = await Loan.find().populate('studentId', 'name email').sort({ appliedAt: -1 });
        res.status(200).json(loans);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. लोन आवेदन का स्टेटस अपडेट करने का API (Approve/Reject Loan Application)
router.put('/update-status/:id', async (req, res) => {
    try {
        const { status, remarks } = req.body;
        
        const updateData = { status };
        if (remarks) {
            updateData.remarks = remarks;
        }

        const loan = await Loan.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        ).populate('studentId', 'name email');

        if (!loan) {
            return res.status(404).json({ message: "लोन आवेदन नहीं मिला।" });
        }

        res.status(200).json({ message: `लोन आवेदन सफलतापूर्वक ${status} कर दिया गया है!`, loan });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
