import React, { useState } from 'react';
import { LogIn, UserPlus, GraduationCap, Sun, Moon, Globe } from 'lucide-react';
import Dashboard from './Dashboard';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('hi'); // hi = Hindi, en = English
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'student' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(language === 'hi' ? 'EduSphere सर्वर से कनेक्ट हो रहा है...' : 'Connecting to EduSphere Server...');

    const endpoint = isLogin ? 'login' : 'register';
    
    try {
const response = await fetch(`${API_BASE_URL}/api/auth/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        if (isLogin) {
          setMessage(language === 'hi' ? `✅ स्वागत है, ${data.user.name}!` : `✅ Welcome, ${data.user.name}!`);
          setUserName(data.user.name);
          setIsLoggedIn(true);
          localStorage.setItem('studentToken', data.user.id);
          localStorage.setItem('studentName', data.user.name);
          localStorage.setItem('studentEmail', data.user.email);
          localStorage.setItem('studentRole', data.user.role || 'student');
        } else {
          setMessage('✅ ' + data.message);
          setIsLogin(true);
        }
      } else {
        setMessage('❌ ' + (data.message || 'Error'));
      }
    } catch (err) {
      setMessage(language === 'hi' ? '❌ सर्वर से कनेक्शन नहीं हो पाया।' : '❌ Connection failed.');
    }
  };

  if (isLoggedIn) {
    return <Dashboard studentName={userName} currentTheme={darkMode} currentLang={language} onLogout={() => setIsLoggedIn(false)} />;
  }

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 transition-all ${darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-600 to-indigo-900'}`}>
      
      {/* Theme & Language Floating Controls */}
      {/* Theme & Language Controls */}
<div className="fixed top-4 right-4 flex space-x-2 z-50 bg-white shadow-lg p-2 rounded-xl border border-gray-200">
  <button onClick={() => setDarkMode(!darkMode)} className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition">
    {darkMode ? <Sun size={20} className="text-yellow-500" /> : <Moon size={20} className="text-indigo-600" />}
  </button>
  <button onClick={() => setLanguage(language === 'hi' ? 'en' : 'hi')} className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition flex items-center space-x-1 text-xs font-bold">
    <Globe size={20} className="text-blue-600" />
    <span>{language === 'hi' ? 'EN' : 'HI'}</span>
  </button>
</div>


      <div className="bg-white text-gray-800 rounded-2xl shadow-2xl flex flex-col md:flex-row max-w-4xl w-full overflow-hidden mt-12">
        <div className="bg-indigo-600 md:w-1/2 p-8 flex flex-col justify-center items-center text-white text-center">
          <GraduationCap size={64} className="mb-4 animate-bounce" />
          <h1 className="text-3xl font-bold tracking-wider mb-2">EduSphere</h1>
          <p className="text-indigo-100 text-sm max-w-xs">
            {language === 'hi' ? 'आपका ऑल-इन-वन स्टूडेंट हब।' : 'Your All-in-One Student Hub.'}
          </p>
        </div>

        <div className="md:w-1/2 p-8 flex flex-col justify-center">
          <div className="flex justify-center space-x-4 mb-6">
            <button onClick={() => setIsLogin(true)} className={`pb-2 px-4 font-semibold text-lg ${isLogin ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-400'}`}>
              {language === 'hi' ? 'लॉगिन' : 'Login'}
            </button>
            <button onClick={() => setIsLogin(false)} className={`pb-2 px-4 font-semibold text-lg ${!isLogin ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-400'}`}>
              {language === 'hi' ? 'रजिस्ट्रेशन' : 'Register'}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">{language === 'hi' ? 'पूरा नाम' : 'Full Name'}</label>
                  <input type="text" name="name" onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg" placeholder="Rahul Kumar" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">{language === 'hi' ? 'भूमिका (Role)' : 'Role'}</label>
                  <select name="role" onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg bg-white font-semibold text-gray-700" value={formData.role}>
                    <option value="student">{language === 'hi' ? 'छात्र (Student)' : 'Student'}</option>
                    <option value="admin">{language === 'hi' ? 'एडमिन (Admin)' : 'Admin'}</option>
                    <option value="verifier">{language === 'hi' ? 'दस्तावेज़ वेरीफायर (Verifier)' : 'Document Verifier'}</option>
                  </select>
                </div>
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">{language === 'hi' ? 'ईमेल एड्रेस' : 'Email Address'}</label>
              <input type="email" name="email" onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg" placeholder="student@edusphere.com" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">{language === 'hi' ? 'पासवर्ड' : 'Password'}</label>
              <input type="password" name="password" onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg" placeholder="••••••••" />
            </div>
            <button type="submit" className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 transition">
              {isLogin ? (language === 'hi' ? 'प्रवेश करें' : 'Login') : (language === 'hi' ? 'खाता बनाएँ' : 'Register')}
            </button>
          </form>
          {message && <div className="mt-4 p-2 text-center text-xs bg-indigo-50 text-indigo-700 rounded-md">{message}</div>}
        </div>
      </div>
    </div>
  );
}

export default App;
