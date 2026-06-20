import React from 'react';
import { portfolioData } from '../config/portfolio';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
  const { name, contact } = portfolioData.personal;

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-12 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-6 text-center">
        
        {/* Brand Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleLinkClick(e, '#home')}
          className="text-xl font-bold font-display text-slate-800 dark:text-white flex items-center gap-1 cursor-pointer"
        >
          <span className="text-primary font-extrabold">&lt;</span>
          <span className="text-gradient font-black">{name}</span>
          <span className="text-primary font-extrabold">/&gt;</span>
        </a>

        {/* Navigation Links */}
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-semibold text-slate-500 dark:text-slate-400">
          <li>
            <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="hover:text-primary dark:hover:text-accent transition-colors">Home</a>
          </li>
          <li>
            <a href="#about" onClick={(e) => handleLinkClick(e, '#about')} className="hover:text-primary dark:hover:text-accent transition-colors">About</a>
          </li>
          <li>
            <a href="#skills" onClick={(e) => handleLinkClick(e, '#skills')} className="hover:text-primary dark:hover:text-accent transition-colors">Skills</a>
          </li>
          <li>
            <a href="#projects" onClick={(e) => handleLinkClick(e, '#projects')} className="hover:text-primary dark:hover:text-accent transition-colors">Projects</a>
          </li>
          <li>
            <a href="#education" onClick={(e) => handleLinkClick(e, '#education')} className="hover:text-primary dark:hover:text-accent transition-colors">Education</a>
          </li>
          <li>
            <a href="#certifications" onClick={(e) => handleLinkClick(e, '#certifications')} className="hover:text-primary dark:hover:text-accent transition-colors">Certifications</a>
          </li>
          <li>
            <a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')} className="hover:text-primary dark:hover:text-accent transition-colors">Contact</a>
          </li>
        </ul>

        {/* Social Icons */}
        <div className="flex justify-center items-center gap-4">
          <a 
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white transition-all hover:-translate-y-0.5"
            aria-label="GitHub Profile"
          >
            <FiGithub className="w-4 h-4" />
          </a>
          <a 
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white transition-all hover:-translate-y-0.5"
            aria-label="LinkedIn Profile"
          >
            <FiLinkedin className="w-4 h-4 text-blue-600 dark:text-sky-400" />
          </a>
          <a 
            href={`mailto:${contact.email}`}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white transition-all hover:-translate-y-0.5"
            aria-label="Email Address"
          >
            <FiMail className="w-4 h-4 text-red-500" />
          </a>
        </div>

        {/* Copyright Notice */}
        <div className="text-xs text-slate-400 font-medium border-t border-slate-100 dark:border-slate-900/60 pt-6 w-full max-w-md">
          <p className="mb-1">&copy; {new Date().getFullYear()} {name}. All Rights Reserved.</p>
          <p className="text-[10px] text-slate-400/80">Built with React, Tailwind CSS, and Framer Motion.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
