import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Bell, QrCode, Zap, PlusCircle, Coffee, Leaf, ChevronRight, LayoutDashboard, History, User } from 'lucide-react';
import { motion } from 'motion/react';

export const StaffDashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-bg text-off-white flex flex-col font-body selection:bg-neon/30">
      {/* Header */}
      <header className="flex items-center justify-between p-8 bg-dark-bg/80 backdrop-blur-2xl sticky top-0 z-50 border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="relative group">
            <div className="absolute -inset-1 bg-neon/20 rounded-full blur-md group-hover:bg-neon/30 transition-all duration-500" />
            <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" 
                alt="Staff" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div>
            <p className="text-[10px] text-white/20 font-bold uppercase tracking-[0.4em]">Internal Staff</p>
            <h1 className="text-xl font-display font-bold text-white leading-tight">Maria <span className="text-neon">Silva</span></h1>
          </div>
        </div>
        <button className="w-12 h-12 flex items-center justify-center rounded-2xl bg-dark-card border border-white/5 text-white/40 hover:text-neon hover:border-neon/30 transition-all duration-500">
          <Bell className="w-6 h-6" />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto p-8 space-y-12 max-w-3xl mx-auto w-full pb-32">
        {/* Scan Section */}
        <section className="relative group">
          <div className="absolute -inset-1 bg-neon/10 rounded-[2rem] blur-2xl group-hover:bg-neon/20 transition-all duration-1000" />
          <div className="relative bg-dark-card border border-white/5 rounded-[2rem] overflow-hidden p-10 flex flex-col items-center text-center gap-8 transition-all duration-500 group-hover:border-neon/30">
            <div className="relative">
              <div className="absolute inset-0 bg-neon/20 blur-3xl rounded-full" />
              <div className="relative w-24 h-24 bg-dark-surface border border-neon/20 rounded-3xl flex items-center justify-center text-neon shadow-2xl">
                <QrCode className="w-14 h-14" />
              </div>
            </div>
            <div className="space-y-3">
              <h2 className="text-2xl font-display font-bold text-white tracking-tight">Student Verification</h2>
              <p className="text-white/40 text-base font-light max-w-xs mx-auto leading-relaxed">
                Award eco-points or redeem rewards instantly with a secure scan.
              </p>
            </div>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-6 bg-neon text-black font-display font-bold rounded-2xl transition-all flex items-center justify-center gap-3 shadow-[0_20px_40px_rgba(57,255,20,0.15)] hover:shadow-[0_25px_50px_rgba(57,255,20,0.25)]"
            >
              <PlusCircle className="w-7 h-7" />
              <span className="text-xl">Launch Scanner</span>
            </motion.button>
          </div>
        </section>

        {/* Stats Row */}
        <section className="grid grid-cols-2 gap-6">
          <div className="bg-dark-card border border-white/5 p-8 rounded-[2rem] hover:border-neon/20 transition-all duration-500">
            <div className="flex items-center gap-3 text-neon mb-6">
              <div className="p-2 rounded-lg bg-neon/10">
                <QrCode className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Daily Scans</span>
            </div>
            <div className="flex items-baseline gap-3">
              <p className="text-4xl font-display font-bold text-white tracking-tighter">42</p>
              <p className="text-neon text-xs font-bold bg-neon/10 px-2 py-1 rounded-full">+12%</p>
            </div>
          </div>
          
          <div className="bg-dark-card border border-white/5 p-8 rounded-[2rem] hover:border-neon/20 transition-all duration-500">
            <div className="flex items-center gap-3 text-white/40 mb-6">
              <div className="p-2 rounded-lg bg-white/5">
                <Zap className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Eco-Points</span>
            </div>
            <div className="flex items-baseline gap-3">
              <p className="text-4xl font-display font-bold text-white tracking-tighter">840</p>
              <p className="text-neon text-xs font-bold bg-neon/10 px-2 py-1 rounded-full">+5%</p>
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="space-y-8">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-xl font-display font-bold text-white tracking-tight">Recent Activity</h3>
            <button 
              onClick={() => navigate('/staff/history')}
              className="text-neon text-sm font-bold hover:text-neon/80 transition-colors uppercase tracking-widest"
            >
              View History
            </button>
          </div>
          
          <div className="space-y-4">
            {[
              { id: '1', type: 'scan', user: 'Alex', points: '+10 pts', time: '2 mins ago', loc: 'Cafeteria A', icon: PlusCircle, color: 'text-neon', bg: 'bg-neon/10', border: 'border-neon/10' },
              { id: '2', type: 'redeem', user: 'Joana', item: 'Espresso', time: '15 mins ago', loc: 'Terrace Bar', icon: Coffee, color: 'text-white/60', bg: 'bg-white/5', border: 'border-white/5' },
              { id: '3', type: 'scan', user: 'Ricardo', points: '+10 pts', time: '45 mins ago', loc: 'Cafeteria A', icon: PlusCircle, color: 'text-neon', bg: 'bg-neon/10', border: 'border-neon/10' },
              { id: '4', type: 'redeem', user: 'Sofia', item: 'Eco-Cup', time: '1 hour ago', loc: 'Main Lobby', icon: Leaf, color: 'text-white/60', bg: 'bg-white/5', border: 'border-white/5' },
            ].map((activity, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => navigate(`/staff/activity/${activity.id}`)}
                className="bg-dark-card border border-white/5 p-6 rounded-2xl flex items-center gap-6 hover:bg-dark-surface hover:border-white/10 transition-all duration-500 cursor-pointer group"
              >
                <div className={`w-14 h-14 rounded-2xl ${activity.bg} border ${activity.border} flex items-center justify-center ${activity.color} group-hover:scale-110 transition-transform duration-500`}>
                  <activity.icon className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <p className="text-base font-display font-bold text-white leading-tight">
                    {activity.type === 'scan' ? 'Scanned ' : 'Redeemed '}
                    <span className={activity.color}>{activity.points || activity.item}</span>
                  </p>
                  <p className="text-[10px] text-white/20 font-bold mt-2 uppercase tracking-[0.2em]">
                    {activity.time} • {activity.loc}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  <ChevronRight className="w-5 h-5 text-white/20 group-hover:text-neon" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-dark-card/80 backdrop-blur-2xl border border-white/10 px-10 py-5 flex items-center gap-16 rounded-[2.5rem] shadow-2xl z-50">
        <Link to="/staff/dash" className="flex flex-col items-center gap-1 text-neon group">
          <LayoutDashboard className="w-7 h-7" />
          <span className="text-[8px] font-bold uppercase tracking-[0.3em]">Dash</span>
        </Link>
        <Link to="/staff/history" className="flex flex-col items-center gap-1 text-white/20 hover:text-white transition-all duration-500 group">
          <History className="w-7 h-7 group-hover:text-white" />
          <span className="text-[8px] font-bold uppercase tracking-[0.3em]">History</span>
        </Link>
        <Link to="/staff/profile" className="flex flex-col items-center gap-1 text-white/20 hover:text-white transition-all duration-500 group">
          <User className="w-7 h-7 group-hover:text-white" />
          <span className="text-[8px] font-bold uppercase tracking-[0.3em]">Profile</span>
        </Link>
      </nav>
    </div>
  );
};
