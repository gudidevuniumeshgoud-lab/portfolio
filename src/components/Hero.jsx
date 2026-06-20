import React, { useState, useEffect } from 'react';
import { portfolioData } from '../config/portfolio';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Hero = () => {
  const { name, title, educationStatus, bio, resumeUrl, contact, avatar } = portfolioData.personal;
  
  // Custom typewriting effect
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typedText, setTypedText] = useState('');
  
  const titles = [
    "Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "Problem Solver"
  ];

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    let timer;
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentTitle.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
      }, 40);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentTitle.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      }, 80);
    }
    
    if (!isDeleting && charIndex === currentTitle.length) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }
    
    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, titleIndex]);

  const handleScrollTo = (id) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center pt-24 pb-12 relative overflow-hidden transition-all duration-300 bg-mesh-light dark:bg-mesh-dark"
    >
      {/* Decorative Floating Blobs */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-primary/10 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-secondary/10 blur-3xl animate-pulse delay-700" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Content (Grid span 7) */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="md:col-span-7 flex flex-col justify-center text-center md:text-left order-2 md:order-1"
        >
          <span className="text-primary dark:text-accent font-semibold text-lg tracking-wider mb-2 uppercase font-display block">
            Welcome to my space
          </span>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display leading-tight mb-4 text-slate-800 dark:text-white">
            Hi, I'm <span className="text-gradient">{name}</span> 👋
          </h1>
          
          {/* Animated Subtitle */}
          <div className="h-10 sm:h-12 flex items-center justify-center md:justify-start mb-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-700 dark:text-slate-200">
              I am a <span className="text-primary dark:text-accent cursor-blink">{typedText}</span>
            </h2>
          </div>
          
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-sans max-w-xl mb-3">
            {educationStatus} specializing in building production-ready web platforms and cloud applications.
          </p>
          
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-sans max-w-xl mb-8">
            Passionate about building scalable web applications and solving real-world problems through technology. Actively seeking software developer internships and junior positions.
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-8">
            <button
              onClick={() => handleScrollTo('#projects')}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:scale-[1.03] transition-all"
            >
              View Projects
            </button>
            <button
              onClick={() => handleScrollTo('#contact')}
              className="px-6 py-3.5 rounded-xl border-2 border-slate-300 dark:border-slate-700 hover:border-primary dark:hover:border-accent text-slate-700 dark:text-slate-200 font-bold hover:scale-[1.03] transition-all bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm"
            >
              Contact Me
            </button>
            <a
              href={resumeUrl}
              download="Umesh_Resume.pdf"
              className="px-6 py-3.5 rounded-xl bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 font-bold hover:scale-[1.03] transition-all shadow-md text-center"
            >
              Download Resume
            </a>
          </div>
          
          {/* Social Icons */}
          <div className="flex justify-center md:justify-start items-center gap-5">
            <span className="text-sm font-semibold text-slate-400 uppercase tracking-widest mr-2">
              Connect:
            </span>
            <a 
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 shadow-md border border-slate-100 dark:border-slate-700/50 transition-all hover:-translate-y-1"
              aria-label="GitHub Profile"
            >
              <FiGithub className="w-5 h-5" />
            </a>
            <a 
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 shadow-md border border-slate-100 dark:border-slate-700/50 transition-all hover:-translate-y-1"
              aria-label="LinkedIn Profile"
            >
              <FiLinkedin className="w-5 h-5 text-blue-600 dark:text-sky-400" />
            </a>
            <a 
              href={`mailto:${contact.email}`}
              className="p-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 shadow-md border border-slate-100 dark:border-slate-700/50 transition-all hover:-translate-y-1"
              aria-label="Email Address"
            >
              <FiMail className="w-5 h-5 text-red-500" />
            </a>
          </div>
        </motion.div>

        {/* Right Avatar (Grid span 5) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:col-span-5 flex justify-center order-1 md:order-2"
        >
          <div className="relative group w-64 h-64 sm:w-80 sm:h-80 md:w-full md:max-w-[360px] aspect-square">
            {/* Animated background aura */}
            <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-primary via-secondary to-accent opacity-75 blur-md group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-spin-slow" />
            
            {/* Inner avatar container */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-slate-100 dark:border-slate-800 bg-slate-200 dark:bg-slate-900 shadow-2xl flex items-center justify-center">
              <img 
                src={avatar} 
                alt={`${name} Avatar`} 
                className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                loading="eager"
              />
            </div>
            
            {/* Float tags */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="absolute -top-4 -right-4 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg font-display font-semibold text-xs text-primary dark:text-accent flex items-center gap-1"
            >
              💻 Code
            </motion.div>
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 3, delay: 1.5, ease: 'easeInOut' }}
              className="absolute -bottom-2 -left-6 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg font-display font-semibold text-xs text-secondary dark:text-purple-400 flex items-center gap-1"
            >
              🚀 MERN Stack
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
