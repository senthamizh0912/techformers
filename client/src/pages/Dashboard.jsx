import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { CheckCircle2, XCircle, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const profRes = await axios.get('http://localhost:5000/api/user', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProfile(profRes.data);

        // Fetch recommendations
        const recsRes = await axios.post('http://localhost:5000/api/schemes/recommend', profRes.data);
        setSchemes(recsRes.data);
      } catch (err) {
        console.error("Dashboard data load error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const dummyChartData = [
    { name: 'Eligible', count: schemes.length },
    { name: 'Total Schemes', count: 4 }, // Just mock total
  ];

  if (loading) return <div className="text-center mt-20">Loading Dashboard...</div>;

  if (!profile) {
    return (
      <div className="text-center mt-20 max-w-lg mx-auto glass-card">
        <h2 className="text-2xl font-bold mb-4">Complete your Profile</h2>
        <p className="text-gray-600 mb-6">We need some basic information to recommend the best schemes for you.</p>
        <Link to="/profile" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold">Go to Profile</Link>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Sidebar/Profile Summary */}
      <div className="lg:col-span-1 space-y-6">
        <div className="glass-card">
          <h3 className="font-bold text-gray-900 mb-4 border-b pb-2">Your Profile</h3>
          <div className="space-y-3 text-sm">
            <p><span className="text-gray-500 inline-block w-24">Income:</span> <span className="font-medium text-gray-900">₹{profile.income?.toLocaleString()}</span></p>
            <p><span className="text-gray-500 inline-block w-24">Location:</span> <span className="font-medium text-gray-900">{profile.location}</span></p>
            <p><span className="text-gray-500 inline-block w-24">Business:</span> <span className="font-medium text-gray-900">{profile.business_type}</span></p>
          </div>
          <Link to="/profile" className="text-blue-600 text-sm font-medium mt-4 inline-block hover:underline">Edit Profile</Link>
        </div>

        <div className="glass-card text-center">
          <h3 className="font-bold text-gray-900 mb-4 border-b pb-2 text-left">Eligibility Overview</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dummyChartData}>
                <XAxis dataKey="name" fontSize={12} />
                <YAxis allowDecimals={false} fontSize={12} />
                <Tooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} />
                <Bar dataKey="count" fill="#4f46e5" radius={[4,4,0,0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:col-span-2">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Recommended for You</h2>
        
        {schemes.length === 0 ? (
          <div className="glass-card text-center text-gray-500 py-12">
            No schemes found matching your precise profile yet. Try updating your business type!
          </div>
        ) : (
          <div className="grid gap-6">
            {schemes.map((scheme, i) => (
              <motion.div 
                key={scheme.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card flex flex-col md:flex-row gap-6 p-6"
              >
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-blue-900">{scheme.name}</h3>
                    <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      <CheckCircle2 size={14} /> Eligible
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{scheme.description}</p>
                  
                  <div className="bg-gray-50 rounded-lg p-3 border border-gray-100 flex items-start gap-2">
                    <FileText size={16} className="text-indigo-500 mt-0.5 shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-gray-500 block mb-1">DOCUMENTS REQUIRED</span>
                      <p className="text-sm text-gray-800">{scheme.documents_required}</p>
                    </div>
                  </div>
                </div>
                <div className="md:w-32 flex md:flex-col justify-end">
                  <button className="bg-blue-600 text-white w-full py-2 font-medium rounded-lg hover:bg-blue-700 transition">
                    Apply Info
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
