import React, { useState } from 'react';
import { portfolioData } from '../config/portfolio';
import { FiGithub, FiExternalLink, FiFolder } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const Projects = () => {
  const { featured, others } = portfolioData.projects;
  const [filter, setFilter] = useState('All');

  // List of unique categories for filters
  const categories = ['All', 'Full Stack', 'Frontend', 'Utility'];

  const filteredOthers = filter === 'All' 
    ? others 
    : others.filter(project => project.category === filter);

  return (
    <section 
      id="projects" 
      className="py-20 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200/50 dark:border-slate-800/50 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-800 dark:text-white mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
        </div>

        {/* 1. Featured Project */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="glass-card rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all border border-slate-200/50 dark:border-slate-800/50 mb-16 grid grid-cols-1 lg:grid-cols-12 gap-0"
        >
          {/* Mockup Image (Grid span 5) */}
          <div className="lg:col-span-5 relative h-64 lg:h-full min-h-[300px] overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-200/50 dark:border-slate-800/50">
            <img
              src={featured.image}
              alt={featured.title}
              className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            {/* Visual glow overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent pointer-events-none" />
            <span className="absolute top-4 left-4 text-xs font-bold bg-primary text-white uppercase tracking-widest px-3 py-1.5 rounded-xl shadow-md z-10">
              Featured Startup Idea
            </span>
          </div>

          {/* Details Content (Grid span 7) */}
          <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="text-sm font-bold text-primary dark:text-accent tracking-widest uppercase mb-1 block">
                {featured.category} App
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-800 dark:text-white mb-4">
                {featured.title}
              </h3>
              
              <p className="text-base text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                {featured.description}
              </p>

              {/* Bullet Features */}
              <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-3">
                Key Features:
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mb-6">
                {featured.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <span className="text-primary dark:text-accent font-bold mt-0.5">&bull;</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2 mb-8">
                {featured.tech.map(t => (
                  <span 
                    key={t}
                    className="text-xs font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-200/50 dark:border-slate-700/50"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Links */}
            <div className="flex items-center gap-4 border-t border-slate-200/50 dark:border-slate-800/50 pt-6">
              <a
                href={featured.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold transition-all text-sm hover:-translate-y-0.5 shadow-sm"
              >
                <FiGithub className="w-4 h-4" /> Code Repository
              </a>
              <a
                href={featured.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-light text-white font-bold transition-all text-sm hover:-translate-y-0.5 shadow-md shadow-primary/10 hover:shadow-primary/20"
              >
                Live Demo <FiExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>


        {/* 2. Project Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                filter === cat
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md'
                  : 'bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 3. Additional Projects Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredOthers.map((project, idx) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6 }}
                className="glass-card rounded-2xl overflow-hidden shadow-md hover:shadow-lg border border-slate-200/50 dark:border-slate-800/50 p-6 flex flex-col justify-between relative"
              >
                {/* Accent line */}
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${project.color || 'from-primary to-secondary'}`} />
                
                <div>
                  {/* Card Header */}
                  <div className="flex justify-between items-center mb-6 pt-2">
                    <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl">
                      <FiFolder className="w-6 h-6 text-primary dark:text-accent" />
                    </div>
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="text-lg font-extrabold font-display text-slate-800 dark:text-white mb-3 hover:text-primary dark:hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech stack items */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map(t => (
                      <span
                        key={t}
                        className="text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-slate-100/50 dark:bg-slate-850 px-2.5 py-1 rounded-md"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Links */}
                <div className="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white"
                  >
                    <FiGithub className="w-3.5 h-3.5" /> Repository
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-light dark:text-accent dark:hover:text-accent-light ml-auto"
                  >
                    Live Link <FiExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;
