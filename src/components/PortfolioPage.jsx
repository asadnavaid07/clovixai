import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { ToastContainer, toast } from 'react-toastify';

import react from '../2ndpage/icons/react.svg';
import tailwind from '../2ndpage/icons/tailwind.svg';
import nextjs from '../2ndpage/icons/nextjs.svg';
import fastapi from '../2ndpage/icons/fastapi.svg';
import node from '../2ndpage/icons/nodejs.svg';
import mongo from '../2ndpage/icons/mongo.svg';
import link from '../2ndpage/icons/link.svg';
import chatIcon from '../2ndpage/chat.svg';
import linkedinIcon from '../2ndpage/linkedin.svg';

const projects = [
  {
    id: 1,
    name: 'ArtStay',
    category: 'Websites',
    description: 'A visually immersive hospitality website crafted for a premium art-inspired stay experience.',
    image: './artstay.png',
    technologies: ['React', 'Tailwind'],
    techIcons: [react, tailwind],
    link: 'https://artstay-frontend-asad.vercel.app/',
    features: ['Elegant UI/UX design', 'Smooth navigation', 'Art-inspired storytelling', 'Premium stay experience showcase'],
  },
  {
    id: 2,
    name: 'MedExel Academy',
    category: 'AI Solutions',
    description: "A complete end-to-end EdTech platform built for Pakistan's leading MDCAT preparation institute.",
    image: './medexel.png',
    technologies: ['Next.js', 'FastAPI'],
    techIcons: [nextjs, fastapi],
    link: 'https://medexel-fahad-navaid-work.vercel.app/',
    features: ['AI-powered automation', 'User management', 'Scalable platform', 'Next.js + FastAPI stack'],
  },
  {
    id: 3,
    name: 'Sufi Science Center',
    category: 'Websites',
    description: 'A full-featured e-commerce platform with Vendor and Admin Dashboards.',
    image: './sufi.jfif',
    technologies: ['React', 'Node.js', 'MongoDB'],
    techIcons: [react, node, mongo],
    link: 'https://sufisciencecenter.info',
    features: ['Vendor and Admin dashboards', 'Order tracking & analytics', 'User management system', 'Clean UI/UX'],
  },
  {
    id: 4,
    name: 'Clinic Management System',
    category: 'Apps',
    description: 'A scalable Clinic Management SaaS built to digitize healthcare operations.',
    image: './cms.webp',
    technologies: ['React', 'Node.js', 'MongoDB'],
    techIcons: [react, node, mongo],
    link: 'http://clinic-management-system-t4pq.vercel.app/',
    features: ['Centralized patient records', 'Appointment scheduling', 'Role-based access control', 'Intuitive interface'],
  },
  {
    id: 5,
    name: 'Amazon Author Partners',
    category: 'Websites',
    description: 'A conversion-focused corporate website for a professional Amazon publishing and author services company.',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop',
    technologies: ['Next.js', 'Tailwind'],
    techIcons: [nextjs, tailwind],
    link: 'https://www.amazonauthorpartners.com',
    features: ['Conversion-focused design', 'Clear presentation of services', 'Trust-building UI/UX', 'Global author targeting'],
  },
  {
    id: 6,
    name: 'Emperor Medical Billings',
    category: 'Websites',
    description: 'A responsive, professional marketing website for a U.S.-based medical billing company.',
    image: './billings.png',
    technologies: ['Next.js', 'Tailwind'],
    techIcons: [nextjs, tailwind],
    link: 'https://emperormedicalbillings.com',
    features: ['Responsive marketing site', 'Clear service presentation', 'U.S. healthcare focus', 'Fast performance'],
  },
  {
    id: 7,
    name: 'Emperor Book Publisher',
    category: 'Websites',
    description: 'A polished publishing agency website showcasing end-to-end book publishing solutions.',
    image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=800&h=600&fit=crop',
    technologies: ['Next.js', 'Tailwind'],
    techIcons: [nextjs, tailwind],
    link: 'https://www.emperorbookpublisher.com',
    features: ['End-to-end book publishing solutions', 'Clean and authoritative design', 'Guided author workflow', 'Brand credibility reinforcement'],
  },
  {
    id: 8,
    name: 'NSAF Clothing',
    category: 'Websites',
    description: 'A sleek, modern e-commerce website built for a growing fashion brand.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
    technologies: ['Next.js', 'Tailwind'],
    techIcons: [nextjs, tailwind],
    link: 'https://nsaf-collection.vercel.app',
    features: ['Seamless shopping experience', 'Smart product presentation', 'Fast performance', 'Modern and sleek UI'],
  },
];

const categories = ['All', 'Websites', 'Apps', 'AI Solutions'];

const ProjectCard = ({ project, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
              {project.name}
            </h3>
            <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium">
              {project.category}
            </span>
          </div>
        </div>
        <p className="text-gray-400 mb-4 leading-relaxed">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.techIcons.map((icon, idx) => (
            <img
              key={idx}
              src={icon}
              alt={project.technologies[idx]}
              className="w-6 h-6 opacity-70 hover:opacity-100 transition-opacity"
              title={project.technologies[idx]}
            />
          ))}
        </div>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg font-medium transition-all duration-300 group-hover:scale-105"
        >
          <img src={link} alt="Link" className="w-4 h-4" />
          View Project
        </a>
      </div>
    </motion.div>
  );
};

const PortfolioPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    
    // Show loading state
    setIsSubmitting(true);
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';

    const data = {
      name: formData.get('user_name'),
      email: formData.get('user_email'),
      message: formData.get('message'),
      _to: 'clovixai@gmail.com',
      _subject: 'New Contact Form Message from Clovix AI Website',
    };

    try {
      // Using Formspree (Free, no API key needed)
      // Replace 'YOUR_FORM_ID' with your actual Formspree form ID
      const response = await fetch('https://formspree.io/f/mwvpelza', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast.success('Message sent successfully! We will get back to you soon.', {
          autoClose: 5000,
        });
        form.reset();
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to send message');
      }
    } catch (error) {
      console.error('Error sending email:', error);
      toast.error('Failed to send message. Please contact us directly at clovixai@gmail.com', {
        autoClose: 7000,
      });
    } finally {
      setIsSubmitting(false);
      submitButton.disabled = false;
      submitButton.textContent = originalText;
    }
  };

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-gray-800">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
            >
              Our Portfolio
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-400 max-w-2xl mx-auto"
            >
              Explore our collection of innovative projects that showcase our expertise in web development, mobile apps, and AI solutions.
            </motion.p>
          </div>
        </section>

        {/* Filter Buttons */}
        <section className="px-4 sm:px-6 lg:px-8 mb-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/50'
                      : 'bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-800 border border-gray-700'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="px-4 sm:px-6 lg:px-8 pb-20">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredProjects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-3xl p-8 sm:p-12"
            >
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-full w-16 h-16 flex items-center justify-center shadow-lg">
                  <img src={chatIcon} alt="Chat" className="w-8 h-8" />
                </div>
              </div>
              <h2 className="text-center text-3xl font-bold text-white mb-2">
                Get In Touch
              </h2>
              <p className="text-center text-gray-400 text-sm mb-8">
                Whether it's feedback, a suggestion, or a potential collaboration — we're always open to hearing from you.
              </p>

              {/* Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <motion.a
                  href="mailto:clovixai@gmail.com"
                  className="flex items-center gap-3 p-4 bg-gray-900/50 rounded-lg border border-gray-700/50 hover:border-blue-500/50 transition-all group"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                    <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs">Email</div>
                    <div className="text-white font-medium text-sm">clovixai@gmail.com</div>
                  </div>
                </motion.a>

                <motion.a
                  href="tel:+923198220617"
                  className="flex items-center gap-3 p-4 bg-gray-900/50 rounded-lg border border-gray-700/50 hover:border-blue-500/50 transition-all group"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                    <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs">Phone</div>
                    <div className="text-white font-medium text-sm">+92 319 8220617</div>
                  </div>
                </motion.a>
              </div>

              <form onSubmit={sendEmail} id="contact-form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    name="user_name"
                    placeholder="Your Name"
                    className="w-full bg-gray-900/50 rounded-lg p-3 text-sm border border-gray-700 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition ease-in-out duration-300"
                    required
                  />
                  <input
                    type="email"
                    name="user_email"
                    placeholder="Your Email"
                    className="w-full bg-gray-900/50 rounded-lg p-3 text-sm border border-gray-700 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition ease-in-out duration-300"
                    required
                  />
                </div>
                <textarea
                  name="message"
                  id="messageInput"
                  maxLength={500}
                  placeholder="Got a thought? We'd love to hear it."
                  className="w-full bg-gray-900/50 rounded-lg p-4 text-sm resize-none border border-gray-700 h-32 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition ease-in-out duration-300 mb-4"
                  required
                />
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/60 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Send Message
                </button>
              </form>
              <ToastContainer />

              <div className="flex items-center my-6">
                <hr className="flex-grow border-gray-700" />
                <span className="mx-3 text-xs bg-gray-800 px-3 py-1 rounded-full text-gray-400 select-none">
                  Connect with us
                </span>
                <hr className="flex-grow border-gray-700" />
              </div>

              <div className="flex justify-center">
                <a
                  className="flex items-center justify-center gap-2 border border-gray-700 rounded-md px-6 py-3 hover:text-white hover:border-blue-500 transition"
                  href="https://www.linkedin.com/in/clovix-ai-250b813a3/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={linkedinIcon} className="w-5 h-5" alt="LinkedIn" />
                  <p>LinkedIn</p>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PortfolioPage;

