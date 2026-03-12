import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Tag, PlusCircle, Eye, CheckCircle2, LayoutDashboard, CreditCard, User, Trash2, Search, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const PartnerPromos: React.FC = () => {
  const navigate = useNavigate();

  const [promos, setPromos] = useState([
    {
      id: 1,
      title: 'Free Coffee with 5 Cups',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop',
      views: '1,240',
      redeemed: '450',
      status: 'Active',
      expiry: 'Ends in 12 days'
    },
    {
      id: 2,
      title: '10% Off Lunch Menu',
      image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&h=400&fit=crop',
      views: '892',
      redeemed: '128',
      status: 'Active',
      expiry: 'Ends in 5 days'
    },
    {
      id: 3,
      title: 'Eco-Warrior Pastry Deal',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=400&fit=crop',
      views: '456',
      redeemed: '82',
      status: 'Paused',
      expiry: 'Paused'
    }
  ]);
  const [deleteTarget, setDeleteTarget] = useState<number | null>(null);

  const handleDelete = (id: number) => {
    setPromos(prev => prev.filter(p => p.id !== id));
    setDeleteTarget(null);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-off-white flex flex-col font-body">
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="p-8 bg-dark-bg/80 backdrop-blur-xl sticky top-0 z-50 border-b border-white/5 flex items-center justify-between"
      >
        <div className="flex items-center gap-6">
          <button onClick={() => navigate(-1)} className="w-12 h-12 flex items-center justify-center hover:bg-white/5 rounded-full transition-colors">
            <ArrowLeft className="w-6 h-6 text-neon" />
          </button>
          <h1 className="text-3xl font-display font-bold tracking-tight">Promotions</h1>
        </div>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate('/partner/promo/new')}
          className="w-12 h-12 bg-neon/10 text-neon rounded-2xl border border-neon/20 flex items-center justify-center neon-glow"
        >
          <PlusCircle className="w-7 h-7" />
        </motion.button>
      </motion.header>

      <main className="flex-1 p-8 pb-40">
        {/* Search & Filter */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex gap-4 mb-10"
        >
          <div className="flex-1 relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-off-white/20 group-focus-within:text-neon transition-colors" />
            <input 
              type="text" 
              placeholder="Search promos..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl h-14 pl-14 pr-6 text-base focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/20 transition-all placeholder:text-white/10"
            />
          </div>
          <button className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-off-white/40 hover:text-neon hover:border-neon/30 transition-all">
            <Filter className="w-6 h-6" />
          </button>
        </motion.div>

        {/* Promo List */}
        <div className="space-y-10">
          {promos.map((promo, i) => (
            <motion.div 
              key={promo.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="premium-card overflow-hidden group p-0"
            >
              <div className="h-56 bg-white/5 relative overflow-hidden">
                <img 
                  src={promo.image} 
                  alt={promo.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-60 grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6">
                  <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur-xl border ${
                    promo.status === 'Active' ? 'bg-neon/20 text-neon border-neon/30' : 'bg-white/10 text-off-white/40 border-white/10'
                  }`}>
                    {promo.status}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-6 left-8 right-8">
                  <h3 className="text-2xl font-display font-bold text-off-white leading-tight">{promo.title}</h3>
                  <p className="text-[11px] text-neon font-bold uppercase tracking-[0.2em] mt-2">{promo.expiry}</p>
                </div>
              </div>
              
              <div className="p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center gap-4 bg-white/2 p-4 rounded-2xl border border-white/5">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-off-white/20">
                      <Eye className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] text-off-white/30 font-bold uppercase tracking-widest leading-none mb-1.5">Views</p>
                      <p className="text-xl font-display font-bold">{promo.views}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white/2 p-4 rounded-2xl border border-white/5">
                    <div className="w-10 h-10 rounded-xl bg-neon/10 flex items-center justify-center text-neon">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] text-off-white/30 font-bold uppercase tracking-widest leading-none mb-1.5">Redeemed</p>
                      <p className="text-xl font-display font-bold">{promo.redeemed}</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 flex gap-4">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 py-4 bg-white/5 hover:bg-white/10 text-off-white text-sm font-bold rounded-2xl transition-all border border-white/5"
                  >
                    Edit Promo
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setDeleteTarget(promo.id)}
                    className="w-14 h-14 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-2xl flex items-center justify-center transition-all border border-red-500/20"
                  >
                    <Trash2 className="w-6 h-6" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Delete Confirmation Modal */}
        <AnimatePresence>
          {deleteTarget !== null && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/90 backdrop-blur-md"
                onClick={() => setDeleteTarget(null)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-sm bg-dark-card border border-white/10 rounded-[2rem] p-8 space-y-6 shadow-2xl"
              >
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center border border-red-500/20">
                    <Trash2 className="w-8 h-8 text-red-500" />
                  </div>
                  <h3 className="text-xl font-display font-bold">Delete Promo?</h3>
                  <p className="text-sm text-white/40">This action cannot be undone. The promo and all its data will be permanently removed.</p>
                </div>
                <div className="flex gap-4">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setDeleteTarget(null)}
                    className="flex-1 py-4 bg-white/5 hover:bg-white/10 rounded-2xl text-sm font-bold border border-white/5 transition-all"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleDelete(deleteTarget)}
                    className="flex-1 py-4 bg-red-500 hover:bg-red-600 text-white rounded-2xl text-sm font-bold transition-all"
                  >
                    Delete
                  </motion.button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-dark-bg/90 backdrop-blur-2xl border-t border-white/5 px-10 pb-10 pt-4 flex justify-around items-center z-50">
        <Link to="/partner/dash" className="flex flex-col items-center gap-2 group text-off-white/30 hover:text-neon transition-colors">
          <LayoutDashboard className="w-7 h-7" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Dash</span>
        </Link>
        <Link to="/partner/promos" className="flex flex-col items-center gap-2 group text-neon">
          <Tag className="w-7 h-7 fill-current" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Promos</span>
        </Link>
        <Link to="/partner/subscription" className="flex flex-col items-center gap-2 group text-off-white/30 hover:text-neon transition-colors">
          <CreditCard className="w-7 h-7" />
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
