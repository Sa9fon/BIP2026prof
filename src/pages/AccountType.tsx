import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, BadgeCheck, Store, FileText, Shield, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

export const AccountType: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-bg text-off-white flex flex-col items-center justify-between p-8 md:p-12 font-body selection:bg-neon/30">
      <div className="h-8" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center gap-12"
      >
        <div className="relative group">
          <div className="absolute inset-0 bg-neon/20 blur-[100px] rounded-full group-hover:bg-neon/30 transition-all duration-700" />
          <div className="relative w-40 h-40 rounded-full bg-dark-surface border border-white/10 flex items-center justify-center shadow-2xl group-hover:border-neon/50 transition-all duration-500">
            <Leaf className="w-20 h-20 text-neon drop-shadow-[0_0_15px_rgba(57,255,20,0.5)]" />
          </div>
        </div>

        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-display font-bold tracking-tighter leading-none">
            ISCTE <span className="text-neon">EcoCup</span>
          </h1>
          <p className="text-white/40 text-lg md:text-xl font-light tracking-wide max-w-md mx-auto uppercase">
            Sustainable Campus Ecosystem
          </p>
        </div>
      </motion.div>

      <div className="w-full max-w-md flex flex-col gap-6 py-12">
        <motion.button 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          onClick={() => navigate('/staff/login')}
          className="group relative flex w-full items-center justify-between bg-neon p-6 rounded-2xl transition-all duration-500 hover:scale-[1.02] active:scale-95 shadow-[0_20px_40px_rgba(57,255,20,0.15)] hover:shadow-[0_25px_50px_rgba(57,255,20,0.25)]"
        >
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-black/10 backdrop-blur-sm">
              <BadgeCheck className="w-8 h-8 text-black" />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-black text-xl font-display font-bold leading-none">ISCTE Staff</span>
              <span className="text-black/50 text-xs font-bold uppercase tracking-widest mt-2">Internal Pathway</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center group-hover:translate-x-1 transition-transform">
            <ChevronRight className="w-6 h-6 text-black" />
          </div>
        </motion.button>

        <motion.button 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          onClick={() => navigate('/partner/login')}
          className="group relative flex w-full items-center justify-between bg-dark-card border border-white/5 p-6 rounded-2xl transition-all duration-500 hover:border-neon/50 hover:bg-dark-surface active:scale-95"
        >
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-neon/5 border border-neon/10 group-hover:bg-neon/10 transition-colors">
              <Store className="w-8 h-8 text-neon" />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-white text-xl font-display font-bold leading-none">Local Partner</span>
              <span className="text-white/30 text-xs font-bold uppercase tracking-widest mt-2">Business Pathway</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:translate-x-1 transition-transform">
            <ChevronRight className="w-6 h-6 text-white/40 group-hover:text-neon" />
          </div>
        </motion.button>
      </div>

      <div className="w-full flex flex-col items-center gap-12">
        <div className="flex items-center gap-16">
          <button 
            onClick={() => navigate('/legal/terms')}
            className="flex flex-col items-center gap-3 group"
          >
            <div className="p-4 rounded-2xl bg-dark-card border border-white/5 group-hover:border-neon/30 group-hover:bg-dark-surface transition-all duration-500">
              <FileText className="w-6 h-6 text-white/40 group-hover:text-neon transition-colors" />
            </div>
            <span className="text-white/30 text-[10px] font-bold uppercase tracking-[0.3em] group-hover:text-white/60 transition-colors">Terms</span>
          </button>
          
          <div className="h-10 w-px bg-white/5" />
          
          <button 
            onClick={() => navigate('/legal/privacy')}
            className="flex flex-col items-center gap-3 group"
          >
            <div className="p-4 rounded-2xl bg-dark-card border border-white/5 group-hover:border-neon/30 group-hover:bg-dark-surface transition-all duration-500">
              <Shield className="w-6 h-6 text-white/40 group-hover:text-neon transition-colors" />
            </div>
            <span className="text-white/30 text-[10px] font-bold uppercase tracking-[0.3em] group-hover:text-white/60 transition-colors">Privacy</span>
          </button>
        </div>
        
        <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.5em] pb-4">
          © 2026 ISCTE SUSTAINABLE CAMPUS
        </p>
      </div>
    </div>
  );
};
