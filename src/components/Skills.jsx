import React from 'react';
import { portfolioData } from '../config/portfolio';
import { motion } from 'framer-motion';
import { 
  FiCode, 
  FiServer, 
  FiDatabase, 
  FiTerminal 
} from 'react-icons/fi';

const Skills = () => {
  const { skills } = portfolioData;

  const categories = [
    {
      id: 'frontend',
      title: 'Frontend Development',
      icon: <FiCode className="w-6 h-6 text-primary dark:text-accent" />,
      items: skills.frontend
    },
    {
      id: 'backend',
      title: 'Backend Development',
      icon: <FiServer className="w-6 h-6 text-secondary dark:text-purple-400" />,
      items: skills.backend
    },
    {
      id: 'database',
      title: 'Databases',
      icon: <FiDatabase className="w-6 h-6 text-emerald-500" />,
      items: skills.database
    },
    {
      id: 'tools',
      title: 'Tools & Utilities',
      icon: <FiTerminal className="w-6 h-6 text-amber-500" />,
      items: skills.tools
    }
  ];

  return (
    <section id="skills" className="py-20 relative overflow-hidden bg-mesh-light dark:bg-mesh-dark">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-800 dark:text-white mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: catIdx * 0.1 }}
              className="glass-card p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all border border-slate-200/50 dark:border-slate-800/50"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl shadow-inner">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold font-display text-slate-800 dark:text-white">
                  {category.title}
                </h3>
              </div>

              {/* Progress Bars List */}
              <div className="flex flex-col gap-6">
                {category.items.map((skill, idx) => (
                  <div key={skill.name} className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-sm font-semibold">
                      <span className="text-slate-700 dark:text-slate-200">{skill.name}</span>
                      <span className="text-primary dark:text-accent font-mono">{skill.percentage}%</span>
                    </div>
                    
                    {/* Progress Track */}
                    <div className="w-full h-3 bg-slate-200 dark:bg-slate-700/50 rounded-full overflow-hidden">
                      {/* Animated Fill */}
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut', delay: idx * 0.05 }}
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
