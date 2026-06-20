import React, { useRef, useState } from 'react';
import { portfolioData } from '../config/portfolio';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const { contact } = portfolioData.personal;
  const formRef = useRef();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [statusMessage, setStatusMessage] = useState('');

  // Validate form inputs
  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear field-specific error as they type
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSending(true);
    setSubmitStatus(null);

    // Retrieve environment variables for EmailJS
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      // Graceful fallback for demo testing
      console.info(
        'EmailJS environment variables are missing. Simulating form submission.\n' +
        'To make the contact form live, create a .env file with:\n' +
        'VITE_EMAILJS_SERVICE_ID=your_service_id\n' +
        'VITE_EMAILJS_TEMPLATE_ID=your_template_id\n' +
        'VITE_EMAILJS_PUBLIC_KEY=your_public_key'
      );

      setTimeout(() => {
        setSending(false);
        setSubmitStatus('success');
        setStatusMessage('Demo Success! Your message was simulated successfully. Please configure EmailJS environment variables to receive real emails.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 1500);
      return;
    }

    // Actual EmailJS call
    emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
      .then((response) => {
        setSending(false);
        setSubmitStatus('success');
        setStatusMessage('Thank you! Your message has been sent successfully. Umesh will get back to you shortly.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, (err) => {
        console.error('EmailJS error:', err);
        setSending(false);
        setSubmitStatus('error');
        setStatusMessage('Oops! Something went wrong while sending your message. Please try again or email directly.');
      });
  };

  return (
    <section id="contact" className="py-20 bg-mesh-light dark:bg-mesh-dark relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 rounded-full bg-secondary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-800 dark:text-white mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto mt-4 font-sans">
            Have an internship role, an interesting project, or simply want to say hello? Drop a message!
          </p>
        </div>

        {/* Contact Info & Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Panel: Contact info (Grid span 5) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <h3 className="text-2xl font-bold font-display text-slate-800 dark:text-white mb-2">
              Contact Information
            </h3>
            <p className="text-sm sm:text-base text-slate-550 dark:text-slate-400 leading-relaxed font-sans mb-4">
              Feel free to reach out through the contact form or use the channels listed below. I am actively checking my inbox and will respond as soon as possible.
            </p>

            {/* Direct Channels cards */}
            <div className="flex flex-col gap-4">
              {/* Location Card */}
              <div className="glass-card p-5 rounded-2xl flex items-center gap-4 shadow-sm hover:shadow-md transition-all border border-slate-200/50 dark:border-slate-800/50">
                <div className="p-3.5 bg-primary/10 rounded-xl">
                  <FiMapPin className="w-5 h-5 text-primary dark:text-accent" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Location</span>
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{contact.location}</span>
                </div>
              </div>

              {/* Email Card */}
              <a 
                href={`mailto:${contact.email}`}
                className="glass-card p-5 rounded-2xl flex items-center gap-4 shadow-sm hover:shadow-md transition-all border border-slate-200/50 dark:border-slate-800/50 group"
              >
                <div className="p-3.5 bg-red-500/10 rounded-xl group-hover:scale-105 transition-transform">
                  <FiMail className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Email</span>
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200 group-hover:underline break-all">{contact.email}</span>
                </div>
              </a>

              {/* Phone Card */}
              <a 
                href={`tel:${contact.phone}`}
                className="glass-card p-5 rounded-2xl flex items-center gap-4 shadow-sm hover:shadow-md transition-all border border-slate-200/50 dark:border-slate-800/50 group"
              >
                <div className="p-3.5 bg-emerald-500/10 rounded-xl group-hover:scale-105 transition-transform">
                  <FiPhone className="w-5 h-5 text-emerald-500" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Phone</span>
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200 group-hover:underline">{contact.phone}</span>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Panel: Form (Grid span 7) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass-card p-8 sm:p-10 rounded-3xl shadow-lg border border-slate-200/50 dark:border-slate-800/50 w-full"
          >
            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5">
              
              {/* Name field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`px-4 py-3 rounded-xl border ${
                    errors.name ? 'border-red-500 focus:ring-red-500/25' : 'border-slate-200 dark:border-slate-700 focus:border-primary dark:focus:border-accent'
                  } bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-primary/10 text-slate-850 dark:text-slate-100 text-sm`}
                  placeholder="John Doe"
                />
                {errors.name && (
                  <span className="text-xs text-red-500 font-semibold mt-1 flex items-center gap-1">
                    <FiAlertCircle className="w-3.5 h-3.5" /> {errors.name}
                  </span>
                )}
              </div>

              {/* Email field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`px-4 py-3 rounded-xl border ${
                    errors.email ? 'border-red-500 focus:ring-red-500/25' : 'border-slate-200 dark:border-slate-700 focus:border-primary dark:focus:border-accent'
                  } bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-primary/10 text-slate-850 dark:text-slate-100 text-sm`}
                  placeholder="johndoe@example.com"
                />
                {errors.email && (
                  <span className="text-xs text-red-500 font-semibold mt-1 flex items-center gap-1">
                    <FiAlertCircle className="w-3.5 h-3.5" /> {errors.email}
                  </span>
                )}
              </div>

              {/* Subject field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className={`px-4 py-3 rounded-xl border ${
                    errors.subject ? 'border-red-500 focus:ring-red-500/25' : 'border-slate-200 dark:border-slate-700 focus:border-primary dark:focus:border-accent'
                  } bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-primary/10 text-slate-850 dark:text-slate-100 text-sm`}
                  placeholder="Opportunity for Internship"
                />
                {errors.subject && (
                  <span className="text-xs text-red-500 font-semibold mt-1 flex items-center gap-1">
                    <FiAlertCircle className="w-3.5 h-3.5" /> {errors.subject}
                  </span>
                )}
              </div>

              {/* Message field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`px-4 py-3 rounded-xl border ${
                    errors.message ? 'border-red-500 focus:ring-red-500/25' : 'border-slate-200 dark:border-slate-700 focus:border-primary dark:focus:border-accent'
                  } bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-primary/10 text-slate-850 dark:text-slate-100 text-sm resize-none`}
                  placeholder="Write your message here..."
                />
                {errors.message && (
                  <span className="text-xs text-red-500 font-semibold mt-1 flex items-center gap-1">
                    <FiAlertCircle className="w-3.5 h-3.5" /> {errors.message}
                  </span>
                )}
              </div>

              {/* Feedback Alert Toast */}
              {submitStatus && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-xl flex items-start gap-2.5 text-xs sm:text-sm font-semibold border ${
                    submitStatus === 'success'
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                      : 'bg-red-500/10 text-red-500 border-red-500/20'
                  }`}
                >
                  {submitStatus === 'success' ? (
                    <FiCheckCircle className="w-5 h-5 flex-shrink-0 text-emerald-500" />
                  ) : (
                    <FiAlertCircle className="w-5 h-5 flex-shrink-0 text-red-500" />
                  )}
                  <span>{statusMessage}</span>
                </motion.div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={sending}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary hover:from-primary-dark hover:to-secondary-dark text-white font-bold transition-all disabled:opacity-75 disabled:cursor-not-allowed hover:scale-[1.01] shadow-lg shadow-primary/10 hover:shadow-primary/20"
              >
                {sending ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    Send Message <FiSend className="w-4 h-4" />
                  </>
                )}
              </button>

            </form>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
