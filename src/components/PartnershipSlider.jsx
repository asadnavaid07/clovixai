import React from "react";
import { motion } from "framer-motion";

const partners = [
  { name: "TechFlow Solutions", logo: "./techflow.png" },
  { name: "CodeCraft Labs", logo: "./codecraft.png" },
  { name: "WebForge Pro", logo: "./webforge.png" },
  { name: "AppSphere Tech", logo: "./appsphere.png" },
  { name: "DevStream Solutions", logo: "./devstream.png" },
  { name: "ByteLabs Inc", logo: "./bytelabs.png" },
];

const PartnershipSlider = () => {
  return (
    <div className="py-6 sm:py-8">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-8 sm:mb-10"
      >
        <p className="text-gray-400 uppercase tracking-wider text-xs sm:text-sm mb-2">
          Trusted Partners
        </p>
        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
          Working with Industry Leaders
        </h3>
      </motion.div>

      {/* Fixed Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 sm:gap-8">
          {partners.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col items-center justify-center"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white flex items-center justify-center shadow-lg mb-3 p-3 hover:scale-110 transition-transform duration-300">
                <img
                  src={p.logo}
                  alt={p.name}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    const fallback = e.target.parentElement;
                    if (fallback) {
                      fallback.innerHTML = `<div class="text-blue-600 font-bold text-xl">${p.name.charAt(0)}</div>`;
                    }
                  }}
                />
              </div>
              <p className="text-xs sm:text-sm text-gray-300 font-medium text-center leading-tight">
                {p.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PartnershipSlider;
