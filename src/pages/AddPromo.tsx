import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Info, Image as ImageIcon, QrCode, Calendar, Upload, Leaf, Send } from 'lucide-react';
import { motion } from 'motion/react';

export const AddPromo: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-bg text-off-white flex flex-col font-body">
      {/* Header */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center bg-dark-bg p-6 pb-4 justify-between sticky top-0 z-10 border-b border-white/5 backdrop-blur-xl"
      >
        <button 
          onClick={() => navigate(-1)}
          className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-neon" />
        </button>
        <h2 className="text-xl font-display font-bold tracking-tight flex-1 ml-4">Add New Promo</h2>
        <div className="w-12 h-12 flex items-center justify-center text-neon">
          <Leaf className="w-7 h-7 fill-current neon-glow" />
        </div>
      </motion.div>

      {/* Form */}
      <div className="flex-1 px-6 py-10 space-y-12 max-w-lg mx-auto w-full pb-40">
        {/* Promo Info */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-neon/10 flex items-center justify-center">
              <Info className="w-5 h-5 text-neon" />
            </div>
            <h3 className="text-xl font-display font-bold">Promo Information</h3>
          </div>
          
          <div className="premium-card space-y-6">
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-off-white/40 uppercase tracking-[0.3em] ml-1">Promo Title</label>
              <input 
                type="text"
                placeholder="e.g. Happy Hour Eco-Discount"
                className="w-full bg-white/5 border border-white/10 rounded-2xl h-16 px-6 focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/20 transition-all placeholder:text-white/10 text-lg"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-off-white/40 uppercase tracking-[0.3em] ml-1">Promo Description</label>
              <textarea 
                placeholder="Explain the benefit and how to claim it..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl min-h-[140px] p-6 focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/20 transition-all placeholder:text-white/10 resize-none text-lg leading-relaxed"
              />
            </div>
          </div>
        </motion.section>

        {/* Media */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-neon/10 flex items-center justify-center">
              <ImageIcon className="w-5 h-5 text-neon" />
            </div>
            <h3 className="text-xl font-display font-bold">Media</h3>
          </div>
          
          <div className="border-2 border-dashed border-white/10 rounded-3xl p-12 flex flex-col items-center justify-center gap-6 bg-white/2 hover:bg-neon/5 hover:border-neon/30 transition-all cursor-pointer group premium-card border-none">
            <div className="w-16 h-16 rounded-2xl bg-neon/10 flex items-center justify-center text-neon group-hover:scale-110 transition-transform neon-border">
              <Upload className="w-8 h-8" />
            </div>
            <div className="text-center">
              <p className="text-lg font-bold">Upload Promo Image</p>
              <p className="text-[11px] text-off-white/40 font-bold uppercase tracking-[0.2em] mt-2">Recommended: 1080x1080px (Max 5MB)</p>
            </div>
          </div>
        </motion.section>

        {/* Offer Details */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-neon/10 flex items-center justify-center">
              <QrCode className="w-5 h-5 text-neon" />
            </div>
            <h3 className="text-xl font-display font-bold">Offer Details</h3>
          </div>
          
          <div className="premium-card">
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-off-white/40 uppercase tracking-[0.3em] ml-1">Discount Details / QR Value</label>
              <div className="relative group">
                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-neon font-bold text-xl">%</span>
                <input 
                  type="text"
                  placeholder="e.g. 20% OFF or ECO-REWARD-2026"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl h-16 pl-14 pr-6 focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/20 transition-all placeholder:text-white/10 text-lg"
                />
              </div>
            </div>
          </div>
        </motion.section>

        {/* Validity */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-neon/10 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-neon" />
            </div>
            <h3 className="text-xl font-display font-bold">Validity Dates</h3>
          </div>
          
          <div className="premium-card grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-off-white/40 uppercase tracking-[0.3em] ml-1">Start Date</label>
              <input 
                type="date"
                className="w-full bg-white/5 border border-white/10 rounded-2xl h-16 px-6 focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/20 transition-all [color-scheme:dark] text-lg"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-off-white/40 uppercase tracking-[0.3em] ml-1">End Date</label>
              <input 
                type="date"
                className="w-full bg-white/5 border border-white/10 rounded-2xl h-16 px-6 focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/20 transition-all [color-scheme:dark] text-lg"
              />
            </div>
          </div>
        </motion.section>
      </div>

      {/* Action Button */}
      <div className="fixed bottom-0 left-0 right-0 p-8 bg-dark-bg/90 backdrop-blur-2xl border-t border-white/5 flex justify-center z-20">
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="premium-button w-full max-w-lg h-18 text-xl"
        >
          <Send className="w-6 h-6" />
          Publish Promo
        </motion.button>
      </div>
    </div>
  );
};
