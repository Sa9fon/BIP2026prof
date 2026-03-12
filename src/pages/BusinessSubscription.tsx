import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Leaf, CheckCircle2, XCircle, LayoutDashboard, Tag, CreditCard, User } from 'lucide-react';
import { motion } from 'motion/react';

export const BusinessSubscription: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-bg text-off-white flex flex-col font-body">
      {/* Header */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center p-8 sticky top-0 z-50 bg-dark-bg/80 backdrop-blur-xl border-b border-white/5"
      >
        <button 
          onClick={() => navigate(-1)}
          className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-neon" />
        </button>
        <h2 className="text-xl font-display font-bold tracking-tight flex-1 text-center pr-12">Business <span className="text-neon">Subscription</span></h2>
      </motion.header>

      <main className="flex-1 overflow-y-auto px-8 pb-40">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 mb-14 text-center"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-neon/10 text-neon text-[10px] font-bold uppercase tracking-[0.3em] mb-4 border border-neon/20">
            EcoCup Partner Program
          </span>
          <h1 className="text-5xl font-display font-bold tracking-tight leading-tight">Level Up Your <span className="text-neon">Impact</span></h1>
          <p className="text-off-white/40 mt-4 text-xl font-light">Reach more students at ISCTE</p>
        </motion.div>

        {/* Pricing Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="relative overflow-hidden rounded-[2.5rem] bg-white/2 p-10 border border-neon/30 shadow-2xl shadow-neon/5"
        >
          <div className="absolute top-0 right-0 p-6">
            <span className="bg-neon text-dark-bg text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-[0.2em]">Most Popular</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <p className="text-off-white/30 text-xs font-bold uppercase tracking-[0.4em]">Premium Partner</p>
            <div className="mt-8 flex items-baseline gap-2">
              <span className="text-7xl font-display font-bold text-neon">€10</span>
              <span className="text-off-white/20 font-bold text-lg">/ month</span>
            </div>
            <p className="mt-8 text-off-white/60 text-lg leading-relaxed font-light max-w-xs">
              Unleash full potential with featured status and unlimited promotional tools.
            </p>
          </div>
        </motion.div>

        {/* Comparison Table */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-16 space-y-6"
        >
          <h3 className="text-xl font-display font-bold px-2">Plan Comparison</h3>
          <div className="rounded-3xl bg-white/2 border border-white/5 overflow-hidden">
            <div className="grid grid-cols-3 bg-white/5 p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-off-white/30">
              <div className="col-span-1">Feature</div>
              <div className="text-center">Standard</div>
              <div className="text-center text-neon">Premium</div>
            </div>
            <div className="divide-y divide-white/5">
              {[
                { label: 'Active Promos', std: '1 Active', pre: 'Unlimited' },
                { label: 'Analytics', std: 'Basic', pre: 'Deep Insights' },
                { label: 'Map Status', std: 'Normal', pre: 'Featured' },
                { label: 'Priority Support', std: false, pre: true },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-3 p-6 items-center">
                  <div className="text-sm font-bold text-off-white/80">{row.label}</div>
                  <div className="text-center text-sm text-off-white/30 font-medium">
                    {typeof row.std === 'string' ? row.std : <XCircle className="w-5 h-5 mx-auto text-white/5" />}
                  </div>
                  <div className="text-center text-sm font-bold text-neon">
                    {typeof row.pre === 'string' ? row.pre : <CheckCircle2 className="w-5 h-5 mx-auto text-neon" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16 space-y-6"
        >
          <div className="premium-card p-8">
            <h3 className="text-xs font-bold text-off-white/30 uppercase tracking-[0.3em] mb-8">Manage Your Plan</h3>
            <div className="space-y-4">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-neon text-dark-bg font-bold text-base py-5 rounded-2xl transition-all shadow-lg shadow-neon/10"
              >
                Switch to Yearly (€100/yr)
                <span className="block text-[10px] opacity-60 font-bold tracking-widest mt-1">SAVE €20 PER YEAR</span>
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-white/5 hover:bg-white/10 text-off-white font-bold text-base py-5 rounded-2xl border border-white/5 transition-all"
              >
                Switch to Monthly (€10/mo)
              </motion.button>
              <div className="pt-6 mt-6 border-t border-white/5">
                <button className="w-full text-red-500/60 hover:text-red-500 text-xs font-bold py-2 transition-colors flex items-center justify-center gap-3 uppercase tracking-widest">
                  <XCircle className="w-4 h-4" />
                  Cancel Subscription
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Payment Methods */}
        <div className="mt-16 flex flex-col items-center gap-8 mb-10">
          <p className="text-off-white/20 text-[10px] font-bold uppercase tracking-[0.4em]">Secure Payment via</p>
          <div className="flex items-center gap-12 opacity-20 grayscale brightness-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10" />
              <span className="font-display font-bold text-2xl">Pay</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10" />
              <span className="font-display font-bold text-2xl">Pay</span>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-dark-bg/90 backdrop-blur-2xl border-t border-white/5 px-10 pb-10 pt-4 flex justify-around items-center z-50">
        <Link to="/partner/dash" className="flex flex-col items-center gap-2 group text-off-white/30 hover:text-neon transition-colors">
          <LayoutDashboard className="w-7 h-7" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Dash</span>
        </Link>
        <Link to="/partner/promos" className="flex flex-col items-center gap-2 group text-off-white/30 hover:text-neon transition-colors">
          <Tag className="w-7 h-7" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Promos</span>
        </Link>
        <Link to="/partner/subscription" className="flex flex-col items-center gap-2 text-neon">
          <CreditCard className="w-7 h-7 fill-current" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Sub</span>
        </Link>
        <Link to="/profile" className="flex flex-col items-center gap-2 group text-off-white/30 hover:text-neon transition-colors">
          <User className="w-7 h-7" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Profile</span>
        </Link>
      </nav>
    </div>
  );
};
