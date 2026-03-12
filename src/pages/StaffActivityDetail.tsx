import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, User, MapPin, Clock, Zap, Coffee, Leaf, ShieldCheck, Calendar, Info } from 'lucide-react';
import { motion } from 'motion/react';

export const StaffActivityDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  // Mock data for the activity detail
  const activity = {
    id: id,
    type: id === '2' || id === '4' ? 'redeem' : 'scan',
    user: {
      name: id === '1' ? 'Alex' : id === '2' ? 'Joana' : id === '3' ? 'Ricardo' : 'Sofia',
      id: 'ISCTE-2026-' + (Math.floor(Math.random() * 9000) + 1000),
      avatar: `https://i.pravatar.cc/150?u=${id}`
    },
    action: id === '2' || id === '4' ? 'Reward Redemption' : 'Eco-Point Award',
    value: id === '2' ? 'Espresso' : id === '4' ? 'Eco-Cup' : '+10 Points',
    time: 'March 11, 2026 • 14:24',
    location: id === '1' || id === '3' ? 'Cafeteria A' : id === '2' ? 'Terrace Bar' : 'Main Lobby',
    status: 'Verified',
    transactionId: 'TXN-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
    device: 'ISCTE-SCAN-04'
  };

  const isScan = activity.type === 'scan';

  return (
    <div className="min-h-screen bg-dark-bg text-off-white flex flex-col font-body">
      {/* Header */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center p-8 bg-dark-bg/80 backdrop-blur-xl sticky top-0 z-50 border-b border-white/5"
      >
        <button onClick={() => navigate(-1)} className="w-12 h-12 flex items-center justify-center hover:bg-white/5 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-neon" />
        </button>
        <h1 className="flex-1 text-center text-xl font-display font-bold tracking-tight mr-12">Activity <span className="text-neon">Details</span></h1>
      </motion.header>

      <main className="flex-1 p-8 space-y-10 max-w-2xl mx-auto w-full pb-32">
        {/* Status Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="premium-card p-10 flex flex-col items-center text-center gap-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6">
            <div className="flex items-center gap-2 bg-neon/10 text-neon px-4 py-1.5 rounded-full border border-neon/20">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{activity.status}</span>
            </div>
          </div>

          <div className={`w-24 h-24 rounded-3xl flex items-center justify-center neon-border ${isScan ? 'bg-neon/10 text-neon' : 'bg-orange-500/10 text-orange-500 border-orange-500/20'} mb-2`}>
            {isScan ? <Zap className="w-12 h-12" /> : <Coffee className="w-12 h-12" />}
          </div>
          
          <div>
            <h2 className="text-4xl font-display font-bold text-off-white mb-2">{activity.value}</h2>
            <p className="text-off-white/30 font-bold uppercase tracking-[0.3em] text-xs">{activity.action}</p>
          </div>
        </motion.div>

        {/* Details List */}
        <div className="space-y-6">
          <h3 className="text-[10px] font-bold text-off-white/20 uppercase tracking-[0.3em] ml-2">Transaction Information</h3>
          
          <div className="premium-card p-0 overflow-hidden divide-y divide-white/5">
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-off-white/20">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] text-off-white/30 font-bold uppercase tracking-[0.2em] mb-1">Student / Staff</p>
                  <p className="font-display font-bold text-off-white text-lg">{activity.user.name}</p>
                </div>
              </div>
              <p className="text-xs font-mono text-off-white/20 tracking-widest">{activity.user.id}</p>
            </div>

            <div className="p-6 flex items-center gap-6">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-off-white/20">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] text-off-white/30 font-bold uppercase tracking-[0.2em] mb-1">Location</p>
                <p className="font-display font-bold text-off-white text-lg">{activity.location}</p>
              </div>
            </div>

            <div className="p-6 flex items-center gap-6">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-off-white/20">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] text-off-white/30 font-bold uppercase tracking-[0.2em] mb-1">Date & Time</p>
                <p className="font-display font-bold text-off-white text-lg">{activity.time}</p>
              </div>
            </div>

            <div className="p-6 flex items-center gap-6">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-off-white/20">
                <Info className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] text-off-white/30 font-bold uppercase tracking-[0.2em] mb-1">Transaction ID</p>
                <p className="font-mono text-xs text-off-white/40 tracking-widest">{activity.transactionId}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Security Info */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-neon/5 border border-neon/10 p-8 rounded-[2rem] flex items-start gap-6"
        >
          <div className="w-12 h-12 rounded-2xl bg-neon/10 flex items-center justify-center text-neon shrink-0">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h4 className="font-display font-bold text-neon text-base mb-2">Security Verified</h4>
            <p className="text-sm text-off-white/40 leading-relaxed font-light">
              This transaction was processed by device <span className="text-off-white/80 font-mono">{activity.device}</span> and verified against the ISCTE-IUL central database.
            </p>
          </div>
        </motion.div>

        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate(-1)}
          className="w-full py-5 bg-white/5 hover:bg-white/10 text-off-white font-bold rounded-2xl transition-all border border-white/5 uppercase tracking-[0.2em] text-sm"
        >
          Back to Dashboard
        </motion.button>
      </main>
    </div>
  );
};
