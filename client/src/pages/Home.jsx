import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, ShieldCheck, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center mt-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100/50 backdrop-blur-sm text-blue-700 font-medium mb-6">
          <Sparkles size={16} />
          <span>AI-Powered Recommendations for India</span>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
          Unlock the financial <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            opportunities you deserve
          </span>
        </h1>
        
        <p className="text-xl text-gray-600 mb-10">
          Discover personalized government schemes, subsidies, and loans tailored to your profile. Fast, simple, and driven by smart AI.
        </p>

        <div className="flex gap-4 justify-center">
          <Link to="/register">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-blue-600/30 flex items-center gap-2"
            >
              Get Started <ArrowRight size={20} />
            </motion.button>
          </Link>
          <Link to="/login">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-gray-800 px-8 py-4 rounded-xl font-bold shadow-sm border border-gray-200 hover:bg-gray-50"
            >
              Log In
            </motion.button>
          </Link>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 mt-24">
        <FeatureCard 
          icon={<TrendingUp size={32} className="text-indigo-600" />}
          title="Smart Matching"
          desc="Our AI matches your profile with hundreds of government schemes automatically."
          delay={0.2}
        />
        <FeatureCard 
          icon={<ShieldCheck size={32} className="text-indigo-600" />}
          title="Safe & Secure"
          desc="Your data is encrypted and only used to find the best financial instruments."
          delay={0.4}
        />
        <FeatureCard 
          icon={<Sparkles size={32} className="text-indigo-600" />}
          title="AI Assistant"
          desc="Have a question? Our multilingual AI assistant is available 24/7 to help you."
          delay={0.6}
        />
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, desc, delay }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="glass-card text-left"
    >
      <div className="bg-indigo-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{desc}</p>
    </motion.div>
  );
}
