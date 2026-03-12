import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, MessageSquare, Send, MapPin, Phone, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ContactPage: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-off-white flex flex-col font-body">
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="p-8 flex items-center gap-6 sticky top-0 bg-dark-bg/80 backdrop-blur-xl z-50 border-b border-white/5"
      >
        <button onClick={() => navigate(-1)} className="w-12 h-12 flex items-center justify-center hover:bg-white/5 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-neon" />
        </button>
        <h1 className="text-xl font-display font-bold tracking-tight">Contact <span className="text-neon">Support</span></h1>
      </motion.header>

      <main className="flex-1 p-8 overflow-y-auto pb-20">
        <div className="max-w-2xl mx-auto space-y-12">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-12"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="premium-card p-8 space-y-6">
                    <div className="w-14 h-14 rounded-2xl bg-neon/10 flex items-center justify-center text-neon">
                      <Mail className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-off-white text-lg">Email Us</h3>
                      <p className="text-sm text-off-white/40 font-light mt-1">support@ecocup.iscte.pt</p>
                    </div>
                  </div>
                  <div className="premium-card p-8 space-y-6">
                    <div className="w-14 h-14 rounded-2xl bg-neon/10 flex items-center justify-center text-neon">
                      <MapPin className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-off-white text-lg">Visit Us</h3>
                      <p className="text-sm text-off-white/40 font-light mt-1">Building 1, Room 1E08</p>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="premium-card p-10 space-y-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-off-white/30 uppercase tracking-[0.3em] ml-1">Subject</label>
                    <div className="relative">
                      <select 
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-2xl h-16 px-6 focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/20 transition-all text-off-white appearance-none font-light"
                        value={formData.subject}
                        onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      >
                        <option value="" disabled className="bg-dark-bg">Select a topic</option>
                        <option value="points" className="bg-dark-bg">Eco-Points Issue</option>
                        <option value="rewards" className="bg-dark-bg">Reward Redemption</option>
                        <option value="account" className="bg-dark-bg">Account Access</option>
                        <option value="feedback" className="bg-dark-bg">General Feedback</option>
                        <option value="other" className="bg-dark-bg">Other</option>
                      </select>
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-off-white/20">
                        <MessageSquare className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-off-white/30 uppercase tracking-[0.3em] ml-1">Message</label>
                    <textarea 
                      required
                      placeholder="How can we help you?"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl min-h-[200px] p-6 focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/20 transition-all text-off-white placeholder:text-white/10 font-light resize-none"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    />
                  </div>

                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-5 bg-neon text-dark-bg font-bold rounded-2xl transition-all flex items-center justify-center gap-3 shadow-lg shadow-neon/10 uppercase tracking-[0.2em] text-sm"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </motion.button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="premium-card p-16 text-center space-y-8"
              >
                <div className="w-24 h-24 rounded-full bg-neon/10 flex items-center justify-center text-neon mx-auto neon-border">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <div>
                  <h2 className="text-3xl font-display font-bold text-off-white mb-4">Message Sent!</h2>
                  <p className="text-off-white/40 font-light leading-relaxed">We've received your request and will get back to you within 24-48 hours.</p>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate(-1)}
                  className="px-10 py-4 bg-white/5 hover:bg-white/10 text-off-white font-bold rounded-2xl transition-all border border-white/5 uppercase tracking-[0.2em] text-xs"
                >
                  Back to Settings
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <footer className="p-10 text-center border-t border-white/5">
        <p className="text-[10px] text-off-white/20 font-bold uppercase tracking-[0.4em]">
          ISCTE SUPPORT TEAM • LISBON, PORTUGAL
        </p>
      </footer>
    </div>
  );
};
