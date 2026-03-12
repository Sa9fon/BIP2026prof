import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Shield, FileText, Scale, Globe, Lock } from 'lucide-react';
import { motion } from 'motion/react';

export const LegalPage: React.FC = () => {
  const navigate = useNavigate();
  const { type } = useParams<{ type: string }>();

  const isTerms = type === 'terms';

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
        <h1 className="text-xl font-display font-bold tracking-tight">
          {isTerms ? 'Terms of' : 'Privacy'} <span className="text-neon">{isTerms ? 'Service' : 'Policy'}</span>
        </h1>
      </motion.header>

      <main className="flex-1 p-8 overflow-y-auto pb-20">
        <div className="max-w-2xl mx-auto space-y-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center"
          >
            <div className="w-20 h-20 rounded-3xl bg-neon/10 flex items-center justify-center text-neon mb-6 neon-border">
              {isTerms ? <FileText className="w-10 h-10" /> : <Shield className="w-10 h-10" />}
            </div>
            <p className="text-off-white/20 text-[10px] font-bold uppercase tracking-[0.4em]">
              Last Updated: March 11, 2026
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-12"
          >
            {isTerms ? (
              <div className="space-y-12 text-off-white/60 leading-relaxed font-light">
                <section className="space-y-4">
                  <h2 className="text-xl font-display font-bold text-off-white flex items-center gap-3">
                    <Scale className="w-6 h-6 text-neon" />
                    1. Acceptance of Terms
                  </h2>
                  <p className="text-base">
                    By accessing and using the ISCTE EcoCup application, you agree to comply with and be bound by these Terms of Service. This service is provided by ISCTE - Instituto Universitário de Lisboa, located in Lisbon, Portugal.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-xl font-display font-bold text-off-white flex items-center gap-3">
                    <Globe className="w-6 h-6 text-neon" />
                    2. Jurisdiction & Governing Law
                  </h2>
                  <p className="text-base">
                    These terms are governed by the laws of the Portuguese Republic and the specific internal regulations of ISCTE-IUL. Any disputes shall be resolved in the courts of Lisbon, Portugal.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-xl font-display font-bold text-off-white mb-4">3. User Responsibilities</h2>
                  <ul className="space-y-4">
                    <li className="flex gap-4">
                      <div className="w-1.5 h-1.5 rounded-full bg-neon mt-2.5 shrink-0" />
                      <span>You must be a registered student or staff member of ISCTE-IUL.</span>
                    </li>
                    <li className="flex gap-4">
                      <div className="w-1.5 h-1.5 rounded-full bg-neon mt-2.5 shrink-0" />
                      <span>You agree to use the EcoCup system fairly and not attempt to manipulate scan data.</span>
                    </li>
                    <li className="flex gap-4">
                      <div className="w-1.5 h-1.5 rounded-full bg-neon mt-2.5 shrink-0" />
                      <span>Rewards and Eco-Points have no monetary value and are non-transferable.</span>
                    </li>
                  </ul>
                </section>

                <section className="space-y-4">
                  <h2 className="text-xl font-display font-bold text-off-white mb-4">4. Termination</h2>
                  <p className="text-base">
                    ISCTE-IUL reserves the right to suspend or terminate access to the service for users who violate these terms or engage in fraudulent activity related to the cup recycling system.
                  </p>
                </section>
              </div>
            ) : (
              <div className="space-y-12 text-off-white/60 leading-relaxed font-light">
                <section className="space-y-4">
                  <h2 className="text-xl font-display font-bold text-off-white flex items-center gap-3">
                    <Lock className="w-6 h-6 text-neon" />
                    1. Data Protection (GDPR/RGPD)
                  </h2>
                  <p className="text-base">
                    In accordance with the General Data Protection Regulation (GDPR) and Portuguese Law (Lei n.º 58/2019), ISCTE-IUL is committed to protecting your personal data.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-xl font-display font-bold text-off-white mb-4">2. Information We Collect</h2>
                  <ul className="space-y-4">
                    <li className="flex gap-4">
                      <div className="w-1.5 h-1.5 rounded-full bg-neon mt-2.5 shrink-0" />
                      <span><strong className="text-off-white font-bold">Identity:</strong> Name, Student/Staff ID number.</span>
                    </li>
                    <li className="flex gap-4">
                      <div className="w-1.5 h-1.5 rounded-full bg-neon mt-2.5 shrink-0" />
                      <span><strong className="text-off-white font-bold">Usage:</strong> Scan history, cup recycling frequency, and earned rewards.</span>
                    </li>
                    <li className="flex gap-4">
                      <div className="w-1.5 h-1.5 rounded-full bg-neon mt-2.5 shrink-0" />
                      <span><strong className="text-off-white font-bold">Technical:</strong> Device information and app usage logs for security purposes.</span>
                    </li>
                  </ul>
                </section>

                <section className="space-y-4">
                  <h2 className="text-xl font-display font-bold text-off-white mb-4">3. Purpose of Processing</h2>
                  <p className="text-base">
                    Your data is processed solely to manage the EcoCup reward system, verify campus affiliation, and generate anonymized sustainability impact reports for the university.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-xl font-display font-bold text-off-white mb-4">4. Your Rights</h2>
                  <p className="text-base">
                    Under the RGPD, you have the right to access, rectify, or delete your personal data. You may also object to processing or request data portability. To exercise these rights, contact the ISCTE Data Protection Officer at <strong className="text-neon">dpo@iscte-iul.pt</strong>.
                  </p>
                </section>

                <section className="premium-card p-8 bg-neon/5 border-neon/10">
                  <p className="text-sm text-off-white/40 italic leading-relaxed">
                    Note: This application is part of the ISCTE Sustainability Initiative. Data is stored securely on university-managed infrastructure within the European Economic Area (EEA).
                  </p>
                </section>
              </div>
            )}
          </motion.div>
        </div>
      </main>

      <footer className="p-10 text-center border-t border-white/5">
        <p className="text-[10px] text-off-white/20 font-bold uppercase tracking-[0.4em]">
          © 2026 ISCTE - Instituto Universitário de Lisboa
        </p>
      </footer>
    </div>
  );
};
