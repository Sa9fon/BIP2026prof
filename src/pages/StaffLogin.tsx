import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, ChevronLeft, GraduationCap, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const StaffLogin: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-bg text-off-white flex flex-col font-body selection:bg-neon/30">
      {/* Header */}
      <div className="flex items-center p-6 md:p-8">
        <button 
          onClick={() => navigate(-1)} 
          className="p-3 bg-dark-card border border-white/5 rounded-2xl hover:border-neon/30 hover:bg-dark-surface transition-all duration-500 group"
        >
          <ChevronLeft className="w-6 h-6 text-white/40 group-hover:text-neon transition-colors" />
        </button>
        <h2 className="flex-1 text-center text-xs font-bold uppercase tracking-[0.4em] text-white/20">
          Staff Portal
        </h2>
        <div className="w-12" />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 pb-24">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 relative group"
        >
          <div className="absolute inset-0 bg-neon/10 blur-[80px] rounded-full group-hover:bg-neon/20 transition-all duration-700" />
          <div className="relative w-32 h-32 rounded-3xl bg-dark-surface border border-white/10 flex items-center justify-center shadow-2xl group-hover:border-neon/50 transition-all duration-500 rotate-3 group-hover:rotate-0">
            <div className="w-20 h-20 bg-neon rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(57,255,20,0.3)]">
              <Leaf className="w-12 h-12 text-black fill-current" />
            </div>
          </div>
        </motion.div>

        <div className="text-center mb-12 space-y-4">
          <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tighter">
            ISCTE <span className="text-neon">EcoCup</span>
          </h1>
          <p className="text-white/40 text-lg font-light tracking-wide">Internal access for verified staff members</p>
        </div>

        <div className="w-full max-w-sm space-y-8">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/staff/dash')}
            className="group w-full flex items-center justify-center gap-4 bg-white text-black rounded-2xl h-20 px-8 text-xl font-display font-bold transition-all shadow-[0_20px_40px_rgba(255,255,255,0.1)] hover:shadow-[0_25px_50px_rgba(255,255,255,0.2)]"
          >
            <GraduationCap className="w-7 h-7 group-hover:rotate-12 transition-transform" />
            <span>Login with Fénix</span>
          </motion.button>

          <div className="flex items-center gap-6">
            <div className="h-px flex-1 bg-white/5" />
            <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.5em]">Secure Authentication</span>
            <div className="h-px flex-1 bg-white/5" />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pb-12 px-8 flex flex-col items-center gap-8">
        <button className="text-white/30 text-sm font-medium hover:text-neon transition-all duration-500 flex items-center gap-3 group">
          <div className="p-2 rounded-lg bg-white/5 group-hover:bg-neon/10 transition-colors">
            <HelpCircle className="w-5 h-5" />
          </div>
          Need Help?
        </button>
        <button 
          onClick={() => navigate('/')}
          className="text-white/20 text-[10px] font-bold uppercase tracking-[0.3em] hover:text-white/60 transition-colors"
        >
          Return to Account Type
        </button>
      </div>
    </div>
  );
};
