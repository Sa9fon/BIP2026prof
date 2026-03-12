import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Mail, Lock, Eye, Store, ChevronLeft } from 'lucide-react';
import { motion } from 'motion/react';

export const PartnerLogin: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-bg text-off-white flex flex-col font-body selection:bg-neon/30">
      <header className="flex items-center p-6 md:p-8 justify-between w-full max-w-2xl mx-auto">
        <button 
          onClick={() => navigate(-1)} 
          className="p-3 bg-dark-card border border-white/5 rounded-2xl hover:border-neon/30 hover:bg-dark-surface transition-all duration-500 group"
        >
          <ChevronLeft className="w-6 h-6 text-white/40 group-hover:text-neon transition-colors" />
        </button>
        <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-white/20 flex-1 text-center pr-12">
          Partner Portal
        </h2>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-8 py-12 w-full max-w-md mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full mb-12"
        >
          <div className="w-full bg-dark-card border border-white/5 flex flex-col justify-end overflow-hidden rounded-3xl min-h-[200px] shadow-2xl relative group">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] group-hover:opacity-20 transition-opacity duration-700" />
            <div className="absolute top-6 left-6 w-12 h-12 bg-neon/10 rounded-xl flex items-center justify-center border border-neon/20">
              <Store className="w-6 h-6 text-neon" />
            </div>
            <div className="p-8 bg-gradient-to-t from-black/80 to-transparent relative z-10">
              <h3 className="text-2xl font-display font-bold mb-1">Business Access</h3>
              <p className="text-white/40 text-sm font-light">Manage your eco-friendly cup inventory</p>
            </div>
          </div>
        </motion.div>

        <div className="w-full space-y-10">
          <div className="space-y-6">
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-white/20 uppercase tracking-[0.3em] ml-1">Business Email</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 group-focus-within:text-neon transition-colors" />
                <input 
                  type="email"
                  placeholder="name@business.com"
                  className="w-full bg-dark-surface border border-white/5 rounded-2xl h-16 pl-14 pr-6 focus:outline-none focus:border-neon/50 focus:bg-dark-card transition-all placeholder:text-white/10 text-lg"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-bold text-white/20 uppercase tracking-[0.3em] ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 group-focus-within:text-neon transition-colors" />
                <input 
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-dark-surface border border-white/5 rounded-2xl h-16 pl-14 pr-14 focus:outline-none focus:border-neon/50 focus:bg-dark-card transition-all placeholder:text-white/10 text-lg"
                />
                <button className="absolute right-5 top-1/2 -translate-y-1/2 text-white/20 hover:text-neon transition-colors">
                  <Eye className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button className="text-neon text-sm font-bold hover:text-neon/80 transition-colors tracking-wide">
              Forgot Password?
            </button>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/partner/dash')}
            className="w-full bg-neon text-black font-display font-bold text-xl h-20 rounded-2xl shadow-[0_20px_40px_rgba(57,255,20,0.15)] hover:shadow-[0_25px_50px_rgba(57,255,20,0.25)] transition-all"
          >
            Sign In
          </motion.button>
        </div>
      </main>

      <footer className="p-8 w-full max-w-md mx-auto">
        <div className="flex flex-col items-center gap-8">
          <div className="flex items-center w-full gap-6">
            <div className="h-px flex-1 bg-white/5" />
            <span className="text-white/10 text-[10px] font-bold uppercase tracking-[0.2em]">or</span>
            <div className="h-px flex-1 bg-white/5" />
          </div>

          <button 
            onClick={() => navigate('/partner/register')}
            className="w-full flex items-center justify-center gap-4 border border-white/10 hover:border-neon/50 bg-white/5 hover:bg-neon/5 text-white font-bold h-20 rounded-2xl transition-all duration-500 group"
          >
            <Store className="w-6 h-6 text-white/40 group-hover:text-neon transition-colors" />
            <span className="group-hover:text-neon transition-colors">Register Business</span>
          </button>

          <p className="text-white/20 text-[10px] font-medium text-center px-12 leading-relaxed uppercase tracking-widest">
            Secure Partnership Portal
          </p>
        </div>
      </footer>
    </div>
  );
};
