const express = require('express');
const router = express.Router();

router.get('/dashboard-stats', async (req, res) => {
    // ग्राफ्स के लिए आवश्यक पूरा कस्टमाइज़्ड डेटा स्ट्रक्चर
    res.status(200).json({
        // 1. NATIONAL LEVEL (COUNTRY DATA)
        countryData: {
            students: [
                { name: 'Indian Students', value: 850000 },
                { name: 'Foreign Students', value: 45000 }
            ],
            governmentEmployees: [
                { name: 'Male Govt', value: 420000 },
                { name: 'Female Govt', value: 310000 }
            ],
            totalPrivateWorkers: 1200000
        },
        // 2. STATE LEVEL DATA (Example State)
        stateData: {
            students: [
                { name: 'State Local Students', value: 120000 },
                { name: 'Migrated Students', value: 15000 }
            ],
            governmentEmployees: [
                { name: 'Male Govt (State)', value: 55000 },
                { name: 'Female Govt (State)', value: 42000 }
            ],
            totalPrivateWorkers: 240000
        },
        // 3. DISTRICT LEVEL DATA (Example District)
        districtData: {
            students: [
                { name: 'District Students', value: 18000 },
                { name: 'Outside District', value: 2500 }
            ],
            governmentEmployees: [
                { name: 'Male Govt (Dist)', value: 8500 },
                { name: 'Female Govt (Dist)', value: 6200 }
            ],
            totalPrivateWorkers: 35000
        },
        // 4. PROFILE COMPLETION STATS
        profileCompletion: [
            { category: '100% Completed', count: 450 },
            { category: '75% Completed', count: 300 },
            { category: '50% Completed', count: 150 },
            { category: 'Under 25%', count: 80 }
        ]
    });
});

module.exports = router;
