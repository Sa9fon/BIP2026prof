import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Settings, Leaf, Coffee, Recycle, Wind, Trophy, User, LayoutDashboard, Tag, CreditCard, ChevronRight, LogOut, Bell, Languages, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const UserProfile: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };
  return (
    <div className="min-h-screen bg-dark-bg text-off-white flex flex-col font-body">
      {/* Header */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center justify-between p-8 pt-10 sticky top-0 z-10 bg-dark-bg/80 backdrop-blur-xl border-b border-white/5"
      >
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-full border-2 border-neon p-1 neon-glow">
            <img 
              src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop" 
              alt="Profile" 
              className="w-full h-full rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold tracking-tight">Alex <span className="text-neon">Silva</span></h1>
            <p className="text-off-white/40 text-sm font-light">ID: 123456</p>
          </div>
        </div>
        <motion.button 
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate('/settings/personal')}
          className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-off-white/40 hover:text-neon transition-colors"
        >
          <Settings className="w-6 h-6" />
        </motion.button>
      </motion.div>

      <div className="flex-1 px-8 pt-8 pb-40 space-y-10">
        {/* Impact Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="premium-card p-8"
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-display font-bold">Environmental Impact</h2>
            <Leaf className="w-6 h-6 text-neon fill-current neon-glow" />
          </div>
          <div className="grid grid-cols-3 gap-6">
            {[
              { icon: Coffee, value: '54', label: 'Cups Saved' },
              { icon: Recycle, value: '2.7kg', label: 'Plastic Out' },
              { icon: Wind, value: '15kg', label: 'CO2 Less' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-2xl bg-neon/10 flex items-center justify-center mb-3 neon-border">
                  <item.icon className="w-6 h-6 text-neon" />
                </div>
                <p className="text-lg font-display font-bold">{item.value}</p>
                <p className="text-[10px] text-off-white/30 uppercase font-bold tracking-[0.2em] mt-2">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Progress Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="premium-card p-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="bg-neon/10 p-3 rounded-2xl neon-border">
                <Trophy className="w-6 h-6 text-neon fill-current" />
              </div>
              <div>
                <span className="font-display font-bold text-base block">Eco Warrior</span>
                <span className="text-[10px] text-off-white/40 font-bold uppercase tracking-widest">Level 4</span>
              </div>
            </div>
          </div>
          <div className="w-full bg-white/5 h-3 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '72%' }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
              className="bg-neon h-full rounded-full shadow-[0_0_20px_rgba(57,255,20,0.6)]" 
            />
          </div>
          <div className="flex justify-between mt-4">
            <p className="text-[11px] text-off-white/30 font-bold uppercase tracking-[0.2em]">Next: Eco Champion</p>
            <p className="text-[11px] text-neon font-bold tracking-widest">280 / 400 XP</p>
          </div>
        </motion.div>

        {/* Settings List */}
        <div className="space-y-4">
          <h3 className="text-[11px] font-bold text-off-white/30 uppercase tracking-[0.3em] ml-2 mb-6">Account Settings</h3>
          
          {[
            { icon: User, label: 'Personal Information', path: 'personal' },
            { icon: Bell, label: 'Notification Settings', path: 'notifications' },
            { icon: CreditCard, label: 'Payment Methods', path: 'payment' },
            { icon: Languages, label: 'App Language', value: 'English', path: 'language' },
            { icon: HelpCircle, label: 'Help & Support', path: 'help' },
          ].map((item, i) => (
            <motion.button 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.05 }}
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
            transition={{ delay: 0.5 }}
            onClick={handleLogout}
            className="w-full flex items-center justify-between p-6 mt-8 bg-red-500/5 rounded-3xl border border-red-500/10 hover:bg-red-500/10 transition-colors group"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500">
                <LogOut className="w-6 h-6" />
              </div>
              <span className="font-bold text-base text-red-500">Log Out</span>
            </div>
          </motion.button>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-dark-bg/90 backdrop-blur-2xl border-t border-white/5 px-10 pb-10 pt-4 flex justify-between items-center z-50">
        <Link to="/" className="flex flex-col items-center gap-2 group">
          <LayoutDashboard className="w-7 h-7 text-off-white/30 group-hover:text-neon transition-colors" />
          <span className="text-[10px] font-bold text-off-white/30 uppercase tracking-[0.2em]">Dash</span>
        </Link>
        <Link to="/partner/promos" className="flex flex-col items-center gap-2 group">
          <Tag className="w-7 h-7 text-off-white/30 group-hover:text-neon transition-colors" />
          <span className="text-[10px] font-bold text-off-white/30 uppercase tracking-[0.2em]">Promos</span>
        </Link>
        <Link to="/partner/subscription" className="flex flex-col items-center gap-2 group">
          <CreditCard className="w-7 h-7 text-off-white/30 group-hover:text-neon transition-colors" />
          <span className="text-[10px] font-bold text-off-white/30 uppercase tracking-[0.2em]">Sub</span>
        </Link>
        <Link to="/profile" className="flex flex-col items-center gap-2">
          <User className="w-7 h-7 text-neon fill-current neon-glow" />
          <span className="text-[10px] font-bold text-neon uppercase tracking-[0.2em]">Profile</span>
        </Link>
      </div>
    </div>
  );
};
