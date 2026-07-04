const express = require('express');
const router = express.Router();

// कैरियर गाइडेंस डिसीजन मेकिंग API
router.post('/suggest', async (req, res) => {
    const { currentClass, interest, strength } = req.body;

    if (!currentClass || !interest || !strength) {
        return res.status(400).json({ message: "कृपया अपनी क्लास, रुचि और ताकत वाले सभी विकल्प चुनें।" });
    }

    let recommendation = {
        careerPath: "",
        bestCourses: [],
        salaryExpectation: "",
        nextStep: ""
    };

    // --- DECISION MAKING LOGIC (नियम-आधारित निर्णय प्रणाली) ---
    if (currentClass === '10th' || currentClass === '12th') {
        if (interest === 'Coding & Tech' && strength === 'Problem Solving') {
            recommendation.careerPath = "Software Engineer / Web Developer";
            recommendation.bestCourses = ["B.Tech CS", "BCA", "BSc Computer Science"];
            recommendation.salaryExpectation = "₹5 LPA - ₹15 LPA";
            recommendation.nextStep = "12th में PCM (Maths) चुनें और Python/JavaScript कोडिंग सीखना शुरू करें।";
        } else if (interest === 'Govt Jobs' && strength === 'Memory & Reading') {
            recommendation.careerPath = "Civil Services (IAS/IPS) / SSC Officer";
            recommendation.bestCourses = ["BA (History/Pol Sci)", "B.Com", "Any Bachelor Degree"];
            recommendation.salaryExpectation = "₹6 LPA - ₹12 LPA (साथ ही सरकारी सुविधाएं)";
            recommendation.nextStep = "ग्रेजुएशन के साथ ही UPSC या SSC CGL के सिलेबस (NCERTs) को पढ़ना शुरू करें।";
        } else if (interest === 'Medical' && strength === 'Science') {
            recommendation.careerPath = "Doctor / Pharmacist / Biotechnologist";
            recommendation.bestCourses = ["MBBS", "BDS", "B.Pharmacy", "BSc Nursing"];
            recommendation.salaryExpectation = "₹4 LPA - ₹20 LPA";
            recommendation.nextStep = "12th में PCB (Biology) चुनें और NEET UG एंट्रेंस परीक्षा की तैयारी करें।";
        } else {
            recommendation.careerPath = "Digital Marketer / Content Creator / Entrepreneur";
            recommendation.bestCourses = ["BBA", "B.Com", "Digital Marketing Diploma"];
            recommendation.salaryExpectation = "₹3 LPA - ₹10 LPA";
            recommendation.nextStep = "अपनी कम्युनिकेशन स्किल्स सुधारें और सोशल मीडिया या छोटे बिजनेस का प्रैक्टिकल ज्ञान लें।";
        }
    } else {
        // कॉलेज या उच्च शिक्षा वाले छात्रों के लिए निर्णय
        if (interest === 'Coding & Tech') {
            recommendation.careerPath = "Data Scientist / AI Specialist / DevOps Engineer";
            recommendation.bestCourses = ["Full Stack Web Dev Bootcamps", "M.Tech", "MCA"];
            recommendation.salaryExpectation = "₹8 LPA - ₹25 LPA";
            recommendation.nextStep = "Data Structures (DSA) मजबूत करें और GitHub पर अपने लाइव प्रोजेक्ट्स बनाएं।";
        } else {
            recommendation.careerPath = "Management Executive / Business Analyst";
            recommendation.bestCourses = ["MBA", "Data Analytics Certification"];
            recommendation.salaryExpectation = "₹6 LPA - ₹18 LPA";
            recommendation.nextStep = "CAT परीक्षा की तैयारी करें या कॉर्पोरेट इंटर्नशिप के लिए लिंक्डइन पर अप्लाई करें।";
        }
    }

    // निर्णय का परिणाम वापस भेजना
    res.status(200).json(recommendation);
});

module.exports = router;
