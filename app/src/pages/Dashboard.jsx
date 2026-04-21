import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import { LogOut, Users, Home, LayoutDashboard, Settings, UserCircle, Bell, Search, Menu } from 'lucide-react';
import StudentList from '../features/students/StudentList';
import { motion } from 'framer-motion';

const SidebarLink = ({ to, icon: Icon, label, active }) => {
  return (
    <Link to={to}>
      <motion.div 
        whileHover={{ x: 5 }}
        whileTap={{ scale: 0.95 }}
        className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all duration-300 ${
          active 
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
            : 'text-slate-500 hover:bg-blue-50 hover:text-blue-600'
        }`}
      >
        <Icon size={22} />
        <span className="tracking-tight">{label}</span>
      </motion.div>
    </Link>
  );
};

const Sidebar = () => {
  const logout = useAuthStore(state => state.logout);
  const user = useAuthStore(state => state.user);
  const location = useLocation();

  return (
    <div className="w-80 bg-white h-screen border-r border-slate-100 flex flex-col justify-between hidden lg:flex p-6">
      <div className="space-y-10">
        <div className="px-4 py-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg transform rotate-6">
              <GraduationCapIcon className="text-white" />
            </div>
            <h1 className="text-2xl font-black tracking-tighter text-slate-800">EduManage</h1>
          </div>
        </div>

        <nav className="space-y-2">
          <SidebarLink to="/dashboard" icon={LayoutDashboard} label="Dashboard" active={location.pathname === '/dashboard'} />
          <SidebarLink to="/dashboard/students" icon={Users} label="Students List" active={location.pathname === '/dashboard/students'} />
          <SidebarLink to="/dashboard/settings" icon={Settings} label="Settings" active={location.pathname === '/dashboard/settings'} />
        </nav>
      </div>

      <div className="space-y-6">
        <div className="p-4 bg-slate-50 rounded-3xl border border-slate-100">
           <div className="flex items-center gap-3">
             <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 font-black text-blue-600">
               {user?.email?.[0].toUpperCase() || 'A'}
             </div>
             <div className="overflow-hidden">
               <p className="text-sm font-black text-slate-800 truncate">{user?.email || 'Admin User'}</p>
               <p className="text-[10px] uppercase tracking-widest font-bold text-blue-500">{user?.role || 'Administrator'}</p>
             </div>
           </div>
        </div>
        <button 
          onClick={logout}
          className="flex items-center justify-center gap-3 w-full px-6 py-4 text-red-600 bg-red-50 rounded-2xl hover:bg-red-600 hover:text-white transition-all duration-300 font-black shadow-sm"
        >
          <LogOut size={20} /> Logout Account
        </button>
      </div>
    </div>
  );
};

const GraduationCapIcon = ({ className }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);

const DashboardHome = () => {
    const user = useAuthStore(state => state.user);
    return (
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
        >
            <div className="relative p-10 bg-slate-900 rounded-[3rem] overflow-hidden text-white shadow-2xl">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -mr-40 -mt-40 animate-pulse"></div>
                <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-10">
                    <div className="space-y-4 text-center lg:text-left">
                        <h2 className="text-5xl font-black tracking-tighter">Welcome back, <span className="text-blue-400">{user?.email.split('@')[0]}!</span></h2>
                        <p className="text-slate-400 text-lg font-medium max-w-xl">Your student management portal is synchronized and ready for new entries. Check your recent directory below.</p>
                        <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                            <Link to="/dashboard/students" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold shadow-xl shadow-blue-600/30 transition-all active:scale-95">View Enrollment</Link>
                            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-bold backdrop-blur-md transition-all active:scale-95 border border-white/10">Quick Reports</button>
                        </div>
                    </div>
                    <div className="hidden lg:block relative p-4 bg-white/10 rounded-[2.5rem] backdrop-blur-lg border border-white/10">
                        <div className="w-48 h-48 bg-gradient-to-br from-blue-500 to-purple-600 rounded-[2rem] flex items-center justify-center animate-float">
                            <GraduationCapIcon className="w-24 h-24 text-white" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard label="Total Students" value="2,480" change="+12%" colorClass="text-blue-500" bgClass="bg-blue-50" />
                <StatCard label="New Requests" value="154" change="+24%" colorClass="text-purple-500" bgClass="bg-purple-50" />
                <StatCard label="Avg. Attendance" value="94.2%" change="+2%" colorClass="text-indigo-500" bgClass="bg-indigo-50" />
            </div>
        </motion.div>
    );
}

const StatCard = ({ label, value, change, colorClass, bgClass }) => (
    <div className="p-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
        <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mb-2">{label}</p>
        <div className="flex justify-between items-end">
            <h3 className="text-4xl font-black text-slate-800">{value}</h3>
            <span className={`${colorClass} font-bold text-sm ${bgClass} px-3 py-1 rounded-full`}>{change}</span>
        </div>
    </div>
);

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-[#f0f7ff] overflow-hidden font-['Outfit']">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-24 flex items-center justify-between px-10">
          <div className="flex items-center gap-4 lg:hidden">
             <Menu className="text-slate-800" size={24} />
             <h1 className="text-xl font-black tracking-tighter text-slate-800">EduManage</h1>
          </div>
          
          <div className="flex-1 hidden md:flex items-center justify-center px-10">
             <div className="max-w-xl w-full relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input type="text" placeholder="Quick search dashboard..." className="w-full pl-12 pr-4 py-3 bg-white/50 border border-slate-200 rounded-2xl focus:bg-white outline-none transition-all placeholder:text-slate-300 text-sm" />
             </div>
          </div>

          <div className="flex items-center gap-4">
             <button className="w-12 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-slate-500 shadow-sm hover:text-blue-600 transition-all relative">
                <Bell size={20} />
                <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
             </button>
             <button className="w-12 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-slate-500 shadow-sm hover:text-blue-600 transition-all">
                <UserCircle size={20} />
             </button>
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto p-10 pt-2">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/students" element={<StudentList />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
