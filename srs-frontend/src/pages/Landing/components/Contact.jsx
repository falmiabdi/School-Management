import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-white relative overflow-hidden font-sans">
      {/* Curved separator top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,40 350,0 600,30 C850,60 1050,20 1200,50 L1200,0 Z" fill="#FAF9F6"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-20 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-[2px] bg-accent-500"></div>
            <span className="text-sm font-bold tracking-widest text-primary-600 uppercase">CONTACT US</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600">
            Have questions? We'd love to hear from you
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {[
              {
                icon: Phone,
                label: 'Phone',
                value: '+251 (0) 116 192 000',
              },
              {
                icon: Mail,
                label: 'Email',
                value: 'info@jireenjimma.edu.et',
              },
              {
                icon: MapPin,
                label: 'Address',
                value: 'Jimma City, Ethiopia',
              },
              {
                icon: Clock,
                label: 'Hours',
                value: 'Mon-Fri: 8:00 AM - 4:00 PM',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  className="flex items-start gap-4 p-6 bg-warm/30 rounded-2xl border border-gray-100"
                  whileHover={{ scale: 1.03, x: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="w-14 h-14 bg-white border border-gray-100 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Icon size={24} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{item.label}</h3>
                    <p className="text-gray-600 font-medium">{item.value}</p>
                  </div>
                </motion.div>
              );
            })}

            {/* Google Map Placeholder */}
            <motion.div
              className="h-72 bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl flex items-center justify-center text-white relative overflow-hidden shadow-premium"
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-center z-10">
                <MapPin size={48} className="mx-auto mb-3 text-accent-500" />
                <p className="font-bold text-lg">Interactive Map Location</p>
                <p className="text-white/70 mt-2">Jimma City, Ethiopia</p>
              </div>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-accent-500/10 to-transparent"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            className="space-y-6"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {['Full Name', 'Email Address', 'Subject'].map((label, idx) => (
                <motion.div key={idx} whileHover={{ scale: 1.02 }}>
                  <label className="block text-sm font-bold text-gray-900 mb-2 uppercase tracking-wider">
                    {label}
                  </label>
                  <input
                    type={label === 'Email' || label === 'Email Address' ? 'email' : 'text'}
                    placeholder={`Enter your ${label.toLowerCase().replace(' address', '').replace('full ', '')}`}
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-600 transition-all bg-white font-medium"
                  />
                </motion.div>
              ))}
            </div>
            <motion.div whileHover={{ scale: 1.02 }}>
              <label className="block text-sm font-bold text-gray-900 mb-2 uppercase tracking-wider">
                Message
              </label>
              <textarea
                rows="5"
                placeholder="Your message..."
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-600 transition-all resize-none bg-white font-medium"
              ></textarea>
            </motion.div>
            <motion.button
              type="submit"
              className="w-full px-8 py-4 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/25 inline-flex items-center justify-center gap-3 text-sm tracking-wide"
              whileHover={{ scale: 1.02, boxShadow: "0 25px 50px rgba(31, 94, 59, 0.3)" }}
              whileTap={{ scale: 0.98 }}
            >
              Send Message
              <Send size={20} />
            </motion.button>
          </motion.form>
        </div>
      </div>

      {/* Curved separator bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none rotate-180">
        <svg className="relative block w-full h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,40 350,0 600,30 C850,60 1050,20 1200,50 L1200,0 Z" fill="#FAF9F6"></path>
        </svg>
      </div>
    </section>
  );
}