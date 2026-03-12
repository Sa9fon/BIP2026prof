import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Bell, Verified, LayoutDashboard, Tag, CreditCard, User, Eye, CheckCircle2, PlusCircle, ChevronRight, X, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const PartnerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [showManageModal, setShowManageModal] = useState(false);

  return (
    <div className="min-h-screen bg-dark-bg text-off-white flex flex-col font-body selection:bg-neon/30">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-dark-bg/80 backdrop-blur-2xl border-b border-white/5 p-6">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="absolute -inset-1 bg-neon/20 rounded-2xl blur-md group-hover:bg-neon/30 transition-all duration-500" />
              <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=100&h=100&fit=crop" 
                  alt="Logo" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-neon font-bold">Business Partner</p>
              <h1 className="text-xl font-display font-bold leading-tight">ISCTE Cafeteria</h1>
            </div>
          </div>
          <button className="relative w-12 h-12 flex items-center justify-center rounded-2xl bg-dark-card border border-white/5 text-white/40 hover:text-neon hover:border-neon/30 transition-all duration-500">
            <Bell className="w-6 h-6" />
            <span className="absolute top-3 right-3 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon"></span>
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-3xl mx-auto w-full p-8 space-y-12 pb-32">
        {/* Subscription Status */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-dark-card border border-white/5 rounded-[2rem] p-8 flex items-center justify-between group hover:border-neon/20 transition-all duration-500"
        >
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-neon/10 flex items-center justify-center border border-neon/20">
              <Verified className="w-8 h-8 text-neon" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 mb-1">Subscription Plan</p>
              <p className="text-lg font-display font-bold text-neon">Premium Partner</p>
            </div>
          </div>
          <button 
            onClick={() => setShowManageModal(true)}
            className="px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-500 border border-white/5"
          >
            Manage
          </button>
        </motion.div>

        {/* Manage Subscription Modal */}
        <AnimatePresence>
          {showManageModal && (
            <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/90 backdrop-blur-md"
                onClick={() => setShowManageModal(false)}
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-md bg-dark-card border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl"
              >
                <div className="p-8 border-b border-white/5 flex items-center justify-between">
                  <h3 className="text-2xl font-display font-bold">Subscription</h3>
                  <button 
                    onClick={() => setShowManageModal(false)}
                    className="p-3 hover:bg-white/5 rounded-2xl transition-all"
                  >
                    <X className="w-6 h-6 text-white/40" />
                  </button>
                </div>
                
                <div className="p-8 space-y-6">
                  <div className="bg-neon/5 border border-neon/20 p-6 rounded-2xl flex items-center gap-4">
                    <Verified className="w-8 h-8 text-neon" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Current Plan</p>
                      <p className="text-lg font-display font-bold text-neon">Premium Partner (€10/mo)</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button 
                      onClick={() => navigate('/partner/subscription')}
                      className="w-full flex items-center justify-between p-6 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all group"
                    >
                      <div className="text-left">
                        <p className="font-display font-bold text-lg">Switch to Yearly</p>
                        <p className="text-[10px] text-neon font-bold uppercase tracking-[0.2em] mt-1">Save €20 / year</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-white/20 group-hover:text-white transition-colors" />
                    </button>

                    <button 
                      onClick={() => navigate('/partner/subscription')}
                      className="w-full flex items-center justify-between p-6 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all group"
                    >
                      <div className="text-left">
                        <p className="font-display font-bold text-lg">Billing History</p>
                        <p className="text-[10px] text-white/20 font-bold uppercase tracking-[0.2em] mt-1">View past invoices</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-white/20 group-hover:text-white transition-colors" />
                    </button>
                  </div>

                  <button 
                    className="w-full py-6 text-red-500/60 hover:text-red-500 hover:bg-red-500/5 rounded-2xl text-xs font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 border border-transparent hover:border-red-500/10"
                    onClick={() => {
                      if(confirm('Are you sure you want to cancel your Premium subscription? You will lose access to featured status and unlimited promos.')) {
                        setShowManageModal(false);
                      }
                    }}
                  >
                    <AlertCircle className="w-4 h-4" />
                    Cancel Subscription
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-dark-card border border-white/5 p-8 rounded-[2rem] hover:border-neon/20 transition-all duration-500">
            <p className="text-[10px] text-white/20 font-bold uppercase tracking-[0.4em] mb-4">Total Impact</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-display font-bold text-neon tracking-tighter">2,482</span>
              <span className="text-[10px] text-white/20 uppercase font-bold tracking-widest">Cups</span>
            </div>
          </div>
          <div className="bg-dark-card border border-white/5 p-8 rounded-[2rem] hover:border-neon/20 transition-all duration-500">
            <p className="text-[10px] text-white/20 font-bold uppercase tracking-[0.4em] mb-4">Monthly Reach</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-display font-bold text-neon tracking-tighter">12.4k</span>
              <span className="text-[10px] text-white/20 uppercase font-bold tracking-widest">Users</span>
            </div>
          </div>
        </div>

        {/* Active Promos */}
        <div className="space-y-8">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-xl font-display font-bold text-white tracking-tight">Active Campaigns</h2>
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-neon rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em]">2 Running</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Free Coffee with 5 Cups',
                image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop',
                views: '1,240',
                redeemed: '450'
              },
              {
                title: '10% Off Lunch Menu',
                image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&h=400&fit=crop',
                views: '892',
                redeemed: '128'
              }
            ].map((promo, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-dark-card rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl group cursor-pointer hover:border-neon/30 transition-all duration-500"
              >
                <div className="h-48 bg-dark-surface relative overflow-hidden">
                  <img 
                    src={promo.image} 
                    alt={promo.title} 
                    className="w-full h-full object-cover opacity-40 group-hover:scale-110 group-hover:opacity-60 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-transparent to-transparent" />
                  <div className="absolute top-6 right-6 bg-neon text-black text-[10px] font-bold px-4 py-2 rounded-full shadow-xl">
                    ACTIVE
                  </div>
                </div>
                <div className="p-8 space-y-8">
                  <h3 className="text-xl font-display font-bold text-white leading-tight">{promo.title}</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                      <div className="p-2 rounded-lg bg-white/5">
                        <Eye className="w-5 h-5 text-white/40" />
                      </div>
                      <div>
                        <p className="text-[10px] text-white/20 font-bold uppercase tracking-widest mb-1">Views</p>
                        <p className="text-lg font-display font-bold text-white">{promo.views}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 bg-neon/5 p-4 rounded-2xl border border-neon/10">
                      <div className="p-2 rounded-lg bg-neon/10">
                        <CheckCircle2 className="w-5 h-5 text-neon" />
                      </div>
                      <div>
                        <p className="text-[10px] text-neon/40 font-bold uppercase tracking-widest mb-1">Redeemed</p>
                        <p className="text-lg font-display font-bold text-neon">{promo.redeemed}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Add Button */}
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/partner/promo/new')}
          className="w-full py-8 bg-neon text-black font-display font-bold text-xl rounded-[2rem] flex items-center justify-center gap-4 shadow-[0_20px_40px_rgba(57,255,20,0.15)] hover:shadow-[0_25px_50px_rgba(57,255,20,0.25)] transition-all"
        >
          <PlusCircle className="w-8 h-8" />
          Create New Campaign
        </motion.button>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-dark-card/80 backdrop-blur-2xl border border-white/10 px-10 py-5 flex items-center gap-12 rounded-[2.5rem] shadow-2xl z-50">
        <Link to="/partner/dash" className="flex flex-col items-center gap-1 text-neon group">
          <LayoutDashboard className="w-7 h-7" />
          <span className="text-[8px] font-bold uppercase tracking-[0.3em]">Dash</span>
        </Link>
        <Link to="/partner/promos" className="flex flex-col items-center gap-1 text-white/20 hover:text-white transition-all duration-500 group">
          <Tag className="w-7 h-7 group-hover:text-white" />
          <span className="text-[8px] font-bold uppercase tracking-[0.3em]">Promos</span>
        </Link>
        <Link to="/partner/subscription" className="flex flex-col items-center gap-1 text-white/20 hover:text-white transition-all duration-500 group">
          <CreditCard className="w-7 h-7 group-hover:text-white" />
          <span className="text-[8px] font-bold uppercase tracking-[0.3em]">Sub</span>
        </Link>
        <Link to="/profile" className="flex flex-col items-center gap-1 text-white/20 hover:text-white transition-all duration-500 group">
          <User className="w-7 h-7 group-hover:text-white" />
          <span className="text-[8px] font-bold uppercase tracking-[0.3em]">Profile</span>
        </Link>
      </nav>
    </div>
  );
};
