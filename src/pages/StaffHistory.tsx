import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, History, Calendar, Coffee, Zap, ChevronRight, LayoutDashboard, User } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const StaffHistory: React.FC = () => {
  const navigate = useNavigate();

  const historyItems = [
    { id: 1, user: 'Alex', action: 'Awarded 10 pts', time: '2 mins ago', type: 'coffee' },
    { id: 2, user: 'Joana', action: 'Redeemed Espresso', time: '15 mins ago', type: 'coffee' },
    { id: 3, user: 'Ricardo', action: 'Awarded 10 pts', time: '45 mins ago', type: 'coffee' },
    { id: 4, user: 'Sofia', action: 'Redeemed Eco-Cup', time: '1 hour ago', type: 'water' },
    { id: 5, user: 'Student #1102', action: 'Awarded 5 pts', time: '3 hours ago', type: 'water' },
    { id: 6, user: 'Student #4421', action: 'Awarded 10 pts', time: 'Yesterday', type: 'coffee' },
    { id: 7, user: 'Staff #8821', action: 'Redeemed Coffee', time: 'Yesterday', type: 'coffee' },
    { id: 8, user: 'Student #2210', action: 'Awarded 10 pts', time: 'Yesterday', type: 'coffee' },
  ];

  return (
    <div className="min-h-screen bg-dark-bg text-off-white flex flex-col font-body">
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center p-8 bg-dark-bg/80 backdrop-blur-xl sticky top-0 z-50 border-b border-white/5"
      >
        <button onClick={() => navigate(-1)} className="w-12 h-12 flex items-center justify-center hover:bg-white/5 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-neon" />
        </button>
        <h1 className="flex-1 text-center text-xl font-display font-bold tracking-tight mr-12">Activity <span className="text-neon">History</span></h1>
      </motion.header>

      <main className="flex-1 p-8 pb-40">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-between mb-10"
        >
          <div className="flex items-center gap-3 text-off-white/40">
            <Calendar className="w-5 h-5 text-neon" />
            <span className="text-xs font-bold uppercase tracking-[0.2em]">Today, March 11</span>
          </div>
          <button className="text-[11px] font-bold text-neon uppercase tracking-[0.2em] hover:text-neon/80 transition-colors">Export CSV</button>
        </motion.div>

        <div className="space-y-6">
          {historyItems.map((item, i) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => navigate(`/staff/activity/${item.id}`)}
              className="premium-card p-6 flex items-center gap-6 group cursor-pointer"
            >
              <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center neon-border",
                item.type === 'coffee' ? 'bg-orange-500/10 text-orange-500 border-orange-500/20' : 'bg-neon/10 text-neon'
              )}>
                {item.type === 'coffee' ? <Coffee className="w-7 h-7" /> : <Zap className="w-7 h-7" />}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-display font-bold text-lg">{item.user}</h3>
                  <span className="text-[10px] text-off-white/30 font-bold uppercase tracking-widest">{item.time}</span>
                </div>
                <p className="text-off-white/50 text-sm font-light mt-1">{item.action}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-off-white/10 group-hover:text-neon transition-colors" />
            </motion.div>
          ))}
        </div>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-dark-bg/90 backdrop-blur-2xl border-t border-white/5 px-10 pb-10 pt-4 flex items-center justify-around z-50">
        <Link to="/staff/dash" className="flex flex-col items-center gap-2 text-off-white/30 hover:text-neon transition-colors">
          <LayoutDashboard className="w-7 h-7" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Dash</span>
        </Link>
        <Link to="/staff/history" className="flex flex-col items-center gap-2 text-neon">
          <History className="w-7 h-7 fill-current" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">History</span>
        </Link>
        <Link to="/staff/profile" className="flex flex-col items-center gap-2 text-off-white/30 hover:text-neon transition-colors">
          <User className="w-7 h-7" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Profile</span>
        </Link>
      </nav>
    </div>
  );
};
