import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Settings, Leaf, Zap, Trophy, User, LayoutDashboard, History, ChevronRight, LogOut, Bell, Languages, HelpCircle, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const StaffProfile: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-dark-bg text-off-white flex flex-col font-body">
      {/* Header */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="p-8 pb-4 flex items-center justify-between sticky top-0 z-10 bg-dark-bg/80 backdrop-blur-xl border-b border-white/5"
      >
        <h1 className="text-3xl font-display font-bold tracking-tight">Staff <span className="text-neon">Profile</span></h1>
        <motion.button 
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate('/settings/personal')}
          className="w-12 h-12 flex items-center justify-center bg-white/5 rounded-full text-off-white/40 hover:text-neon transition-colors"
        >
          <Settings className="w-6 h-6" />
        </motion.button>
      </motion.header>

      <main className="flex-1 px-8 pt-6 pb-40">
        {/* Profile Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="premium-card p-8 mb-10 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-neon/5 blur-[100px] rounded-full -mr-24 -mt-24 group-hover:bg-neon/10 transition-colors duration-700" />
          <div className="flex items-center gap-6 relative z-10">
            <div className="w-24 h-24 rounded-3xl bg-white/5 flex items-center justify-center border border-white/10 neon-border">
              <User className="w-12 h-12 text-neon" />
            </div>
            <div>
              <h2 className="text-xl font-display font-bold">Dr. Maria Silva</h2>
              <p className="text-off-white/40 text-sm font-light mt-1">Campus Staff • ID: 10293</p>
              <div className="flex items-center gap-2 mt-3 bg-neon/10 w-fit px-3 py-1 rounded-full border border-neon/20">
                <ShieldCheck className="w-4 h-4 text-neon" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neon">Verified Staff</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-6 mb-12">
          {[
            { icon: Zap, value: '1,240', label: 'Scans', color: 'text-neon' },
            { icon: Trophy, value: 'Top 5', label: 'Rank', color: 'text-yellow-500' },
            { icon: Leaf, value: '45kg', label: 'Impact', color: 'text-emerald-500' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.1 }}
              className="premium-card p-6 text-center group hover:border-neon/30 transition-all"
            >
              <stat.icon className={cn("w-6 h-6 mx-auto mb-3", stat.color)} />
              <p className="text-lg font-display font-bold">{stat.value}</p>
              <p className="text-[10px] text-off-white/30 font-bold uppercase tracking-[0.2em] mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Menu Options */}
        <div className="space-y-4">
          <h3 className="text-[11px] font-bold text-off-white/30 uppercase tracking-[0.3em] ml-2 mb-4">Account Settings</h3>
          
          {[
            { icon: User, label: 'Personal Information', path: 'personal', color: 'text-neon' },
            { icon: Bell, label: 'Notifications', path: 'notifications', color: 'text-neon' },
            { icon: Languages, label: 'Language', path: 'language', color: 'text-neon', value: 'English' },
            { icon: HelpCircle, label: 'Help & Support', path: 'help', color: 'text-off-white/40' },
          ].map((item, i) => (
            <motion.button 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.05 }}
              onClick={() => navigate(`/settings/${item.path}`)}
              className="w-full flex items-center justify-between p-6 bg-white/2 hover:bg-white/5 rounded-3xl border border-white/5 hover:border-neon/20 transition-all group"
            >
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-off-white/20 group-hover:text-neon transition-colors">
                  <item.icon className="w-6 h-6" />
                </div>
                <span className="font-bold text-base">{item.label}</span>
              </div>
              <div className="flex items-center gap-3">
                {item.value && <span className="text-sm text-off-white/30 font-bold">{item.value}</span>}
                <ChevronRight className="w-5 h-5 text-off-white/10 group-hover:text-neon transition-colors" />
              </div>
            </motion.button>
          ))}

          <motion.button 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            onClick={handleLogout}
            className="w-full flex items-center justify-between p-6 bg-red-500/5 hover:bg-red-500/10 rounded-3xl border border-red-500/10 transition-all group mt-10"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500">
                <LogOut className="w-6 h-6" />
              </div>
              <span className="font-bold text-base text-red-500">Log Out</span>
            </div>
          </motion.button>
        </div>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-dark-bg/90 backdrop-blur-2xl border-t border-white/5 px-10 pb-10 pt-4 flex items-center justify-around z-50">
        <Link to="/staff/dash" className="flex flex-col items-center gap-2 text-off-white/30 hover:text-neon transition-colors">
          <LayoutDashboard className="w-7 h-7" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Dash</span>
        </Link>
        <Link to="/staff/history" className="flex flex-col items-center gap-2 text-off-white/30 hover:text-neon transition-colors">
          <History className="w-7 h-7" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">History</span>
        </Link>
        <Link to="/staff/profile" className="flex flex-col items-center gap-2 text-neon">
          <User className="w-7 h-7 fill-current" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Profile</span>
        </Link>
      </nav>
    </div>
  );
};
