import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import chatIcon from '../2ndpage/chat.svg';
import linkedinIcon from '../2ndpage/linkedin.svg';

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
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
      // Step 1: Go to https://formspree.io and sign up (free)
      // Step 2: Create a new form and get your form ID
      // Step 3: Replace 'YOUR_FORM_ID' below with your actual Formspree form ID
      // Example: 'https://formspree.io/f/xpzgqkny'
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

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-3xl p-8 sm:p-12"
        >
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-full w-16 h-16 flex items-center justify-center shadow-lg">
              <img src={chatIcon} alt="Chat" className="w-8 h-8" />
            </div>
          </div>
          <h2 className="text-center text-3xl sm:text-4xl font-bold text-white mb-2">
            Get In Touch
          </h2>
          <p className="text-center text-gray-400 text-sm mb-8">
            Whether it's feedback, a suggestion, or a potential collaboration — we're always open to hearing from you.
          </p>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <motion.a
              href="mailto:clovixai@gmail.com"
              className="flex items-center gap-4 p-4 bg-gray-900/50 rounded-lg border border-gray-700/50 hover:border-blue-500/50 transition-all group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <div className="text-gray-400 text-sm">Email</div>
                <div className="text-white font-medium">clovixai@gmail.com</div>
              </div>
            </motion.a>

            <motion.a
              href="tel:+923198220617"
              className="flex items-center gap-4 p-4 bg-gray-900/50 rounded-lg border border-gray-700/50 hover:border-blue-500/50 transition-all group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <div className="text-gray-400 text-sm">Phone</div>
                <div className="text-white font-medium">+92 319 8220617</div>
              </div>
            </motion.a>
          </div>

          {/* Contact Form */}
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
              disabled={isSubmitting}
              className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/60 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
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
  );
};

export default ContactSection;
