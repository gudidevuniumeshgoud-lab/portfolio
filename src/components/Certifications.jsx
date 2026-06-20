import React from 'react';
import { portfolioData } from '../config/portfolio';
import { motion } from 'framer-motion';
import { FiAward, FiExternalLink, FiCalendar, FiCheckCircle } from 'react-icons/fi';

const Certifications = () => {
  const { certifications } = portfolioData;

  return (
    <section 
      id="certifications" 
      className="py-20 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200/50 dark:border-slate-800/50 relative overflow-hidden"
    >
      {/* Decorative Blob */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-800 dark:text-white mb-4">
            Certifications &amp; <span className="text-gradient">Credentials</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass-card p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-200/50 dark:border-slate-800/50 hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header Badge */}
                <div className="flex justify-between items-center mb-6">
                  <div className="p-3 bg-slate-100 dark:bg-slate-850 rounded-2xl">
                    <FiAward className="w-6 h-6 text-primary dark:text-accent" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    <FiCheckCircle className="w-3 h-3" /> Verified
                  </span>
                </div>

                {/* Title and Provider */}
                <h3 className="text-lg font-black font-display text-slate-800 dark:text-white mb-2 leading-tight">
                  {cert.name}
                </h3>
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-4">
                  Issued by: {cert.provider}
                </p>
              </div>

              {/* Card Footer Details */}
              <div className="flex flex-col gap-4 mt-6 pt-4 border-t border-slate-100 dark:border-slate-850/80">
                {/* Completion Date */}
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                  <FiCalendar className="w-3.5 h-3.5" /> Date: {cert.date}
                </div>
                
                {/* Action Link */}
                <a
                  href={cert.verificationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 hover:border-primary dark:hover:border-accent text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-accent text-xs font-bold transition-all"
                >
                  Verify Credential <FiExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certifications;
