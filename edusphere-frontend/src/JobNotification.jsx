import React, { useState, useEffect } from 'react';
import { Briefcase, MapPin, DollarSign, Award, CheckCircle } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

function JobNotification({ darkMode, lang }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [appliedJobs, setAppliedJobs] = useState(new Set());

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/jobs/live-alerts`)
      .then(res => res.json())
      .then(data => {
        setJobs(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error loading jobs:", err);
        setLoading(false);
      });
  }, []);

  const handleApplyJob = (jobId) => {
    setAppliedJobs(prev => {
      const updated = new Set(prev);
      updated.add(jobId);
      return updated;
    });
    alert(lang === 'hi' ? 'आवेदन सफलतापूर्वक सबमिट हो गया है!' : 'Application submitted successfully!');
  };

  if (loading) {
    return <div className="p-6 text-sm">{lang === 'hi' ? 'नौकरियां लोड हो रही हैं...' : 'Loading job notifications...'}</div>;
  }

  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-bold text-indigo-600 flex items-center space-x-2">
          <Briefcase size={26} />
          <span>{lang === 'hi' ? 'केन्द्रीय रोजगार एवं अवसर पोर्टल' : 'Central Job Opportunity Portal'}</span>
        </h2>
        <p className="text-xs text-gray-400 mt-1">सरकारी (Government) और कॉर्पोरेट (Private) क्षेत्र की नवीनतम भर्तियों की लाइव सूची।</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl text-gray-800">
        {jobs.map((job) => (
          <div key={job.id} className={`p-5 rounded-2xl border-2 shadow-md hover:shadow-lg transition flex flex-col justify-between ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-indigo-50'}`}>
            <div>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-md font-bold text-indigo-650">{job.title}</h3>
                  <p className="text-xs font-semibold text-gray-400 mt-0.5">{job.company}</p>
                </div>
                <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase ${job.type === 'Government' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-750'}`}>
                  📂 {job.type}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs my-3">
                <p className="flex items-center text-emerald-600 font-bold">
                  <DollarSign size={14} className="mr-0.5" /> <span>{job.salary}</span>
                </p>
                <p className="flex items-center text-gray-400">
                  <MapPin size={14} className="mr-0.5 text-indigo-600" /> <span>{job.location}</span>
                </p>
              </div>

              <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                <strong>📋 {lang === 'hi' ? 'कार्य विवरण:' : 'Job Description:'}</strong> {job.description}
              </p>

              {job.requirements && job.requirements.length > 0 && (
                <div className="mb-4">
                  <strong className="text-[10px] text-indigo-800 uppercase block mb-1 tracking-wider">{lang === 'hi' ? 'आवश्यक योग्यताएं:' : 'Requirements:'}</strong>
                  <div className="flex flex-wrap gap-1.5">
                    {job.requirements.map((req, i) => (
                      <span key={i} className="bg-indigo-50 text-indigo-805 text-[10px] px-2 py-0.5 rounded font-semibold">
                        {req}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button 
              onClick={() => handleApplyJob(job.id)} 
              disabled={appliedJobs.has(job.id)}
              className={`w-full text-xs py-2 rounded-xl font-bold transition flex items-center justify-center space-x-1 ${
                appliedJobs.has(job.id) 
                  ? 'bg-green-105 text-green-700 border border-green-200 cursor-default' 
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md'
              }`}
            >
              {appliedJobs.has(job.id) ? (
                <>
                  <CheckCircle size={14} />
                  <span>{lang === 'hi' ? 'आवेदन पूर्ण' : 'Applied'}</span>
                </>
              ) : (
                <span>{lang === 'hi' ? 'अभी आवेदन करें' : 'Apply Now'}</span>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default JobNotification;
