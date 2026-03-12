import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronDown, HelpCircle, Leaf, QrCode, Zap, Coffee } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FAQItemProps {
  question: string;
  answer: string;
  icon: React.ElementType;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, icon: Icon }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/5 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-8 flex items-center justify-between text-left group transition-all"
      >
        <div className="flex items-center gap-6">
          <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-off-white/20 group-hover:text-neon group-hover:bg-neon/10 transition-all ${isOpen ? 'text-neon bg-neon/10' : ''}`}>
            <Icon className="w-6 h-6" />
          </div>
          <span className="font-display font-bold text-off-white text-lg group-hover:text-neon transition-colors">{question}</span>
        </div>
        <ChevronDown className={`w-6 h-6 text-off-white/10 transition-transform duration-500 ${isOpen ? 'rotate-180 text-neon' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-8 pl-18 pr-6 text-base text-off-white/40 leading-relaxed font-light">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQPage: React.FC = () => {
  const navigate = useNavigate();

  const faqs = [
    {
      question: "What is ISCTE EcoCup?",
      answer: "ISCTE EcoCup is a sustainability initiative aimed at reducing single-use plastic on campus. By using reusable cups and scanning QR codes, students and staff can earn Eco-Points and redeem rewards.",
      icon: Leaf
    },
    {
      question: "How do I earn Eco-Points?",
      answer: "Every time you use a reusable cup at participating campus cafeterias or bars, ask the staff to scan your QR code. You'll earn 10 Eco-Points per scan.",
      icon: Zap
    },
    {
      question: "Where can I use my EcoCup?",
      answer: "Participating locations include Cafeteria A, Terrace Bar, and the Main Lobby coffee station. Look for the EcoCup partner sticker!",
      icon: Coffee
    },
    {
      question: "How do I redeem rewards?",
      answer: "Once you have enough points, go to the Rewards section in your profile. Select a reward, and show the generated QR code to the staff at the participating location.",
      icon: QrCode
    },
    {
      question: "I'm having trouble scanning, what should I do?",
      answer: "Ensure your screen brightness is turned up and the QR code is fully visible. If the issue persists, please visit the IT Support desk or contact us through the support form.",
      icon: HelpCircle
    }
  ];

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
        <h1 className="text-xl font-display font-bold tracking-tight">Frequently Asked <span className="text-neon">Questions</span></h1>
      </motion.header>

      <main className="flex-1 p-8 overflow-y-auto pb-20">
        <div className="max-w-2xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="premium-card px-8 divide-y divide-white/5"
          >
            {faqs.map((faq, index) => (
              <FAQItem key={index} {...faq} />
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-16 p-12 bg-neon/5 border border-neon/10 rounded-[2.5rem] text-center space-y-8"
          >
            <div className="space-y-3">
              <h3 className="text-2xl font-display font-bold">Still have questions?</h3>
              <p className="text-off-white/40 text-base font-light">We're here to help you with any issues or feedback you might have.</p>
            </div>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/contact')}
              className="px-10 py-4 bg-neon text-dark-bg font-bold rounded-2xl transition-all shadow-lg shadow-neon/10 uppercase tracking-[0.2em] text-xs"
            >
              Contact Support
            </motion.button>
          </motion.div>
        </div>
      </main>

      <footer className="p-10 text-center border-t border-white/5">
        <p className="text-[10px] text-off-white/20 font-bold uppercase tracking-[0.4em]">
          ISCTE SUSTAINABILITY INITIATIVE • 2026
        </p>
      </footer>
    </div>
  );
};
