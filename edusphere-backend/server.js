const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Main Root Route
app.get('/', (req, res) => {
    res.send('EduSphere Server running perfectly with Database!');
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/syllabus', require('./routes/syllabus'));
app.use('/api/admission', require('./routes/admission'));
app.use('/api/document', require('./routes/document'));
app.use('/api/counselor', require('./routes/counselor'));
app.use('/api/analytics', require('./routes/analytics'));
app.use('/api/jobs', require('./routes/jobs'));
app.use('/api/loan', require('./routes/loan'));
app.use('/api/profile', require('./routes/profile'));
app.use('/api/assistant', require('./routes/assistant'));

const Syllabus = require('./models/syllabus');

// Database Seeder Logic
const seedSyllabus = async () => {
    try {
        const count = await Syllabus.countDocuments();
        if (count === 0) {
            console.log('🌱 Seeding default syllabus records into database...');
            const defaultSyllabus = [
                {
                    examName: 'UPSC Civil Services',
                    category: 'Govt Exam',
                    description: 'Union Public Service Commission Civil Services Examination for IAS, IPS, and IFS recruitment.',
                    steps: [
                        'Step 1: Preliminary Examination (General Studies I & CSAT)',
                        'Step 2: Mains Written Examination (9 Papers, Essay, General Studies, Optionals)',
                        'Step 3: Personality Test (Interview Panel Interview)',
                        'Step 4: Final Rank List and Lal Bahadur Shastri National Academy of Administration (LBSNAA) Training'
                    ],
                    pdfUrl: 'https://www.upsc.gov.in/sites/default/files/Notification-CSPE_2026_Engl_0.pdf'
                },
                {
                    examName: 'SSC CGL Exam',
                    category: 'Govt Exam',
                    description: 'Staff Selection Commission Combined Graduate Level Examination for Group B & C posts in Ministries.',
                    steps: [
                        'Step 1: Tier I Computer Based Examination (Quantitative Aptitude, Reasoning, English, General Awareness)',
                        'Step 2: Tier II Computer Based Examination (Mathematical Abilities, Reasoning, English, General Awareness, Computer Knowledge)',
                        'Step 3: Document Verification and Physical Standards Test (if applicable)',
                        'Step 4: Department Allocation and Final Selection'
                    ],
                    pdfUrl: 'https://ssc.nic.in/Downloads/portal/english/Syllabus_CGL.pdf'
                },
                {
                    examName: 'High School (10th/12th)',
                    category: 'Academic',
                    description: 'Central Board of Secondary Education (CBSE) High School and Higher Secondary Certificate examination.',
                    steps: [
                        'Step 1: Continuous Internal Assessment (Practicals & Project Submissions)',
                        'Step 2: Pre-Board Preparatory Exams and Board Admit Card Release',
                        'Step 3: Main Board Written Examinations (Theory Subjects)',
                        'Step 4: Result Declaration, Revaluation (Optional), and Career Counseling'
                    ],
                    pdfUrl: 'https://cbseacademic.nic.in/curriculum_2026.html'
                },
                {
                    examName: 'State PSC Exams',
                    category: 'Govt Exam',
                    description: 'State Public Service Commission Examinations for provincial administrative services (Deputy Collector, DSP, etc.)',
                    steps: [
                        'Step 1: Preliminary Exam (State-specific GK, Aptitude, History)',
                        'Step 2: Main Written Exam (Detailed state-specific papers and descriptive answers)',
                        'Step 3: Personal Interview Panel assessment',
                        'Step 4: Final Merit List and State Administrative Training Academy allocation'
                    ],
                    pdfUrl: 'https://mppsc.mp.gov.in/syllabus.html'
                }
            ];
            await Syllabus.insertMany(defaultSyllabus);
            console.log('🌱 Database seeded successfully with default syllabus!');
        } else {
            console.log('ℹ️ Database already has syllabus records. Skipping seeder.');
        }
    } catch (err) {
        console.error('❌ Database Seeder Error:', err);
    }
};

// Connect to MongoDB Atlas Database
mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log('✅ Connected to EduSphere MongoDB Database successfully!');
        await seedSyllabus();
    })
    .catch((err) => console.error('❌ MongoDB Connection Error:', err));

// Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 EduSphere Server running on port ${PORT}`);
});


module.exports = app;
