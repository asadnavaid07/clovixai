import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const stats = [
  { number: '50+', label: 'Projects Delivered' },
  { number: '100%', label: 'Client Satisfaction' },
  { number: '24/7', label: 'Support Available' },
  { number: '5+', label: 'Years Experience' },
];

const StatCard = ({ stat, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center"
    >
      <div className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent mb-2">
        {stat.number}
      </div>
      <div className="text-gray-400 text-lg">{stat.label}</div>
    </motion.div>
  );
};

const AboutSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            ref={sectionRef}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Why Choose Clovix AI?
            </h2>
            <p className="text-lg text-gray-400 mb-6 leading-relaxed">
              We're a team of passionate developers and AI specialists dedicated to helping businesses
              transform digitally. With expertise in modern web technologies, mobile development, and
              AI automation, we deliver solutions that not only meet your current needs but scale with
              your future growth.
            </p>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              Our approach combines cutting-edge technology with user-centric design, ensuring every
              project we deliver is both powerful and intuitive. From startups to enterprises, we've
              helped businesses across industries achieve their digital transformation goals.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="text-blue-500 text-xl mt-1">✓</div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Expert Team</h3>
                  <p className="text-gray-400">Experienced developers and designers working together</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-blue-500 text-xl mt-1">✓</div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Modern Stack</h3>
                  <p className="text-gray-400">Latest technologies and best practices</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-blue-500 text-xl mt-1">✓</div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Scalable Solutions</h3>
                  <p className="text-gray-400">Built to grow with your business</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <StatCard key={index} stat={stat} index={index} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

