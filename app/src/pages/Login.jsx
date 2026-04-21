import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';
import api from '../api/axios';
import { Mail, Lock, User as UserIcon, ArrowRight, ShieldCheck, GraduationCap } from 'lucide-react';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (isLogin) {
        const { data } = await api.post('/auth/login', { email, password });
        const role = email.toLowerCase().includes("admin") ? 'Admin' : 'User';
        login({ email, role: role }, data.token);
        toast.success('Welcome back to EduManage!', { icon: '👋' });
        navigate('/dashboard');
      } else {
        const { data } = await api.post('/auth/register', { username, email, password });
        const role = email.toLowerCase().includes("admin") ? 'Admin' : 'User';
        login({ email, username, role: role }, data.token);
        toast.success('Registration successful!', { icon: '🚀' });
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Auth Error:', error);
      toast.error(error.response?.data?.message || error.response?.data?.title || 'Authentication Failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0f172a] overflow-hidden font-['Outfit']">
      {/* Visual Side */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col items-center justify-center p-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/30 via-purple-600/20 to-transparent"></div>
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] animate-pulse delay-1000"></div>
        
        <motion.div 
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 1, scale: 1 }}
           className="relative z-10 text-center"
        >
           <div className="w-32 h-32 bg-white/10 rounded-[3rem] backdrop-blur-xl border border-white/10 flex items-center justify-center mx-auto mb-10 shadow-2xl animate-float">
              <GraduationCap size={64} className="text-blue-400" />
           </div>
           <h1 className="text-6xl font-black text-white tracking-tighter mb-6 leading-tight">
             Manage your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">future</span> records today.
           </h1>
           <p className="text-slate-400 text-xl font-medium max-w-lg mx-auto">
             The most advanced student management system designed for modern institutions and high-performing administrators.
           </p>

           <div className="mt-20 flex gap-10 justify-center opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
             <div className="h-8 w-32 bg-white/10 rounded-full"></div>
             <div className="h-8 w-24 bg-white/10 rounded-full"></div>
             <div className="h-8 w-28 bg-white/10 rounded-full"></div>
           </div>
        </motion.div>
      </div>

      {/* Form Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative">
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-4xl font-black text-white tracking-tight mb-3">
              {isLogin ? 'Sign In' : 'Create Account'}
            </h2>
            <p className="text-slate-400 font-medium">
              {isLogin ? 'Enter your credentials to access the secure dashboard.' : 'Join thousands of institutions managing data seamlessly.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <AnimatePresence mode="popLayout text-white">
              {!isLogin && (
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-2"
                >
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Username</label>
                  <div className="relative group">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors" size={20} />
                    <input 
                      type="text" 
                      required={!isLogin}
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-slate-800/40 border-2 border-slate-700 rounded-2xl focus:bg-slate-800/60 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-bold text-white placeholder:text-slate-600"
                      placeholder="AdminUser"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-800/40 border-2 border-slate-700 rounded-2xl focus:bg-slate-800/60 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-bold text-white placeholder:text-slate-600"
                  placeholder="admin@edumanage.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Secure Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-800/40 border-2 border-slate-700 rounded-2xl focus:bg-slate-800/60 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-bold text-white placeholder:text-slate-600"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="pt-2">
              <button 
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl font-black text-lg shadow-xl shadow-blue-900/40 hover:shadow-2xl hover:shadow-blue-500/40 flex items-center justify-center gap-3 transform hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-70"
              >
                {isLoading ? (
                   <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    {isLogin ? 'Sign Into Dashboard' : 'Complete Registration'}
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-10 border-t border-slate-800 pt-8 text-center sm:flex sm:items-center sm:justify-between px-2">
            <p className="text-slate-500 font-medium">
              {isLogin ? "No account yet?" : "Already have access?"}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 text-blue-500 font-black hover:text-blue-400 transition-colors"
              >
                {isLogin ? 'Create Account' : 'Login Back'}
              </button>
            </p>
            <div className="mt-4 sm:mt-0 flex items-center justify-center gap-2 text-slate-600">
               <ShieldCheck size={16} />
               <span className="text-[10px] uppercase font-bold tracking-widest">Secured by Enterprise SSL</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}