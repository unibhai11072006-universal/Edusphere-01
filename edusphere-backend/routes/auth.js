const express = require('express');
const router = express.Router();
const User = require('../models/User');

// 1. रजिस्ट्रेशन रूट (Sign Up API)
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, currentEducation, role } = req.body;

        // पहले जांचें कि क्या इस ईमेल से कोई और अकाउंट तो नहीं है
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "यह ईमेल पहले से रजिस्टर्ड है।" });

        // नया छात्र (User) बनाना
        user = new User({ name, email, password, currentEducation, role });
        await user.save();

        res.status(201).json({ message: "रजिस्ट्रेशन सफल रहा! अब आप लॉगिन कर सकते हैं।" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. लॉगिन रूट (Login API)
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // यूजर को डेटाबेस में ढूंढें
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "गलत ईमेल या पासवर्ड।" });

        // पासवर्ड मैच करें
        if (user.password !== password) {
            return res.status(400).json({ message: "गलत ईमेल या पासवर्ड।" });
        }

        res.status(200).json({ 
            message: "लॉगिन सफल!", 
            user: { id: user._id, name: user.name, email: user.email, role: user.role } 
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
