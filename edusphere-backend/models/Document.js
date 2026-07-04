const mongoose = require('mongoose');

const DocumentSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    documentName: { type: String, required: true }, // जैसे: '10th Marksheet', 'Provisional Certificate'
    documentUrl: { type: String, required: true }, // पीडीएफ या इमेज फाइल का लिंक
    verificationCode: { type: String, required: true, unique: true }, // यूनीक कोड जिससे डॉक्यूमेंट वेरीफाई होगा
    isVerified: { type: Boolean, default: false }, // एडमिन द्वारा वेरिफिकेशन का स्टेटस
    uploadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Document', DocumentSchema);
