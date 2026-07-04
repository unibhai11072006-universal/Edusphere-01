const mongoose = require('mongoose');

const AdmissionSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // अप्लाई करने वाले छात्र की ID
    studentName: { type: String, required: true },
    instituteName: { type: String, required: true }, // स्कूल या यूनिवर्सिटी का नाम
    courseName: { type: String, required: true }, // जैसे: '11th Science', 'BTech', 'BA'
    status: { type: String, default: 'Pending' }, // Pending, Approved, or Rejected
    appliedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Admission', AdmissionSchema);
