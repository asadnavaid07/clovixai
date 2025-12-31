import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PartnershipSlider from './PartnershipSlider';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 pb-8">
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center z-10 mb-8 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-blue-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Clovix AI
            </motion.h1>
          </motion.div>

          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-3 sm:mb-4 font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            We help businesses digitally transform with AI
          </motion.p>

          <motion.p
            className="text-sm sm:text-base md:text-lg text-gray-400 mb-6 sm:mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            We build websites, apps, and AI automation solutions that scale with your business
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Link
              to="/portfolio"
              className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold text-base sm:text-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/60 hover:scale-105"
            >
              View Our Work
            </Link>
            <a
              href="#contact"
              className="px-6 sm:px-8 py-3 sm:py-4 bg-transparent border-2 border-blue-500 text-blue-400 rounded-lg font-semibold text-base sm:text-lg hover:bg-blue-500/10 transition-all duration-300 hover:scale-105"
            >
              Get Started
            </a>
          </motion.div>
        </div>
        
        <PartnershipSlider />
      </div>
    </section>
  );
};

export default HeroSection;

