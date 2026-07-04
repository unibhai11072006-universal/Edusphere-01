const express = require('express');
const router = express.Router();
const Profile = require('../models/Profile');

// 1. रेज़्यूमे प्रोफाइल अपडेट या क्रिएट करने का API (Update/Create Profile)
router.post('/update', async (req, res) => {
    try {
        const { 
            name, email, github, linkedin, leetcode, 
            qualification, projects, techSkills, softSkills, communicationStyle, profileImage 
        } = req.body;

        // बुनियादी जाँच (कम से कम नाम और ईमेल अनिवार्य हैं)
        if (!name || !email) {
            return res.status(400).json({ message: "कृपया अपना आधार अनुसार नाम और ईमेल आईडी अवश्य भरें।" });
        }

        // प्रोफ़ाइल स्कोर की गणना (Calculate Resume Score dynamically)
        let profileScore = 30; // बेसिक नाम और ईमेल के लिए
        if (github) profileScore += 15;
        if (linkedin) profileScore += 15;
        if (leetcode) profileScore += 10;
        if (projects) profileScore += 15;
        if (techSkills) profileScore += 15;

        const status = profileScore >= 80 ? "EXCELLENT / JOB-READY" : "GOOD / NEED MORE DETAILS";
        const remarks = profileScore >= 80 
            ? "बधाई हो! आपकी प्रोफाइल उत्कृष्ट है और आप जॉब के लिए तैयार हैं।" 
            : "आपकी प्रोफाइल अच्छी है। कृपया इसे 80% या उससे अधिक करने के लिए गिटहब/लिंक्डइन या प्रोजेक्ट्स जोड़ें।";

        // MongoDB में प्रोफाइल अपडेट या सेव करना (Upsert profile)
        const updatedProfile = await Profile.findOneAndUpdate(
            { email: email.toLowerCase() },
            { 
                name, 
                email: email.toLowerCase(), 
                github, 
                linkedin, 
                leetcode, 
                qualification, 
                projects, 
                techSkills, 
                softSkills, 
                communicationStyle,
                profileImage,
                score: profileScore,
                status,
                updatedAt: new Date()
            },
            { new: true, upsert: true }
        );

        res.status(200).json({
            message: "🎉 आपकी प्रोफेशनल रेज़्यूमे प्रोफ़ाइल सफलतापूर्वक अपडेट कर दी गई है!",
            score: `${profileScore}%`,
            status: status,
            remarks: remarks,
            updatedAt: updatedProfile.updatedAt.toLocaleDateString(),
            profile: updatedProfile
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. ईमेल द्वारा प्रोफाइल विवरण प्राप्त करने का API (Get Profile Details)
router.get('/details/:email', async (req, res) => {
    try {
        const email = req.params.email.toLowerCase();
        const profile = await Profile.findOne({ email });
        
        if (!profile) {
            return res.status(404).json({ message: "प्रोफ़ाइल नहीं मिली। कृपया प्रोफाइल बिल्डर में जानकारी भरें।" });
        }
        
        res.status(200).json(profile);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
