import React from 'react';
import { portfolioData } from '../config/portfolio';
import { motion } from 'framer-motion';
import { FiCode, FiUsers, FiCpu, FiBookmark } from 'react-icons/fi';

const Experience = () => {
  const { experience } = portfolioData;

  const getIcon = (idx) => {
    switch (idx) {
      case 0:
        return <FiCode className="w-5 h-5 text-primary dark:text-accent" />;
      case 1:
        return <FiUsers className="w-5 h-5 text-secondary dark:text-purple-400" />;
      case 2:
        return <FiCpu className="w-5 h-5 text-emerald-500" />;
      default:
        return <FiBookmark className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <section id="experience" className="py-20 bg-mesh-light dark:bg-mesh-dark relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-800 dark:text-white mb-4">
            Development &amp; <span className="text-gradient">Activities</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto mt-4 font-sans">
            Showcasing practical execution, hackathons, academic initiatives, and self-directed workshops that define my engineering journey.
          </p>
        </div>

        {/* Experience List */}
        <div className="flex flex-col gap-8 max-w-4xl mx-auto">
          {experience.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-200/50 dark:border-slate-800/50 hover:shadow-xl transition-all relative overflow-hidden group"
            >
              {/* Left Accent Bar */}
              <div className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-primary to-secondary" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pl-2">
                <div className="flex items-center gap-3">
                  {/* Styled Icon */}
                  <div className="p-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    {getIcon(idx)}
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black font-display text-slate-800 dark:text-white leading-tight">
                      {exp.title}
                    </h3>
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                      {exp.role}
                    </p>
                  </div>
                </div>
                
                {/* Timeline Tag */}
                <span className="self-start sm:self-center text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-850 px-3 py-1.5 rounded-full border border-slate-200/50 dark:border-slate-700/50 uppercase tracking-wider font-mono">
                  {exp.timeline}
                </span>
              </div>

              {/* Description Details */}
              <div className="pl-2 sm:pl-12">
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-450 leading-relaxed font-sans">
                  {exp.description}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
