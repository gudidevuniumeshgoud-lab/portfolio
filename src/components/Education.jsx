import React from 'react';
import { portfolioData } from '../config/portfolio';
import { motion } from 'framer-motion';
import { FiBookOpen, FiCalendar } from 'react-icons/fi';

const Education = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-20 bg-mesh-light dark:bg-mesh-dark relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-secondary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-800 dark:text-white mb-4">
            Education <span className="text-gradient">Timeline</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
        </div>

        {/* Timeline Path */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical connecting line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-1 bg-gradient-to-b from-primary via-secondary to-accent/20 rounded-full -translate-x-1/2" />

          {/* Timeline Items */}
          <div className="flex flex-col gap-12">
            {education.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div 
                  key={idx} 
                  className={`flex flex-col md:flex-row relative items-start md:items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Node Icon (Middle) */}
                  <div className="absolute left-4 md:left-1/2 w-10 h-10 rounded-full bg-white dark:bg-slate-800 border-4 border-primary dark:border-accent z-20 flex items-center justify-center -translate-x-1/2 shadow-lg">
                    <FiBookOpen className="w-4 h-4 text-primary dark:text-accent" />
                  </div>

                  {/* Left Spacer / Card Side (Width 50%) */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: idx * 0.15 }}
                      whileHover={{ scale: 1.02 }}
                      className="glass-card p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-200/50 dark:border-slate-800/50 hover:shadow-xl transition-all"
                    >
                      {/* Timeline Year */}
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary dark:text-accent bg-primary/10 dark:bg-accent/10 px-3 py-1.5 rounded-full border border-primary/20 dark:border-accent/20 mb-4 uppercase tracking-wider">
                        <FiCalendar className="w-3.5 h-3.5" /> {item.timeline}
                      </span>
                      
                      {/* Degree Title */}
                      <h3 className="text-lg sm:text-xl font-black font-display text-slate-800 dark:text-white mb-2 leading-tight">
                        {item.degree}
                      </h3>
                      
                      {/* Institution */}
                      <p className="text-sm font-bold text-slate-600 dark:text-slate-300 mb-4">
                        {item.institution}
                      </p>
                      
                      {/* Courses details */}
                      <p className="text-sm text-slate-500 dark:text-slate-400 mb-5 leading-relaxed font-sans">
                        {item.details}
                      </p>
                      
                      {/* Score Highlight */}
                      <div className="flex items-center gap-2 border-t border-slate-100 dark:border-slate-850 pt-4 mt-auto">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                          Result ({item.scoreType}):
                        </span>
                        <span className="text-sm font-extrabold text-emerald-500 font-mono">
                          {item.scoreValue}
                        </span>
                      </div>
                    </motion.div>
                  </div>

                  {/* Empty Spacer Side for Desktop (width 50%) */}
                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;
