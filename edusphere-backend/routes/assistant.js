const express = require('express');
const router = express.Router();
const Admission = require('../models/Admission');
const Loan = require('../models/Loan');
const Syllabus = require('../models/syllabus');
const Document = require('../models/Document');

// 1. AI Assistant Chat Resolution API
router.post('/chat', async (req, res) => {
    try {
        const { message, studentId, studentName } = req.body;

        if (!message) {
            return res.status(400).json({ reply: "कृपया अपना संदेश दर्ज करें।" });
        }

        const query = message.toLowerCase();
        let reply = "";

        // Smart intent analysis
        if (query.includes('admission') || query.includes('एडमिशन') || query.includes('आवेदन')) {
            let apps = [];
            if (studentId) {
                apps = await Admission.find({ studentId });
            }
            if (apps.length > 0) {
                const appList = apps.map(a => `${a.courseName} at ${a.instituteName} (Status: ${a.status})`).join(', ');
                reply = `You have submitted ${apps.length} admission applications: ${appList}. You can check live updates under the "Admission Portal" tab.`;
            } else {
                reply = `You haven't submitted any admission applications yet. You can apply for B.Tech, MBBS, MBA, or High School courses directly through our "Admission Portal" tab!`;
            }
        } 
        else if (query.includes('loan') || query.includes('ऋण') || query.includes('लोन')) {
            let loans = [];
            if (studentId) {
                loans = await Loan.find({ studentId });
            }
            if (loans.length > 0) {
                const loanList = loans.map(l => `${l.loanType} for ${l.loanAmount} INR (Status: ${l.status})`).join(', ');
                reply = `Your education loan applications: ${loanList}. Interest rates under Vidya Lakshmi starting at 6.5%. Track progress under the "Education Loan" tab.`;
            } else {
                reply = `EduSphere offers certified higher education loans under the Vidya Lakshmi Scheme. Interest rates start from 6.5% with full government subsidy options. Go to the "Education Loan" tab to apply!`;
            }
        }
        else if (query.includes('syllabus') || query.includes('सिलेबस') || query.includes('roadmap') || query.includes('रोडमैप')) {
            const syllabusCount = await Syllabus.countDocuments();
            reply = `We have ${syllabusCount} comprehensive exam roadmaps seeded in the database (including UPSC CSE, SSC CGL, High School, and State PSCs). Visit the "Syllabus & Roadmaps" tab to view detailed step-by-step prep roadmaps and download syllabus PDFs.`;
        }
        else if (query.includes('document') || query.includes('दस्तावेज़') || query.includes('verify') || query.includes('सत्यापन') || query.includes('vault')) {
            let docs = [];
            if (studentId) {
                docs = await Document.find({ studentId });
            }
            if (docs.length > 0) {
                const docList = docs.map(d => `${d.documentName} (${d.isVerified ? 'Verified' : 'Pending'})`).join(', ');
                reply = `You have ${docs.length} secure documents saved in your Vault: ${docList}. You can copy verification codes or upload new files using your local file explorer!`;
            } else {
                reply = `Your secure EduSphere Vault is empty. You can upload academic credentials (like marksheets/certificates), get unique verification codes, and view files in the "Download & Verify" tab.`;
            }
        }
        else if (query.includes('jobs') || query.includes('नौकरी') || query.includes('भर्ती') || query.includes('placement')) {
            reply = `Our Central Placements Portal features live listings for Government and Private sector openings. Visit the "Job Notifications" tab to view roles, eligibility criteria, salary ranges, and submit your applications in one click.`;
        }
        else if (query.includes('hello') || query.includes('hi') || query.includes('नमस्ते') || query.includes('help') || query.includes('मदद')) {
            reply = `Namaste ${studentName || 'Student'}! I am your EduSphere AI Assistant. 🎓\n\nI can help you: \n1. Track your Admission Applications \n2. Review your Education Loan requests \n3. Check your Vault Verification codes \n4. Suggest study syllabus & career guidelines.\n\nHow may I help you today?`;
        }
        else {
            reply = `That's a great question! I'm here to help you navigate through EduSphere. You can ask me about "admission status", "education loans", "document verification", "job alerts", or "exam syllabus". What would you like to check?`;
        }

        res.status(200).json({ reply });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
