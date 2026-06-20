import React from 'react';
import { portfolioData } from '../config/portfolio';
import { motion } from 'framer-motion';
import { FiAward, FiBookOpen, FiActivity, FiTarget } from 'react-icons/fi';

const About = () => {
  const { stats, personal } = portfolioData;

  // Icon selector based on metric index or label
  const getIcon = (index) => {
    switch (index) {
      case 0:
        return <FiAward className="w-6 h-6 text-primary dark:text-accent" />;
      case 1:
        return <FiBookOpen className="w-6 h-6 text-secondary dark:text-purple-400" />;
      case 2:
        return <FiActivity className="w-6 h-6 text-emerald-500" />;
      case 3:
        return <FiTarget className="w-6 h-6 text-rose-500" />;
      default:
        return <FiAward className="w-6 h-6 text-primary" />;
    }
  };

  return (
    <section 
      id="about" 
      className="py-20 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200/50 dark:border-slate-800/50 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-800 dark:text-white mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
        </div>

        {/* Section Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Narrative (Left Column - 6 spans) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col gap-6 text-slate-600 dark:text-slate-300"
          >
            <h3 className="text-2xl font-bold font-display text-slate-800 dark:text-white">
              My Journey as a Developer
            </h3>
            
            <p className="text-base leading-relaxed">
              I am a B.Tech 3rd-year Computer Science & Engineering student specializing in Full Stack Web Development. 
              My fascination with technology began when I learned how code could transform static mockups into interactive web platforms. Since then, I've focused my studies on mastering the MERN (MongoDB, Express, React, Node.js) stack.
            </p>
            
            <p className="text-base leading-relaxed">
              In my academic career, I've had the opportunity to build practical systems like my featured Millet Roti Delivery portal and a student management dashboard. These projects have sharpened my ability to design databases, create RESTful web APIs, and write modular frontend interfaces.
            </p>
            
            <p className="text-base leading-relaxed font-semibold text-slate-700 dark:text-slate-200">
              I am actively seeking software development internships and entry-level positions where I can collaborate on real-world products, refine my technical skills, and deliver positive user experiences.
            </p>

            <div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 font-bold text-primary dark:text-accent hover:underline text-base"
              >
                Let's discuss internship opportunities &rarr;
              </a>
            </div>
          </motion.div>

          {/* Metrics (Right Column - 6 spans) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-card p-6 rounded-2xl shadow-lg flex flex-col justify-between hover:shadow-xl transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    {getIcon(idx)}
                  </div>
                  <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    Active
                  </span>
                </div>
                
                <div>
                  <h4 className="text-3xl font-extrabold font-display text-slate-800 dark:text-white mb-1">
                    {stat.value}
                  </h4>
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-1">
                    {stat.label}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {stat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
