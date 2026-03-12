import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, User, Bell, CreditCard, Languages, HelpCircle, ChevronRight, Shield, Mail, Phone, MapPin, Globe, MessageSquare, FileText } from 'lucide-react';
import { motion } from 'motion/react';

export const SettingsDetail: React.FC = () => {
  const navigate = useNavigate();
  const { type } = useParams<{ type: string }>();

  const getSettingsContent = () => {
    switch (type) {
      case 'personal':
        return {
          title: 'Personal Information',
          icon: User,
          color: 'text-neon',
          bg: 'bg-neon/10',
          fields: [
            { label: 'Full Name', value: 'Alex Johnson', icon: User },
            { label: 'Email Address', value: 'alex.j@iscte.pt', icon: Mail },
            { label: 'Phone Number', value: '+351 912 345 678', icon: Phone },
            { label: 'Student ID', value: '123456', icon: Shield },
          ]
        };
      case 'notifications':
        return {
          title: 'Notification Settings',
          icon: Bell,
          color: 'text-neon',
          bg: 'bg-neon/10',
          toggles: [
            { label: 'Push Notifications', description: 'Get alerts for new promos', enabled: true },
            { label: 'Email Alerts', description: 'Weekly impact summaries', enabled: false },
            { label: 'Scan Confirmations', description: 'Instant feedback on scans', enabled: true },
            { label: 'Partner Updates', description: 'News from your favorite spots', enabled: true },
          ]
        };
      case 'payment':
        return {
          title: 'Payment Methods',
          icon: CreditCard,
          color: 'text-neon',
          bg: 'bg-neon/10',
          cards: [
            { brand: 'Visa', last4: '4242', expiry: '12/25', isDefault: true },
            { brand: 'Mastercard', last4: '8812', expiry: '09/24', isDefault: false },
          ]
        };
      case 'language':
        return {
          title: 'App Language',
          icon: Languages,
          color: 'text-neon',
          bg: 'bg-neon/10',
          options: [
            { label: 'English', selected: true },
            { label: 'Português', selected: false },
            { label: 'Español', selected: false },
            { label: 'Français', selected: false },
          ]
        };
      case 'help':
        return {
          title: 'Help & Support',
          icon: HelpCircle,
          color: 'text-off-white/40',
          bg: 'bg-white/5',
          links: [
            { label: 'FAQ', icon: MessageSquare, path: '/faq' },
            { label: 'Contact Support', icon: Mail, path: '/contact' },
            { label: 'Terms of Service', icon: FileText, path: '/legal/terms' },
            { label: 'Privacy Policy', icon: Shield, path: '/legal/privacy' },
          ]
        };
      default:
        return null;
    }
  };

  const content = getSettingsContent();

  if (!content) return null;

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
        <h1 className="text-xl font-display font-bold tracking-tight">{content.title}</h1>
      </motion.header>

      <main className="flex-1 p-8 pb-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center mb-16"
        >
          <div className={`w-24 h-24 rounded-[2rem] ${content.bg} flex items-center justify-center ${content.color} mb-6 border border-white/5 shadow-2xl neon-border`}>
            <content.icon className="w-10 h-10" />
          </div>
          <p className="text-off-white/40 text-base text-center max-w-xs font-light leading-relaxed">
            Manage your {content.title.toLowerCase()} and preferences for a better experience.
          </p>
        </motion.div>

        <div className="space-y-6 max-w-2xl mx-auto">
          {type === 'personal' && content.fields?.map((field, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="premium-card p-6 flex items-center justify-between group hover:border-neon/30 transition-all"
            >
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-off-white/20 group-hover:text-neon transition-colors">
                  <field.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-off-white/20 uppercase tracking-[0.2em] mb-1">{field.label}</p>
                  <p className="font-display font-bold text-off-white text-lg">{field.value}</p>
                </div>
              </div>
              <button className="text-neon text-xs font-bold hover:underline uppercase tracking-widest">Edit</button>
            </motion.div>
          ))}

          {type === 'notifications' && content.toggles?.map((toggle, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="premium-card p-6 flex items-center justify-between"
            >
              <div className="space-y-1">
                <p className="font-display font-bold text-off-white text-lg">{toggle.label}</p>
                <p className="text-sm text-off-white/30 font-light">{toggle.description}</p>
              </div>
              <button className={`w-14 h-7 rounded-full relative transition-all duration-500 ${toggle.enabled ? 'bg-neon' : 'bg-white/10'}`}>
                <div className={`absolute top-1 w-5 h-5 rounded-full transition-all duration-500 shadow-sm ${toggle.enabled ? 'right-1 bg-dark-bg' : 'left-1 bg-off-white/20'}`} />
              </button>
            </motion.div>
          ))}

          {type === 'payment' && (
            <div className="space-y-6">
              {content.cards?.map((card, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="premium-card p-8 flex items-center justify-between relative overflow-hidden group"
                >
                  <div className="flex items-center gap-6 relative z-10">
                    <div className="w-16 h-10 bg-white/5 rounded-xl flex items-center justify-center text-[10px] font-black italic tracking-tighter border border-white/5">
                      {card.brand}
                    </div>
                    <div>
                      <p className="font-display font-bold text-off-white text-xl tracking-widest">•••• {card.last4}</p>
                      <p className="text-[10px] text-off-white/20 font-bold uppercase tracking-widest mt-1">Expires {card.expiry}</p>
                    </div>
                  </div>
                  {card.isDefault && (
                    <span className="text-[10px] font-bold text-neon bg-neon/10 px-4 py-1.5 rounded-full border border-neon/20 uppercase tracking-widest">Default</span>
                  )}
                </motion.div>
              ))}
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-6 border-2 border-dashed border-white/5 rounded-[2rem] text-off-white/20 font-bold text-sm hover:border-neon/30 hover:text-neon transition-all flex items-center justify-center gap-3 uppercase tracking-[0.2em]"
              >
                <CreditCard className="w-5 h-5" />
                Add New Card
              </motion.button>
            </div>
          )}

          {type === 'language' && content.options?.map((option, i) => (
            <motion.button 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`w-full flex items-center justify-between p-6 rounded-[2rem] border transition-all duration-500 ${option.selected ? 'bg-neon/5 border-neon/30' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
            >
              <span className={`font-display font-bold text-lg ${option.selected ? 'text-neon' : 'text-off-white'}`}>{option.label}</span>
              {option.selected && <div className="w-3 h-3 rounded-full bg-neon shadow-[0_0_15px_rgba(57,255,20,0.5)]" />}
            </motion.button>
          ))}

          {type !== 'help' && type !== 'payment' && (
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-6 bg-neon text-dark-bg font-bold text-lg rounded-[2rem] shadow-xl shadow-neon/10 hover:brightness-110 transition-all mt-12 uppercase tracking-[0.3em]"
            >
              Save Changes
            </motion.button>
          )}

          {type === 'help' && content.links?.map((link, i) => (
            <motion.button 
              key={i} 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => link.path && navigate(link.path)}
              className="w-full flex items-center justify-between p-6 premium-card hover:border-neon/30 transition-all group"
            >
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-off-white/20 group-hover:text-neon transition-colors">
                  <link.icon className="w-6 h-6" />
                </div>
                <span className="font-display font-bold text-off-white text-lg">{link.label}</span>
              </div>
              <ChevronRight className="w-6 h-6 text-off-white/10 group-hover:text-neon transition-colors" />
            </motion.button>
          ))}
        </div>
      </main>

      <footer className="p-10 text-center">
        <p className="text-[10px] text-off-white/10 font-bold uppercase tracking-[0.4em]">ISCTE EcoCup v1.0.4</p>
      </footer>
    </div>
  );
};
