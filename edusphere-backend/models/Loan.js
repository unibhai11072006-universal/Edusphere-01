const mongoose = require('mongoose');

const LoanSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    studentName: { type: String, required: true },
    courseName: { type: String, required: true },
    instituteName: { type: String, required: true },
    loanAmount: { type: Number, required: true },
    parentIncome: { type: Number, required: true },
    loanType: { type: String, required: true },
    applicationNumber: { type: String, required: true, unique: true },
    status: { type: String, default: 'In Review (सत्यापन जारी)' },
    remarks: { type: String, default: 'आपके दस्तावेजों की जांच बैंक अधिकारियों द्वारा की जा रही है।' },
    interestRate: { type: String, required: true },
    appliedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Loan', LoanSchema);
