import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Experience from './components/Experience';
import GitHub from './components/GitHub';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen transition-colors duration-300 bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text">
        {/* Navigation Bar */}
        <Navbar />

        {/* Portfolio Content Layout */}
        <main>
          {/* Hero Landing */}
          <Hero />

          {/* About Me Details */}
          <About />

          {/* Core Technical Skills */}
          <Skills />

          {/* Projects Portfolio */}
          <Projects />

          {/* Academic Timeline */}
          <Education />

          {/* Verified Credentials */}
          <Certifications />

          {/* Academic/Personal Activities */}
          <Experience />

          {/* GitHub Activity Metrics */}
          <GitHub />

          {/* Contact Inquiry Form */}
          <Contact />
        </main>

        {/* Copyright Footer */}
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
