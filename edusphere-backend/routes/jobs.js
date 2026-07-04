const express = require('express');
const router = express.Router();

// लाइव जॉब नोटिफिकेशन पाने का API
router.get('/live-alerts', async (req, res) => {
    const jobList = [
        {
            id: 1,
            title: "Software Engineer (Full Stack)",
            company: "TechMahendra / Private Sector",
            type: "Private",
            location: "Bangalore / Remote",
            salary: "₹6 LPA - ₹12 LPA",
            requirements: ["React.js", "Node.js", "MongoDB", "Good Problem Solving"],
            description: "हम एक उत्साही फुल स्टैक डेवलपर की तलाश कर रहे हैं जो हमारे EduSphere कोर वेब एप्लीकेशन को स्केल करने और नए यूज़र इंटरफेस फीचर्स डिज़ाइन करने में मदद कर सके।"
        },
        {
            id: 2,
            title: "UPSC Civil Services Exam 2026",
            company: "Union Public Service Commission",
            type: "Government",
            location: "All India (IAS/IPS/IFS)",
            salary: "Level 10 Pay Matrix (7th CPC)",
            requirements: ["Any Graduate Degree (BA/BSc/BCom/BTech)", "Age: 21 - 32 Years"],
            description: "भारत सरकार के विभिन्न मंत्रालयों और प्रशासनिक सेवाओं में ग्रुप 'ए' अधिकारियों की भर्ती के लिए आधिकारिक अधिसूचना जारी कर दी गई है।"
        },
        {
            id: 3,
            title: "Data Analyst Trainee",
            company: "Deloitte / Corporate Sector",
            type: "Private",
            location: "Hyderabad Office",
            salary: "₹5 LPA - ₹8 LPA",
            requirements: ["Excel", "Python", "SQL Basics", "Analytical Thinking"],
            description: "क्लाइंट डेटासेट का विश्लेषण करने, सुंदर डैशबोर्ड रिपोर्ट (जैसे रीचार्ट्स/टैब्लू) बनाने और बिज़नेस स्ट्रेटेजी में मदद करने के लिए फ्रेशर्स आमंत्रित हैं।"
        },
        {
            id: 4,
            title: "SSC CGL (Group B & C Posts)",
            company: "Staff Selection Commission",
            type: "Government",
            location: "Central Government Ministries",
            salary: "₹44,900 - ₹1,42,400 per month",
            requirements: ["Bachelor's Degree from recognized university", "Clear Tier-1 & Tier-2 Exams"],
            description: "आयकर निरीक्षक (Income Tax Inspector), केंद्रीय उत्पाद शुल्क और सहायक अनुभाग अधिकारी के पदों पर बम्पर सरकारी भर्ती की घोषणा की गई है।"
        }
    ];
    res.status(200).json(jobList);
});

module.exports = router;
