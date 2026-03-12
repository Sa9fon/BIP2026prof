import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Store, User, Mail, Phone, AppWindow, Home, Settings, Building2 } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const PartnerRegister: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-bg text-off-white flex flex-col font-body">
      {/* Header */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center p-6 pb-4 justify-between sticky top-0 z-10 border-b border-white/5 bg-dark-bg/80 backdrop-blur-xl"
      >
        <button 
          onClick={() => navigate(-1)}
          className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-neon" />
        </button>
        <h2 className="text-lg font-display font-bold tracking-tight flex-1 text-center pr-12">Business Registration</h2>
      </motion.div>

      <div className="flex-1 max-w-lg mx-auto w-full">
        {/* Hero */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="px-8 pt-12 pb-6"
        >
          <div className="w-20 h-20 bg-neon/10 rounded-2xl flex items-center justify-center mb-8 neon-border">
            <Store className="w-12 h-12 text-neon" />
          </div>
          <h1 className="text-4xl font-display font-bold tracking-tight mb-4 leading-tight">Register Your <span className="text-neon">Business</span></h1>
          <p className="text-off-white/60 text-lg leading-relaxed font-light">
            Join the ISCTE EcoCup network and manage your sustainability impact. Help us reduce plastic waste on campus.
          </p>
        </motion.div>

        {/* Form */}
        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col gap-8 px-8 py-8 pb-32"
        >
          {[
            { label: 'Business Name', icon: Building2, placeholder: 'ISCTE Cafeteria' },
            { label: 'Contact Name', icon: User, placeholder: 'John Doe' },
            { label: 'Email Address', icon: Mail, placeholder: 'manager@iscte-iul.pt', type: 'email' },
            { label: 'Phone Number', icon: Phone, placeholder: '+351 912 345 678', type: 'tel' },
          ].map((field, i) => (
            <div key={i} className="space-y-3">
              <label className="text-[11px] font-bold text-off-white/40 uppercase tracking-[0.3em] ml-1">{field.label}</label>
              <div className="relative group">
                <field.icon className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-off-white/20 group-focus-within:text-neon transition-colors" />
                <input 
                  type={field.type || 'text'}
                  placeholder={field.placeholder}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl h-16 pl-14 pr-6 focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/20 transition-all placeholder:text-white/10 text-lg"
                />
              </div>
            </div>
          ))}

          <div className="mt-6 space-y-6">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              className="premium-button w-full h-18 text-xl"
            >
              <span>Register</span>
              <AppWindow className="w-6 h-6" />
            </motion.button>
            
            <button 
              onClick={() => navigate('/partner/login')}
              className="w-full h-14 flex items-center justify-center text-neon font-bold hover:text-neon/80 transition-colors text-lg"
            >
              Back to Login
            </button>
          </div>
        </motion.form>

        {/* Brand Image */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="px-8 py-8 pb-40"
        >
          <div className="w-full h-56 rounded-3xl overflow-hidden relative border border-white/5 premium-card p-0">
            <img 
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=400&fit=crop" 
              alt="Sustainability" 
              className="w-full h-full object-cover opacity-40 grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/20 to-transparent flex items-end p-8">
              <span className="text-off-white text-sm font-bold tracking-widest uppercase opacity-60">ISCTE EcoCup • Promoting Sustainability</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-dark-bg/90 backdrop-blur-2xl border-t border-white/5 px-8 pb-10 pt-4 flex justify-between items-center z-50">
        <Link to="/" className="flex flex-1 flex-col items-center justify-center gap-1 text-off-white/30 hover:text-neon transition-colors">
          <Home className="w-7 h-7" />
        </Link>
        <Link to="/partner/dash" className="flex flex-1 flex-col items-center justify-center gap-1 text-neon">
          <Building2 className="w-7 h-7 fill-current" />
        </Link>
        <button className="flex flex-1 flex-col items-center justify-center gap-1 text-off-white/30 hover:text-neon transition-colors">
          <Settings className="w-7 h-7" />
        </button>
      </div>
    </div>
  );
};
