import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { BarChart3, TrendingUp } from 'lucide-react';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444'];

function AnalyticsDashboard({ darkMode, lang }) {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/analytics/dashboard-stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error("Error loading analytics:", err));
  }, []);

  if (!stats) return <div className="p-6 text-sm">एनालिटिक्स डेटा लोड हो रहा है...</div>;

  return (
    <div className="space-y-8">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-bold flex items-center space-x-2 text-indigo-600">
          <BarChart3 size={26} />
          <span>{lang === 'hi' ? 'राष्ट्रीय शिक्षा एवं रोजगार सांख्यिकी लाइव ग्राफ' : 'National Education & Employment Live Stats'}</span>
        </h2>
        <p className="text-xs text-gray-400 mt-1">Real-time data visualization across Country, State, District, and User Metrics.</p>
      </div>

      {/* --- LEVEL 1: COUNTRY ANALYTICS (FIRST TWO GRAPHS) --- */}
      <div className="space-y-2">
        <h3 className="text-md font-bold text-gray-500 uppercase tracking-wider flex items-center space-x-1">
          <TrendingUp size={16} /> <span>1. {lang === 'hi' ? 'देश स्तर का डेटा (National Level)' : 'Country Level Metrics'}</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Graph 1: Country Students (Local vs Foreign) */}
          <div className={`p-4 rounded-xl shadow-sm border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
            <h4 className="text-xs font-bold text-center mb-4 text-gray-400">Total Country Students (Local vs Foreigner)</h4>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={stats.countryData.students} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" label>
                  {stats.countryData.students.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Graph 2: Country Govt Employees (Male vs Female) */}
          <div className={`p-4 rounded-xl shadow-sm border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
            <h4 className="text-xs font-bold text-center mb-4 text-gray-400">Total Country Govt Employees (Female vs Male)</h4>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={stats.countryData.governmentEmployees}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={11} />
                <YAxis stroke="#9ca3af" fontSize={11} />
                <Tooltip />
                <Bar dataKey="value" fill="#4f46e5" radius={[4, 4, 0, 0]}>
                  {stats.countryData.governmentEmployees.map((entry, index) => <Cell key={`cell-${index}`} fill={index === 0 ? '#3b82f6' : '#ec4899'} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* --- LEVEL 2: STATE ANALYTICS (SECOND TWO GRAPHS - SAME STRUCTURE) --- */}
      <div className="space-y-2">
        <h3 className="text-md font-bold text-gray-500 uppercase tracking-wider flex items-center space-x-1">
          <TrendingUp size={16} /> <span>2. {lang === 'hi' ? 'राज्य स्तर का डेटा (State Level)' : 'State Level Metrics'}</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Graph 3: State Students */}
          <div className={`p-4 rounded-xl shadow-sm border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
            <h4 className="text-xs font-bold text-center mb-4 text-gray-400">Total State Students (Local vs Foreign/Migrated)</h4>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={stats.stateData.students} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" label>
                  {stats.stateData.students.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Graph 4: State Govt Employees */}
          <div className={`p-4 rounded-xl shadow-sm border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
            <h4 className="text-xs font-bold text-center mb-4 text-gray-400">Total State Govt Employees (Female vs Male)</h4>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={stats.stateData.governmentEmployees}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={11} />
                <YAxis stroke="#9ca3af" fontSize={11} />
                <Tooltip />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {stats.stateData.governmentEmployees.map((entry, index) => <Cell key={`cell-${index}`} fill={index === 0 ? '#1d4ed8' : '#db2777'} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* --- LEVEL 3: DISTRICT ANALYTICS (THIRD TWO GRAPHS - SAME STRUCTURE) --- */}
      <div className="space-y-2">
        <h3 className="text-md font-bold text-gray-500 uppercase tracking-wider flex items-center space-x-1">
          <TrendingUp size={16} /> <span>3. {lang === 'hi' ? 'जिला स्तर का डेटा (District Level)' : 'District Level Metrics'}</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Graph 5: District Students */}
          <div className={`p-4 rounded-xl shadow-sm border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
            <h4 className="text-xs font-bold text-center mb-4 text-gray-400">Total District Students (Local vs Outside)</h4>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={stats.districtData.students} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" label>
                  {stats.districtData.students.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Graph 6: District Govt Employees */}
          <div className={`p-4 rounded-xl shadow-sm border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
            <h4 className="text-xs font-bold text-center mb-4 text-gray-400">Total District Govt Employees (Female vs Male)</h4>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={stats.districtData.governmentEmployees}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={11} />
                <YAxis stroke="#9ca3af" fontSize={11} />
                <Tooltip />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {stats.districtData.governmentEmployees.map((entry, index) => <Cell key={`cell-${index}`} fill={index === 0 ? '#2563eb' : '#f43f5e'} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* --- LEVEL 4: PROFILE COMPLETION (LAST TWO GRAPHS BASED ON COMPLETION) --- */}
      <div className="space-y-2">
        <h3 className="text-md font-bold text-gray-500 uppercase tracking-wider flex items-center space-x-1">
          <TrendingUp size={16} /> <span>4. {lang === 'hi' ? 'छात्र प्रोफ़ाइल पूर्णता (Profile Completion Status)' : 'Profile Completion Analytics'}</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Graph 7: Profile Completion Bar */}
          <div className={`p-4 rounded-xl shadow-sm border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
            <h4 className="text-xs font-bold text-center mb-4 text-gray-400">User Count by Profile Completion %</h4>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={stats.profileCompletion}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" stroke="#9ca3af" fontSize={11} />
                <YAxis stroke="#9ca3af" fontSize={11} />
                <Tooltip />
                <Bar dataKey="count" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Graph 8: Profile Completion Density (Pie) */}
          <div className={`p-4 rounded-xl shadow-sm border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
            <h4 className="text-xs font-bold text-center mb-4 text-gray-400">Profile Completion Density Share</h4>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={stats.profileCompletion} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="count" label>
                  {stats.profileCompletion.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsDashboard;