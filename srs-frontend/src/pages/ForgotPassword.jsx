import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, AlertCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api/axios';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('');
    setError('');
    setIsLoading(true);

    try {
      await api.post('/auth/forgot-password', { email });
      setStatus('If the email exists, a reset link has been sent.');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-warm p-4 sm:p-8">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[2rem] shadow-premium overflow-hidden border border-gray-100 min-h-[600px]">
        
        {/* Left Side - Brand Section */}
        <div className="hidden lg:flex flex-col justify-center p-12 bg-primary-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-600 rounded-full blur-3xl opacity-40"></div>
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-accent-500 rounded-full blur-3xl opacity-20"></div>
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-md"
          >
            <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/20">
              <GraduationCap size={40} className="text-accent-400" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">
              Password <span className="text-accent-400">Recovery</span>
            </h1>
            <p className="text-lg text-primary-100 mb-12 leading-relaxed">
              Don't worry, we've got you covered. Enter your email to regain access to your SRS account.
            </p>
          </motion.div>
        </div>

        {/* Right Side - Form Section */}
        <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center relative">
          <Link to="/login" className="absolute top-8 left-8 sm:left-12 flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-primary-600 transition-colors">
            <ArrowLeft size={16} /> Back to Login
          </Link>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-md w-full mx-auto mt-12 lg:mt-0"
          >
            <div className="mb-10 text-center lg:text-left">
              <div className="lg:hidden w-16 h-16 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <GraduationCap size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Reset Password</h2>
              <p className="text-gray-500 font-medium">We'll send a password reset link to your email address.</p>
            </div>
            
            <AnimatePresence>
              {status && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-6 overflow-hidden">
                  <div className="p-4 bg-green-50 text-green-700 rounded-xl flex items-center gap-3 border border-green-200">
                    <AlertCircle size={20} className="text-green-500 flex-shrink-0" />
                    <span className="font-medium text-sm">{status}</span>
                  </div>
                </motion.div>
              )}

              {error && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-6 overflow-hidden">
                  <div className="p-4 bg-red-50 text-red-700 rounded-xl flex items-center gap-3 border border-red-200">
                    <AlertCircle size={20} className="text-red-500 flex-shrink-0" />
                    <span className="font-medium text-sm">{error}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-gray-700">Email Address</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-primary-500 transition-colors">
                    <Mail size={18} />
                  </div>
                  <input 
                    type="email" 
                    className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 focus:bg-white transition-all font-medium" 
                    placeholder="Enter your email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                  />
                </div>
              </div>
              
              <motion.button 
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit" 
                className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-lg shadow-primary-500/30 flex items-center justify-center gap-2 transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-4" 
                disabled={isLoading}
              >
                {isLoading ? 'Sending...' : (
                  <>
                    Send Reset Link
                    <ArrowRight size={18} />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}