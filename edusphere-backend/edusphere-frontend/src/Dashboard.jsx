import React, { useState, useEffect } from 'react';
import { BookOpen, School, FileText, ShieldCheck, Download, Award, CheckCircle, Sun, Moon, Globe, BarChart3, BrainCircuit, Briefcase, Coins, UserCheck, Plus, Link, Clock, Building, Check, AlertCircle, Calendar, Upload, Copy } from 'lucide-react';
import AnalyticsDashboard from './AnalyticsDashboard'; 
import JobNotification from './JobNotification';


function Dashboard({ studentName, onLogout }) {
  const [activeTab, setActiveTab] = useState('syllabus');
  const [rollNumber, setRollNumber] = useState('');
  const [resultData, setResultData] = useState(null);
  const [applyForm, setApplyForm] = useState({ institute: '', course: '' });
  const [verifyCode, setVerifyCode] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  // थीम और लैंग्वेज की लोकल स्टेट्स
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState('hi');
  // यूनिवर्सल रिजल्ट पोर्टल की स्टेट्स
  const [examClass, setExamClass] = useState('');
  const [boardName, setBoardName] = useState('');
  const [stateName, setStateName] = useState('');
  const [userCaptcha, setUserCaptcha] = useState('');
  const [captchaCode, setCaptchaCode] = useState('E84X2');
  // डाउनलोडर फ़ीचर की स्टेट्स
  const [downloadName, setDownloadName] = useState('');
  const [downloadId, setDownloadId] = useState('');
  const [downloadType, setDownloadType] = useState('');
  const [downloadedDocResult, setDownloadedDocResult] = useState(null);
  // डिसीजन मेकिंग / AI काउंसलर स्टेट्स
  const [counselorForm, setCounselorForm] = useState({ currentClass: '', interest: '', strength: '' });
  const [aiDecision, setAiDecision] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  // एजुकेशन लोन की नई स्टेट्स
  const [loanForm, setLoanForm] = useState({ studentName: '', courseName: '', instituteName: '', loanAmount: '', parentIncome: '', loanType: '' });
  const [loanResult, setLoanResult] = useState(null);
  const [loanLoading, setLoanLoading] = useState(false);
    // Resume Profile Builder States
  const [profileForm, setProfileForm] = useState({ name: '', email: '', github: '', linkedin: '', leetcode: '', qualification: '', projects: '', techSkills: '', softSkills: '', communicationStyle: '' });
  const [profileResult, setProfileResult] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileImage, setProfileImage] = useState(null);

  // Live Integrated States
  const [syllabusList, setSyllabusList] = useState([]);
  const [selectedSyllabus, setSelectedSyllabus] = useState(null);
  const [admissionApplications, setAdmissionApplications] = useState([]);
  const [myVaultDocs, setMyVaultDocs] = useState([]);
  const [uploadForm, setUploadForm] = useState({ documentName: '', documentUrl: '' });
  const [myLoans, setMyLoans] = useState([]);

  // Fetching Functions
  const fetchSyllabus = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/syllabus');
      const data = await res.json();
      setSyllabusList(data);
    } catch (err) {
      console.error("Error fetching syllabus:", err);
    }
  };

  const fetchAdmissions = async () => {
    const studentId = localStorage.getItem('studentToken');
    if (!studentId) return;
    try {
      const res = await fetch(`http://localhost:5000/api/admission/status/${studentId}`);
      const data = await res.json();
      setAdmissionApplications(data);
    } catch (err) {
      console.error("Error fetching admissions:", err);
    }
  };

  const fetchVaultDocs = async () => {
    const studentId = localStorage.getItem('studentToken');
    if (!studentId) return;
    try {
      const res = await fetch(`http://localhost:5000/api/document/my-vault/${studentId}`);
      const data = await res.json();
      setMyVaultDocs(data);
    } catch (err) {
      console.error("Error fetching vault docs:", err);
    }
  };

  const fetchLoans = async () => {
    const studentId = localStorage.getItem('studentToken');
    if (!studentId) return;
    try {
      const res = await fetch(`http://localhost:5000/api/loan/my-loans/${studentId}`);
      const data = await res.json();
      setMyLoans(data);
    } catch (err) {
      console.error("Error fetching loans:", err);
    }
  };

  const fetchProfile = async () => {
    const studentEmail = localStorage.getItem('studentEmail');
    if (!studentEmail) return;
    try {
      const res = await fetch(`http://localhost:5000/api/profile/details/${studentEmail}`);
      if (res.ok) {
        const data = await res.json();
        setProfileForm({
          name: data.name || '',
          email: data.email || '',
          github: data.github || '',
          linkedin: data.linkedin || '',
          leetcode: data.leetcode || '',
          qualification: data.qualification || '',
          projects: data.projects || '',
          techSkills: data.techSkills || '',
          softSkills: data.softSkills || '',
          communicationStyle: data.communicationStyle || ''
        });
        if (data.profileImage) {
          setProfileImage(data.profileImage);
        }
        setProfileResult({
          score: `${data.score}%`,
          status: data.status,
          remarks: data.score >= 80 
            ? "बधाई हो! आपकी प्रोफाइल उत्कृष्ट है और आप जॉब के लिए तैयार हैं।" 
            : "आपकी प्रोफाइल अच्छी है। कृपया इसे 80% या उससे अधिक करने के लिए गिटहब/लिंक्डइन या प्रोजेक्ट्स जोड़ें।",
          updatedAt: new Date(data.updatedAt).toLocaleDateString()
        });
      } else {
        // First-time user setup
        const defaultName = localStorage.getItem('studentName') || '';
        const defaultEmail = localStorage.getItem('studentEmail') || '';
        setProfileForm(prev => ({ ...prev, name: defaultName, email: defaultEmail }));
      }
    } catch (err) {
      console.error("Error fetching profile:", err);
    }
  };

  // Run on mount
  useEffect(() => {
    fetchSyllabus();
    fetchAdmissions();
    fetchVaultDocs();
    fetchLoans();
    fetchProfile();
  }, []);

  // फोटो को रीड करके Base64 में बदलने का फंक्शन
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result); // फोटो का लाइव यूआरएल स्टेट में सेट करना
      };
      reader.readAsDataURL(file);
    }
  };

  // 1. लाइव यूनिवर्सल रिज़ल्ट चेकर लॉजिक
  const handleCheckResult = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/admission/check-result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rollNumber, examClass, boardName, stateName, userCaptcha, correctCaptcha: captchaCode })
      });
      const data = await res.json();
      if (res.ok) {
        setResultData(data);
      } else {
        alert(data.message);
        setCaptchaCode(Math.random().toString(36).substring(2, 7).toUpperCase());
      }
    } catch (err) {
      alert('सर्वर कनेक्ट करने में समस्या आई।');
    }
  };

  // 2. एडमिशन अप्लाई करने का लॉजिक
  const handleApply = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/admission/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId: localStorage.getItem('studentToken'), studentName, instituteName: applyForm.institute, courseName: applyForm.course })
      });
      const data = await res.json();
      if (res.ok) {
        setStatusMessage(data.message);
        setApplyForm({ institute: '', course: '' });
        fetchAdmissions(); // Live update applications
      } else {
        setStatusMessage(data.message || 'Error submitting application.');
      }
    } catch (err) {
      setStatusMessage('Error submitting application.');
    }
  };

  // 3. डॉक्यूमेंट वेरीफाई करने का लॉजिक
  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:5000/api/document/verify/${verifyCode}`);
      const data = await res.json();
      if (res.ok) {
        setVerificationResult(data);
      } else {
        alert(data.message || 'Verification failed.');
      }
    } catch (err) {
      alert('Invalid code.');
    }
  };

  // 4. सर्टिफिकेट सर्च और डाउनलोड लॉजिक
  const handleSearchAndDownload = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/document/search-download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentName: downloadName, idNumber: downloadId, docType: downloadType })
      });
      const data = await res.json();
      if (res.ok) {
        setDownloadedDocResult(data);
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert('डाउनलोड सर्वर से कनेक्शन फेल हो गया।');
    }
  };

  // 5. AI डिसीजन मेकिंग / काउंसलर लॉजिक
  const handleAiDecisionSubmit = async (e) => {
    e.preventDefault();
    setAiLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/counselor/suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(counselorForm)
      });
      const data = await res.json();
      if (res.ok) {
        setAiDecision(data);
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert('निर्णय इंजन से संपर्क नहीं हो पाया।');
    } finally {
      setAiLoading(false);
    }
  };

  // 6. शिक्षा ऋण आवेदन सबमिशन लॉजिक
  const handleLoanSubmit = async (e) => {
    e.preventDefault();
    setLoanLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/loan/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...loanForm,
          studentId: localStorage.getItem('studentToken')
        })
      });
      const data = await res.json();
      if (res.ok) {
        setLoanResult(data);
        fetchLoans(); // Refresh loan list
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert('लोन सर्वर से कनेक्शन नहीं हो पाया।');
    } finally {
      setLoanLoading(false);
    }
  };

  // New logic for vault upload
  const handleUploadDoc = async (e) => {
    e.preventDefault();
    try {
      const studentId = localStorage.getItem('studentToken');
      const res = await fetch('http://localhost:5000/api/document/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId,
          documentName: uploadForm.documentName,
          documentUrl: uploadForm.documentUrl
        })
      });
      const data = await res.json();
      if (res.ok) {
        alert(data.message);
        setUploadForm({ documentName: '', documentUrl: '' });
        fetchVaultDocs(); // refresh list
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert('अपलोड सर्वर से कनेक्शन फेल हो गया।');
    }
  };

  // Resume Profile Submit Function
  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/profile/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...profileForm, profileImage })
      });
      const data = await res.json();
      if (res.ok) {
        setProfileResult(data);
        fetchProfile(); // reload saved state
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert('प्रोफाइल सर्वर से कनेक्शन नहीं हो पाया।');
    } finally {
      setProfileLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex flex-col transition-all ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-850'}`}>
      
      {/* Top Navbar / Header */}
      <header className={`px-6 py-4 flex justify-between items-center shadow-md transition-all ${darkMode ? 'bg-gray-800 text-white' : 'bg-indigo-700 text-white'}`}>
        <div className="flex items-center space-x-2">
          <Award size={28} />
          <span className="text-xl font-bold tracking-wider">EduSphere Dashboard</span>
        </div>
        
        {/* Right Side Controls */}
        <div className="flex items-center space-x-4">
          <button onClick={() => setDarkMode(!darkMode)} className="p-2 bg-black/10 hover:bg-black/20 rounded-lg transition text-white">
            {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
          </button>
          <button onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')} className="p-2 bg-black/10 hover:bg-black/20 rounded-lg transition flex items-center space-x-1 text-xs font-bold text-white">
            <Globe size={18} />
            <span>{lang === 'hi' ? 'EN' : 'HI'}</span>
          </button>
          <span className="text-sm bg-black/20 px-3 py-1.5 rounded-full font-semibold">🎓 {studentName}</span>
          <button onClick={() => { localStorage.clear(); sessionStorage.clear(); onLogout(); window.location.reload(); }} className="text-xs bg-red-500 hover:bg-red-600 px-4 py-1.5 rounded-md font-bold transition text-white">
            {lang === 'hi' ? 'लॉगआउट' : 'Logout'}
          </button>
        </div>
      </header>

      {/* Main Body Layout */}
      <div className="flex flex-1 flex-col md:flex-row">
        {/* Sidebar Navigation */}
        <nav className={`w-full md:w-64 p-4 space-y-2 border-r transition-all ${darkMode ? 'bg-gray-800 border-gray-700 text-gray-300' : 'bg-white'}`}>
          <button onClick={() => { setActiveTab('syllabus'); setAiDecision(null); setResultData(null); }} className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium ${activeTab === 'syllabus' ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50/50'}`}>
            <BookOpen size={18} /> <span>{lang === 'hi' ? 'सिलेबस & ROADMAP' : 'Syllabus & Roadmaps'}</span>
          </button>
          <button onClick={() => setActiveTab('admission')} className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium ${activeTab === 'admission' ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50/50'}`}>
            <School size={18} /> <span>{lang === 'hi' ? 'एडमिशन पोर्टल' : 'Admission Portal'}</span>
          </button>
          <button onClick={() => setActiveTab('result')} className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium ${activeTab === 'result' ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50/50'}`}>
            <FileText size={18} /> <span>{lang === 'hi' ? 'लाइव रिज़ल्ट चेकर' : 'Live Result Checker'}</span>
          </button>
          <button onClick={() => setActiveTab('vault')} className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium ${activeTab === 'vault' ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50/50'}`}>
            <ShieldCheck size={18} /> <span>{lang === 'hi' ? 'डाउनलोड & वेरिफिकेशन' : 'Download & Verify'}</span>
          </button>
          <button onClick={() => setActiveTab('decision')} className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium ${activeTab === 'decision' ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50/50'}`}>
            <BrainCircuit size={18} /> <span>{lang === 'hi' ? 'AI कैरियर गाइडेंस' : 'AI Career Guidance'}</span>
          </button>
          <button onClick={() => setActiveTab('analytics')} className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium ${activeTab === 'analytics' ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50/50'}`}>
            <BarChart3 size={18} /> <span>{lang === 'hi' ? 'एनालिटिक्स ग्राफ़' : 'Live Analytics'}</span>
          </button>
          <button onClick={() => setActiveTab('jobs')} className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium ${activeTab === 'jobs' ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50/50'}`}>
            <Briefcase size={18} /> <span>{lang === 'hi' ? 'जॉब नोटिफिकेशन' : 'Job Notifications'}</span>
          </button>
          <button onClick={() => setActiveTab('loan')} className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium ${activeTab === 'loan' ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50/50'}`}>
            <Coins size={18} /> <span>{lang === 'hi' ? 'विद्यार्थी शिक्षा ऋण' : 'Education Loan'}</span>
          </button>
          <button onClick={() => setActiveTab('profile')} className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium ${activeTab === 'profile' ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50/50'}`}>
            <UserCheck size={18} /> <span>{lang === 'hi' ? 'प्रोफ़ाइल / रेज़्यूमे बिल्डर' : 'Profile / Resume'}</span>
          </button>

        </nav>

        {/* Dynamic Content Switching Area */}
        <main className="flex-1 p-6">

          {/* TAB 1: SYLLABUS & ROADMAPS */}
          {activeTab === 'syllabus' && (
            <div className={`p-6 rounded-xl shadow-sm space-y-6 ${darkMode ? 'bg-gray-800 text-white' : 'bg-white'}`}>
              <h2 className="text-xl font-bold border-b pb-2">{lang === 'hi' ? 'परीक्षा सिलेबस और रोडमैप' : 'Exam Syllabus & Roadmaps'}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {syllabusList.map((exam, idx) => (
                  <div key={idx} className={`border p-4 rounded-xl flex flex-col justify-between ${darkMode ? 'border-gray-700 bg-gray-700' : 'bg-gray-50'} hover:shadow-md transition`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full font-bold uppercase">{exam.category}</span>
                        <h3 className="font-bold text-sm mt-1">{exam.examName}</h3>
                      </div>
                      <a href={exam.pdfUrl} target="_blank" rel="noopener noreferrer" className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 transition" title="Download Syllabus PDF"><Download size={15} /></a>
                    </div>
                    <p className="text-xs text-gray-500 mt-2 line-clamp-2">{exam.description}</p>
                    <button onClick={() => setSelectedSyllabus(exam)} className="text-indigo-600 hover:text-indigo-750 text-xs font-bold mt-4 flex items-center space-x-1 self-start">
                      <span>{lang === 'hi' ? 'रोडमैप और विवरण देखें →' : 'View Roadmap & Details →'}</span>
                    </button>
                  </div>
                ))}
              </div>

              {selectedSyllabus && (
                <div className={`p-6 border-2 border-indigo-200 rounded-xl mt-6 space-y-4 animate-fade-in relative ${darkMode ? 'bg-gray-800' : 'bg-indigo-50/25'}`}>
                  <button onClick={() => setSelectedSyllabus(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 font-bold">✕</button>
                  <h3 className="text-lg font-bold text-indigo-750">{selectedSyllabus.examName} - {lang === 'hi' ? 'तैयारी रोडमैप' : 'Preparation Roadmap'}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{selectedSyllabus.description}</p>
                  
                  <div className="relative border-l-2 border-indigo-300 ml-3 pl-6 space-y-4 py-2">
                    {selectedSyllabus.steps.map((step, idx) => (
                      <div key={idx} className="relative">
                        <div className="absolute -left-[31px] top-0.5 bg-indigo-650 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold">
                          {idx + 1}
                        </div>
                        <p className="text-xs font-semibold text-gray-800">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: ADMISSION PORTAL */}
          {activeTab === 'admission' && (
            <div className="space-y-6">
              <div className={`p-6 rounded-xl shadow-sm max-w-lg ${darkMode ? 'bg-gray-800 text-white' : 'bg-white'}`}>
                <h2 className="text-xl font-bold border-b pb-2 mb-4 text-indigo-605">{lang === 'hi' ? 'सेंट्रलाइज्ड अप्लाई फॉर्म' : 'Centralized Apply Form'}</h2>
                <form onSubmit={handleApply} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">स्कूल / विश्वविद्यालय का नाम (Institute Name)</label>
                    <input type="text" required className="w-full border p-2 rounded-lg text-sm bg-transparent" placeholder="e.g., IIT Delhi / DAV Public School" value={applyForm.institute} onChange={(e) => setApplyForm({...applyForm, institute: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">कोर्स / कक्षा (Course Name)</label>
                    <input type="text" required className="w-full border p-2 rounded-lg text-sm bg-transparent" placeholder="e.g., B.Tech Computer Science / Class 11th" value={applyForm.course} onChange={(e) => setApplyForm({...applyForm, course: e.target.value})} />
                  </div>
                  <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm py-2 rounded-lg font-semibold transition">{lang === 'hi' ? 'आवेदन सबमिट करें' : 'Submit Application'}</button>
                </form>
                {statusMessage && <div className="mt-4 p-2 bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs rounded-md text-center font-semibold">{statusMessage}</div>}
              </div>

              <div className={`p-6 rounded-xl shadow-sm ${darkMode ? 'bg-gray-800 text-white' : 'bg-white'}`}>
                <h3 className="text-md font-bold text-indigo-605 mb-4">{lang === 'hi' ? 'आपके सबमिट किए गए आवेदन (Applications Tracker)' : 'Your Submitted Applications Status'}</h3>
                {admissionApplications.length === 0 ? (
                  <p className="text-xs text-gray-400">{lang === 'hi' ? 'कोई आवेदन रिकॉर्ड नहीं मिला।' : 'No applications submitted yet.'}</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left border rounded-xl overflow-hidden">
                      <thead>
                        <tr className="bg-indigo-50 text-indigo-900 border-b">
                          <th className="p-3">S.No</th>
                          <th className="p-3">Institute Name</th>
                          <th className="p-3">Course Name</th>
                          <th className="p-3">Applied Date</th>
                          <th className="p-3">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {admissionApplications.map((app, idx) => (
                          <tr key={idx} className="border-b hover:bg-gray-50/50">
                            <td className="p-3 font-semibold">{idx + 1}</td>
                            <td className="p-3 font-bold">{app.instituteName}</td>
                            <td className="p-3 font-semibold text-indigo-650">{app.courseName}</td>
                            <td className="p-3 text-gray-400">{new Date(app.appliedAt).toLocaleDateString()}</td>
                            <td className="p-3">
                              <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                                app.status === 'Approved' ? 'bg-green-100 text-green-700' :
                                app.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                              }`}>
                                {app.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: LIVE UNIVERSAL RESULT CHECKER */}
          {activeTab === 'result' && (
            <div className={`p-6 rounded-xl shadow-sm space-y-6 ${darkMode ? 'bg-gray-800 text-white' : 'bg-white'}`}>
              <h2 className="text-xl font-bold border-b pb-2 text-indigo-600">🏛️ {lang === 'hi' ? 'अखिल भारतीय परीक्षा परिणाम पोर्टल' : 'All India Examination Results Portal'}</h2>
              <form onSubmit={handleCheckResult} className="space-y-4 max-w-xl text-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">परीक्षा श्रेणी (Category)</label>
                    <select required className="w-full border p-2 rounded-lg text-sm bg-white" value={examClass} onChange={(e) => setExamClass(e.target.value)}>
                      <option value="">-- चुनें --</option>
                      <option value="High School">High School (10th)</option>
                      <option value="Higher Secondary">Higher Secondary (12th)</option>
                      <option value="University Exam">University Semester Exam</option>
                      <option value="JEE Main/Advanced">JEE Main/Advanced</option>
                      <option value="NEET UG">NEET UG</option>
                      <option value="CUET">CUET Entrance</option>
                      <option value="UPSC CSE Prelims">UPSC CSE Prelims</option>
                      <option value="SSC CGL/GD">SSC CGL/GD</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">परीक्षा बोर्ड (Board Body)</label>
                    <select required className="w-full border p-2 rounded-lg text-sm bg-white" value={boardName} onChange={(e) => setBoardName(e.target.value)}>
                      <option value="">-- चुनें --</option>
                      <option value="NTA">NTA</option>
                      <option value="UPSC">UPSC</option>
                      <option value="SSC">SSC</option>
                      <option value="CBSE">CBSE Board</option>
                      <option value="State Board">State Board</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">राज्य (State)</label>
                    <select required className="w-full border p-2 rounded-lg text-sm bg-white" value={stateName} onChange={(e) => setStateName(e.target.value)}>
                      <option value="">-- चुनें --</option>
                      <option value="Madhya Pradesh">Madhya Pradesh</option>
                      <option value="Uttar Pradesh">Uttar Pradesh</option>
                      <option value="Bihar">Bihar</option>
                      <option value="Delhi">Delhi</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">अनुक्रमांक / रोल नंबर</label>
                    <input type="text" placeholder="e.g., 20261054" required className="w-full border p-2 rounded-lg text-sm bg-white" value={rollNumber} onChange={(e) => setRollNumber(e.target.value)} />
                  </div>
                </div>
                <div className="flex items-center space-x-4 border-t pt-4">
                  <div className="bg-gray-300 text-gray-800 tracking-widest font-mono font-bold px-4 py-2 rounded text-lg line-through">{captchaCode}</div>
                  <input type="text" placeholder="Enter Captcha" required className="flex-1 border p-2 rounded-lg text-sm bg-white font-mono" value={userCaptcha} onChange={(e) => setUserCaptcha(e.target.value)} />
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white text-sm py-2.5 rounded-lg font-bold shadow-md">परिणाम देखें</button>
              </form>
              {resultData && (
                <div className={`border-2 border-dashed rounded-2xl p-6 max-w-2xl shadow-lg mt-6 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-amber-50/40 border-amber-200 text-gray-800'}`}>
                  <h3 className="font-bold text-center border-b pb-2 text-amber-800">{resultData.boardName} SCORECARD</h3>
                  <div className="grid grid-cols-2 gap-2 text-xs my-4 bg-white/50 p-3 rounded-lg text-gray-950">
                    <p><strong>परीक्षार्थी:</strong> {resultData.studentName}</p>
                    <p><strong>रोल नंबर:</strong> {resultData.rollNumber}</p>
                    <p><strong>स्थिति:</strong> <span className="text-green-600 font-bold">{resultData.status}</span></p>
                    <p><strong>स्कोर/प्रतिशत:</strong> <span className="text-indigo-600 font-bold">{resultData.percentage}</span></p>
                  </div>
                  <table className="w-full text-xs text-left border">
                    <thead>
                      <tr className="bg-indigo-50 text-indigo-900 border-b"><th className="p-2">Paper Name</th><th className="p-2">Score Secured</th></tr>
                    </thead>
                    <tbody>
                      {resultData.subjects.map((sub, i) => (
                        <tr key={i} className="border-b"><td className="p-2 font-medium">{sub.name}</td><td className="p-2 font-bold text-indigo-600">{sub.total} Marks</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
          {/* TAB 4: DOCUMENT DOWNLOAD & VERIFICATION */}
          {activeTab === 'vault' && (
            <div className="space-y-8 text-gray-800">
              {/* My Vault List */}
              <div className={`p-6 rounded-xl shadow-sm space-y-4 max-w-xl ${darkMode ? 'bg-gray-800 text-white' : 'bg-white'}`}>
                <h2 className="text-xl font-bold border-b pb-2 text-indigo-600 flex items-center space-x-2">
                  <ShieldCheck size={22} />
                  <span>{lang === 'hi' ? 'आपका सुरक्षित दस्तावेज़ वॉल्ट (My Vault)' : 'Your Secure Document Vault'}</span>
                </h2>
                {myVaultDocs.length === 0 ? (
                  <p className="text-xs text-gray-400">{lang === 'hi' ? 'आपके वॉल्ट में अभी कोई दस्तावेज़ नहीं है।' : 'No documents in vault yet.'}</p>
                ) : (
                  <div className="space-y-3">
                    {myVaultDocs.map((doc, idx) => (
                      <div key={idx} className="border p-3 rounded-xl flex flex-col space-y-2 hover:bg-gray-55/10 transition">
                        <div className="flex justify-between items-center">
                          <div>
                            <h4 className="font-bold text-xs text-indigo-900">{doc.documentName}</h4>
                            <p className="text-[10px] text-gray-400">Uploaded: {new Date(doc.uploadedAt).toLocaleDateString()}</p>
                          </div>
                          <span className={`text-[10px] px-2.5 py-0.5 rounded font-bold ${doc.isVerified ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                            {doc.isVerified ? 'VERIFIED' : 'PENDING'}
                          </span>
                        </div>
                        <div className="flex justify-between items-center bg-gray-100 p-2 rounded-lg text-xs font-mono">
                          <span className="text-gray-655 text-[10px]">Code: <strong className="text-indigo-700">{doc.verificationCode}</strong></span>
                          <div className="flex space-x-2">
                            <button 
                              onClick={() => {
                                navigator.clipboard.writeText(doc.verificationCode);
                                alert('सत्यापन कोड कॉपी कर लिया गया है!');
                              }} 
                              className="text-[10px] text-indigo-650 hover:underline flex items-center space-x-0.5 font-semibold"
                            >
                              <Copy size={10} /> <span>Copy Code</span>
                            </button>
                            <a href={doc.documentUrl} target="_blank" rel="noopener noreferrer" className="text-[10px] text-green-600 hover:underline font-bold">View File</a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Document Upload Form */}
              <div className={`p-6 rounded-xl shadow-sm space-y-4 max-w-xl ${darkMode ? 'bg-gray-800 text-white' : 'bg-white'}`}>
                <h2 className="text-xl font-bold border-b pb-2 text-indigo-600 flex items-center space-x-2">
                  <Upload size={22} />
                  <span>{lang === 'hi' ? 'वॉल्ट में नया दस्तावेज़ जोड़ें' : 'Add Document to Secure Vault'}</span>
                </h2>
                <form onSubmit={handleUploadDoc} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">दस्तावेज़ का नाम (Document Name)</label>
                    <input 
                      type="text" 
                      placeholder="e.g., 10th Marksheet, BCA Degree, Internship Letter" 
                      required 
                      className="w-full border p-2 rounded-lg text-sm bg-white text-gray-850" 
                      value={uploadForm.documentName} 
                      onChange={(e) => setUploadForm({...uploadForm, documentName: e.target.value})} 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">दस्तावेज़ का वेब लिंक/URL (Document Link)</label>
                    <input 
                      type="url" 
                      placeholder="e.g., https://drive.google.com/file/... or any PDF link" 
                      required 
                      className="w-full border p-2 rounded-lg text-sm bg-white text-gray-850" 
                      value={uploadForm.documentUrl} 
                      onChange={(e) => setUploadForm({...uploadForm, documentUrl: e.target.value})} 
                    />
                  </div>
                  <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm py-2 rounded-lg font-bold transition">
                    {lang === 'hi' ? 'वॉल्ट में अपलोड करें' : 'Upload to Vault'}
                  </button>
                </form>
              </div>

              <div className={`p-6 rounded-xl shadow-sm space-y-4 max-w-xl ${darkMode ? 'bg-gray-800 text-white' : 'bg-white'}`}>
                <h2 className="text-xl font-bold border-b pb-2 text-indigo-600 flex items-center space-x-2"><Download size={22} /> <span>डिजिटल दस्तावेज़ डाउनलोड केंद्र</span></h2>
                <form onSubmit={handleSearchAndDownload} className="space-y-3">
                  <input type="text" placeholder="Student Name" required className="w-full border p-2 rounded-lg text-sm bg-white text-gray-850" value={downloadName} onChange={(e) => setDownloadName(e.target.value)} />
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" placeholder="Roll/App No." required className="w-full border p-2 rounded-lg text-sm bg-white text-gray-850" value={downloadId} onChange={(e) => setDownloadId(e.target.value)} />
                    <select required className="w-full border p-2 rounded-lg text-sm bg-white text-gray-700" value={downloadType} onChange={(e) => setDownloadType(e.target.value)}>
                      <option value="">-- दस्तावेज़ प्रकार --</option>
                      <option value="10th/12th Marksheet">Marksheet</option>
                      <option value="Graduation Diploma">Diploma</option>
                    </select>
                  </div>
                  <button type="submit" className="w-full bg-indigo-600 text-white text-sm py-2 rounded-lg font-bold">खोजें और जनरेट करें</button>
                </form>
                {downloadedDocResult && (
                  <div className="border-2 border-indigo-200 rounded-xl p-4 bg-indigo-50/50 space-y-2 mt-2">
                    <p><strong>नाम:</strong> {downloadedDocResult.studentName} | <strong>दस्तावेज़:</strong> {downloadedDocResult.docType}</p>
                    <a href={downloadedDocResult.pdfUrl} target="_blank" rel="noopener noreferrer" className="w-full bg-green-600 text-white text-xs py-2 rounded-lg font-bold flex items-center justify-center space-x-1"><Download size={14} /> <span>PDF डाउनलोड करें</span></a>
                  </div>
                )}
              </div>

              <div className={`p-6 rounded-xl shadow-sm space-y-4 max-w-xl ${darkMode ? 'bg-gray-800 text-white' : 'bg-white'}`}>
                <h2 className="text-xl font-bold border-b pb-2 text-gray-700">सुरक्षित दस्तावेज़ सत्यापन इंजन</h2>
                <form onSubmit={handleVerify} className="flex space-x-2">
                  <input type="text" placeholder="Verification Code" required className="flex-1 border p-2 rounded-lg text-sm bg-white text-gray-700" value={verifyCode} onChange={(e) => setVerifyCode(e.target.value)} />
                  <button type="submit" className="bg-indigo-600 text-white text-sm px-4 rounded-lg font-semibold">Verify</button>
                </form>
                {verificationResult && (
                  <div className="p-4 border rounded-lg bg-green-50 text-gray-700 flex items-center space-x-2">
                    <CheckCircle className="text-green-600" /><span><strong>ORIGINAL & VERIFIED:</strong> {verificationResult.documentName}</span>
                  </div>
                )}
              </div>
            </div>
          )}
          {/* TAB 5: AI CAREER GUIDE / DECISION MAKING PANEL */}
          {activeTab === 'decision' && (
            <div className={`p-6 rounded-xl shadow-sm space-y-6 max-w-2xl ${darkMode ? 'bg-gray-800 text-white' : 'bg-white'}`}>
              <h2 className="text-xl font-bold border-b pb-2 text-indigo-650 flex items-center space-x-2"><BrainCircuit size={24} /> <span>AI आधारित निर्णय एवं कैरियर मार्गदर्शक</span></h2>
              <form onSubmit={handleAiDecisionSubmit} className="space-y-4 text-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">वर्तमान कक्षा</label>
                    <select required className="w-full border p-2 rounded-lg text-sm bg-white" value={counselorForm.currentClass} onChange={(e) => setCounselorForm({...counselorForm, currentClass: e.target.value})}>
                      <option value="">-- चुनें --</option>
                      <option value="10th">Class 10th / 12th</option>
                      <option value="College">College / Graduation</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">मुख्य रुचि (Interest)</label>
                    <select required className="w-full border p-2 rounded-lg text-sm bg-white" value={counselorForm.interest} onChange={(e) => setCounselorForm({...counselorForm, interest: e.target.value})}>
                      <option value="">-- चुनें --</option>
                      <option value="Coding & Tech">Coding & Tech</option>
                      <option value="Govt Jobs">Government Exams</option>
                      <option value="Medical">Medical Science</option>
                      <option value="Business">Business & Management</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">अपनी ताकत (Strength)</label>
                    <select required className="w-full border p-2 rounded-lg text-sm bg-white" value={counselorForm.strength} onChange={(e) => setCounselorForm({...counselorForm, strength: e.target.value})}>
                      <option value="">-- चुनें --</option>
                      <option value="Problem Solving">Problem Solving / Logic</option>
                      <option value="Memory & Reading">Memory & Fast Reading</option>
                      <option value="Science">Science Core Experiments</option>
                    </select>
                  </div>
                </div>
                <button type="submit" disabled={aiLoading} className="w-full bg-indigo-600 text-white text-sm py-2.5 rounded-lg font-bold shadow-md">{aiLoading ? 'AI निर्णय ले रहा है...' : 'AI निर्णय और रोडमैप प्राप्त करें'}</button>
              </form>
              {aiDecision && (
                <div className="border-2 border-indigo-400 rounded-2xl p-6 bg-indigo-50/40 text-gray-800 space-y-4 shadow-lg">
                  <h3 className="font-bold text-indigo-900 uppercase">🎯 AI अनुशंसित कैरियर पथ</h3>
                  <p className="text-xl font-extrabold text-indigo-700">{aiDecision.careerPath}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="bg-white p-3 rounded-xl border"><p className="font-bold text-gray-500">सर्वश्रेष्ठ कोर्सेज:</p><ul className="list-disc pl-4 font-semibold text-indigo-900">{aiDecision.bestCourses.map((c, i) => <li key={i}>{c}</li>)}</ul></div>
                    <div className="bg-white p-3 rounded-xl border"><p className="font-bold text-gray-500">अनुमानित सैलरी:</p><p className="text-sm font-bold text-green-600">{aiDecision.salaryExpectation}</p></div>
                  </div>
                  <div className="bg-indigo-900 text-white p-4 rounded-xl text-xs"><p className="font-bold text-indigo-200">🚀 अगला कदम:</p><p>{aiDecision.nextStep}</p></div>
                </div>
              )}
            </div>
          )}

          {/* TAB 6: LIVE ANALYTICS DASHBOARD GRAPHS */}
          {activeTab === 'analytics' && (
            <AnalyticsDashboard darkMode={darkMode} lang={lang} />
          )}

          {/* TAB 7: LIVE JOB NOTIFICATION PORTAL */}
          {activeTab === 'jobs' && (
            <JobNotification darkMode={darkMode} lang={lang} />
          )}

          {/* NEW TAB 8: NATIONAL EDUCATION LOAN SYSTEM */}
          {activeTab === 'loan' && (
            <div className="space-y-6 text-gray-800">
              <div className="border-b pb-2">
                <h2 className="text-xl font-bold text-indigo-650 flex items-center space-x-2">
                  <Coins size={24} />
                  <span>{lang === 'hi' ? 'विद्या लक्ष्मी राष्ट्रीय शिक्षा ऋण पोर्टल' : 'Vidya Lakshmi National Education Loan'}</span>
                </h2>
                <p className="text-xs text-gray-400 mt-1">आर्थिक रूप से कमजोर और होनहार छात्रों के लिए उच्च शिक्षा हेतु 0% से कम प्रोसेसिंग फीस पर लोन।</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* लोन आवेदन फॉर्म */}
                <div className={`p-6 rounded-xl shadow-sm space-y-4 lg:col-span-2 ${darkMode ? 'bg-gray-800 text-white' : 'bg-white'}`}>
                  <h3 className="text-md font-bold text-indigo-500">📝 {lang === 'hi' ? 'सर्टिफाइड लोन एप्लीकेशन फॉर्म' : 'Loan Application Form'}</h3>
                  
                  <form onSubmit={handleLoanSubmit} className="space-y-4 text-sm text-gray-700">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1">विद्यार्थी का नाम (As per Aadhar)</label>
                        <input type="text" required className="w-full border p-2 rounded-lg bg-white" placeholder="Rahul Kumar" value={loanForm.studentName} onChange={(e) => setLoanForm({...loanForm, studentName: e.target.value})} />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1">चयनित कोर्स / क्लास (Course Name)</label>
                        <input type="text" required className="w-full border p-2 rounded-lg bg-white" placeholder="e.g., B.Tech / MBBS / MBA" value={loanForm.courseName} onChange={(e) => setLoanForm({...loanForm, courseName: e.target.value})} />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1">कॉलेज / यूनिवर्सिटी का नाम</label>
                        <input type="text" required className="w-full border p-2 rounded-lg bg-white" placeholder="e.g., IIT Delhi / DU" value={loanForm.instituteName} onChange={(e) => setLoanForm({...loanForm, instituteName: e.target.value})} />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1">परिवार की कुल वार्षिक आय (Annual Income)</label>
                        <select required className="w-full border p-2 rounded-lg bg-white" value={loanForm.parentIncome} onChange={(e) => setLoanForm({...loanForm, parentIncome: e.target.value})}>
                          <option value="">-- चुनें --</option>
                          <option value="120000">₹1.5 Lakh से कम (Eligible for Subsidy)</option>
                          <option value="400000">₹1.5 Lakh से ₹5 Lakh के बीच</option>
                          <option value="800000">₹5 Lakh से अधिक</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1">लोन राशि की आवश्यकता (Amount Required)</label>
                        <input type="number" required className="w-full border p-2 rounded-lg bg-white" placeholder="e.g., 250000" value={loanForm.loanAmount} onChange={(e) => setLoanForm({...loanForm, loanAmount: e.target.value})} />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1">लोन श्रेणी (Loan Type)</label>
                        <select required className="w-full border p-2 rounded-lg bg-white" value={loanForm.loanType} onChange={(e) => setLoanForm({...loanForm, loanType: e.target.value})}>
                          <option value="">-- चुनें --</option>
                          <option value="Government Subsidy Loan">Govt Subsidy Scheme (कम ब्याज दर)</option>
                          <option value="Commercial Vidya Loan">Commercial Higher Studies Loan</option>
                        </select>
                      </div>
                    </div>

                    <button type="submit" disabled={loanLoading} className="w-full bg-indigo-600 hover:bg-indigo-755 text-white font-bold py-2.5 rounded-lg transition shadow-md">
                      {loanLoading ? 'प्रसंस्करण जारी है...' : 'शिक्षा ऋण के लिए डिजिटली अप्लाई करें'}
                    </button>
                  </form>
                </div>

                {/* लोन स्वीकृति स्थिति (Live Tracker Card) */}
                <div className="space-y-4">
                  <div className={`p-4 rounded-xl border border-dashed text-center bg-gradient-to-br from-indigo-50 to-blue-50 text-gray-800`}>
                    <h4 className="font-bold text-xs text-indigo-900 uppercase tracking-wider">🏦 संबद्ध बैंक नेटवर्क</h4>
                    <p className="text-[11px] text-gray-500 mt-1">SBI, PNB, Bank of Baroda & HDFC Education Partner</p>
                  </div>

                  {myLoans.length === 0 ? (
                    <div className="text-center p-6 border rounded-xl bg-gray-50/50">
                      <p className="text-xs text-gray-400">{lang === 'hi' ? 'कोई सक्रिय लोन आवेदन नहीं।' : 'No active loan applications.'}</p>
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
                      {myLoans.map((loan, idx) => (
                        <div key={idx} className="border-2 border-indigo-200 bg-white rounded-xl p-4 shadow-md space-y-2 text-xs text-gray-700 animate-fade-in">
                          <div className="flex justify-between items-center border-b pb-1.5 border-indigo-100">
                            <span className="font-extrabold text-indigo-900">LOAN APPLICATION #{idx + 1}</span>
                            <span className="font-mono text-[9px] bg-indigo-600 text-white px-2 py-0.5 rounded font-bold">{loan.applicationNumber}</span>
                          </div>
                          <p><strong>कोर्स:</strong> {loan.courseName} | <strong>यूनिवर्सिटी:</strong> {loan.instituteName}</p>
                          <p><strong>लोन राशि:</strong> <span className="text-xs font-bold text-indigo-750">₹{loan.loanAmount}</span></p>
                          <p><strong>ब्याज दर:</strong> <span className="font-bold text-amber-605">{loan.interestRate}</span></p>
                          
                          <div className="p-2.5 bg-indigo-950 text-white rounded-lg space-y-1 mt-2">
                            <p className="font-bold tracking-wider text-[9px] text-indigo-200 uppercase">📍 वर्तमान स्थिति:</p>
                            <p className="font-bold text-green-400">{loan.status}</p>
                            <p className="text-[10px] text-indigo-100 italic leading-snug">{loan.remarks}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 9: AI PROFILE & RESUME BUILDER SYSTEM */}
          {activeTab === 'profile' && (
            <div className="space-y-6 text-gray-800">
              <div className="border-b pb-2">
                <h2 className="text-xl font-bold text-indigo-600 flex items-center space-x-2">
                  <UserCheck size={24} />
                  <span>{lang === 'hi' ? 'एआई डिजिटल रेज़्यूमे एवं प्रोफ़ाइल प्रबंधन' : 'AI Digital Resume & Profile Portfolio'}</span>
                </h2>
                <p className="text-xs text-gray-400 mt-1">अपनी योग्यता, प्रोजेक्ट्स और सोशल क्रेडेंशियल्स दर्ज करके कंपनियों के लिए जॉब-रेडी रेज़्यूमे तैयार करें।</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* मुख्य रेज़्यूमे इनपुट फॉर्म */}
                {/* प्रोफेशनल फोटो अपलोड बॉक्स */}
                      <div className="md:col-span-2 flex items-center space-x-4 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-xl border border-dashed border-indigo-300">
                        <div className="w-16 h-16 rounded-full border-2 border-indigo-600 flex-shrink-0 overflow-hidden bg-gray-200 flex items-center justify-center">
                          {profileImage ? (
                            <img src={profileImage} alt="Profile Preview" className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-[10px] text-gray-400 font-bold">No Photo</span>
                          )}
                        </div>
                        <div>
                          
                          <label className="block text-xs font-bold text-indigo-600 mb-1 cursor-pointer hover:underline">
                            📸 अपनी प्रोफेशनल फोटो अपलोड करें (Upload Photo)
                            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                          </label>
                          <p className="text-[10px] text-gray-400">फॉर्मल कपड़ों और साफ बैकग्राउंड वाली पासपोर्ट साइज फोटो चुनें।</p>
                        </div>
                      </div>
                <form onSubmit={handleProfileSubmit} className={`p-6 rounded-xl shadow-sm space-y-4 lg:col-span-2 ${darkMode ? 'bg-gray-800 text-white' : 'bg-white'} text-sm text-gray-700`}>
                  
                  {/* सेक्शन ए: व्यक्तिगत विवरण एवं लिंक्स */}
                  
                  <div className="space-y-3">
                    <h3 className="font-bold text-xs text-indigo-500 uppercase tracking-wider">👤 1. व्यक्तिगत विवरण एवं क्रेडेंशियल्स</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-500 mb-0.5">पूरा नाम (As per Aadhar Card) *</label>
                        <input type="text" required className="w-full border p-2 rounded-lg bg-white" placeholder="Rahul Kumar" value={profileForm.name} onChange={(e) => setProfileForm({...profileForm, name: e.target.value})} />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-500 mb-0.5">आधिकारिक ईमेल आईडी *</label>
                        <input type="email" required className="w-full border p-2 rounded-lg bg-white" placeholder="rahul@example.com" value={profileForm.email} onChange={(e) => setProfileForm({...profileForm, email: e.target.value})} />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-500 mb-0.5">GitHub प्रोफाइल लिंक (Optional)</label>
                        <input type="url" className="w-full border p-2 rounded-lg bg-white" placeholder="https://github.com" value={profileForm.github} onChange={(e) => setProfileForm({...profileForm, github: e.target.value})} />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-500 mb-0.5">LinkedIn प्रोफाइल लिंक (Optional)</label>
                        <input type="url" className="w-full border p-2 rounded-lg bg-white" placeholder="https://linkedin.com" value={profileForm.linkedin} onChange={(e) => setProfileForm({...profileForm, linkedin: e.target.value})} />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-[11px] font-semibold text-gray-500 mb-0.5">LeetCode / Coding Profile Handle (Optional)</label>
                        <input type="text" className="w-full border p-2 rounded-lg bg-white" placeholder="e.g., rahul_coder26" value={profileForm.leetcode} onChange={(e) => setProfileForm({...profileForm, leetcode: e.target.value})} />
                      </div>
                    </div>
                  </div>
                                    {/* सेक्शन बी: एकेडमिक्स एवं प्रोजेक्ट्स */}
                  <div className="space-y-3 border-t pt-4">
                    <h3 className="font-bold text-xs text-indigo-500 uppercase tracking-wider">🎓 2. शैक्षणिक योग्यता एवं लाइव प्रोजेक्ट्स</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-500 mb-0.5">उच्चतम शैक्षणिक योग्यता (Qualification Details)</label>
                        <textarea rows="2" className="w-full border p-2 rounded-lg bg-white" placeholder="e.g., B.Tech in Computer Science, IIT Delhi (2022-2026) - 8.5 CGPA" value={profileForm.qualification} onChange={(e) => setProfileForm({...profileForm, qualification: e.target.value})}></textarea>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-500 mb-0.5">आपके मुख्य प्रोजेक्ट्स का विवरण (Projects - Titles & Tech Used)</label>
                        <textarea rows="2" className="w-full border p-2 rounded-lg bg-white" placeholder="e.g., 1. EduSphere App using MERN Stack & Recharts. 2. E-Commerce Website using React." value={profileForm.projects} onChange={(e) => setProfileForm({...profileForm, projects: e.target.value})}></textarea>
                      </div>
                    </div>
                  </div>
                                    {/* सेक्शन सी: स्किल्स वर्गीकरण */}
                  <div className="space-y-3 border-t pt-4">
                    <h3 className="font-bold text-xs text-indigo-500 uppercase tracking-wider">🛠️ 3. बहुमुखी कौशल (Multi-Dimensional Skills)</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-500 mb-0.5">तकनीकी कौशल (Technical Skills - Languages/Tools)</label>
                        <input type="text" className="w-full border p-2 rounded-lg bg-white" placeholder="e.g., React.js, Node.js, MongoDB, Java, Python, Git" value={profileForm.techSkills} onChange={(e) => setProfileForm({...profileForm, techSkills: e.target.value})} />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-500 mb-0.5">सॉफ्ट स्किल्स (Soft Skills)</label>
                          <input type="text" className="w-full border p-2 rounded-lg bg-white" placeholder="e.g., Teamwork, Leadership, Time Management" value={profileForm.softSkills} onChange={(e) => setProfileForm({...profileForm, softSkills: e.target.value})} />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-500 mb-0.5">कम्युनिकेशन/वार्तालाप शैली</label>
                          <select className="w-full border p-2 rounded-lg bg-white text-gray-700" value={profileForm.communicationStyle} onChange={(e) => setProfileForm({...profileForm, communicationStyle: e.target.value})}>
                            <option value="">-- चुनें --</option>
                            <option value="Professional English & Hindi">Professional English & Hindi</option>
                            <option value="Fluent English / Corporates Ready">Fluent English / Corporate Ready</option>
                            <option value="Bilingual / Adaptable">Bilingual / Regional Languages</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button type="submit" disabled={profileLoading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg transition shadow-md mt-4">
                    {profileLoading ? 'प्रोफ़ाइल प्रोसेस हो रही है...' : 'डिजिटल रेज़्यूमे प्रोफ़ाइल सिंक करें'}
                  </button>
                </form>
                
               {/* दायां पैनल: लाइव रेज़्यूमे प्रीव्यू और एआई स्कोरकार्ड */}
                <div className="space-y-4">
                  {profileResult && (
                    <div className="border-2 border-green-500 bg-white rounded-xl p-4 shadow-xl space-y-3 text-xs text-gray-700 animate-fade-in">
                      <div className="flex justify-between items-center border-b pb-1.5 border-green-200">
                        <span className="font-extrabold text-green-700">🎯 AI RESUME SCORECARD</span>
                        <span className="text-[10px] bg-green-600 text-white px-2 py-0.5 rounded font-bold">{profileResult.score}</span>
                      </div>
                      <p><strong>प्रोफ़ाइल स्थिति:</strong> <span className="text-indigo-600 font-bold">{profileResult.status}</span></p>
                      <p className="p-2 bg-green-50 border border-green-200 rounded text-gray-600 font-medium italic">{profileResult.remarks}</p>
                      <p className="text-[10px] text-gray-400 text-right">Last Sync: {profileResult.updatedAt}</p>
                    </div>
                  )}

                  {/* असली दिखने वाला डिजिटल रेज़्यूमे कार्ड (Instant Job-Ready Resume Card) */}
                  <div className={`p-5 rounded-xl border-2 shadow-lg border-indigo-100 bg-slate-50 text-gray-800 space-y-4`}>
                    <div className="text-center border-b pb-2">
                      <h4 className="text-sm font-extrabold uppercase text-indigo-900 tracking-wide">{profileForm.name || "YOUR NAME HERE"}</h4>
                      <p className="text-[10px] text-gray-400">{profileForm.email || "student@edusphere.com"}</p>
                    </div>
                    
                    <div className="space-y-2 text-[11px] text-gray-700">
                      {profileForm.linkedin && <p><strong>🔗 LinkedIn:</strong> <span className="text-blue-600 break-all">{profileForm.linkedin}</span></p>}
                      {profileForm.github && <p><strong>🐙 GitHub:</strong> <span className="text-gray-600 break-all">{profileForm.github}</span></p>}
                      {profileForm.leetcode && <p><strong>💻 LeetCode:</strong> <span className="text-amber-600 font-mono">{profileForm.leetcode}</span></p>}
                      
                      {profileForm.qualification && (
                        <div className="border-t pt-1.5 mt-1.5">
                          <strong className="text-indigo-800 text-[10px] block uppercase tracking-wider">Education:</strong>
                          <p className="text-gray-600 whitespace-pre-line leading-relaxed">{profileForm.qualification}</p>
                        </div>
                      )}
                      
                      {profileForm.projects && (
                        <div className="border-t pt-1.5">
                          <strong className="text-indigo-800 text-[10px] block uppercase tracking-wider">Projects:</strong>
                          <p className="text-gray-600 whitespace-pre-line leading-relaxed">{profileForm.projects}</p>
                        </div>
                      )}

                      {profileForm.techSkills && (
                        <div className="border-t pt-1.5">
                          <strong className="text-indigo-800 text-[10px] block uppercase tracking-wider">Technical Core:</strong>
                          <p className="text-gray-600 font-mono">{profileForm.techSkills}</p>
                        </div>
                      )}
                    </div>
                    
                    <button onClick={() => alert('PDF Generation Engine Started! Your Official Corporate Resume is Downloading...')} className="w-full bg-slate-800 text-white text-xs py-2 rounded-lg font-bold hover:bg-slate-900 transition flex items-center justify-center space-x-1">
                      <Download size={13} />
                      <span>{lang === 'hi' ? 'ऑफिशियल रेज़्यूमे PDF डाउनलोड करें' : 'Download Resume PDF'}</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

export default Dashboard;