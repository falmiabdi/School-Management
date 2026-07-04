import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-20 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-[2px] bg-red-500"></div>
            <span className="text-sm font-bold tracking-widest text-primary-600 uppercase">CONTACT US</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600">
            Have questions? We'd love to hear from you. Reach out to our admissions team.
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
                value: 'Jimma City, Oromia, Ethiopia',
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
                  className="flex items-start gap-6 p-6 bg-warm rounded-[1.5rem] border border-gray-100 hover:shadow-md transition-shadow"
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm text-primary-500">
                    <Icon size={26} />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary-900 text-lg mb-1">{item.label}</h3>
                    <p className="text-gray-600 font-medium">{item.value}</p>
                  </div>
                </motion.div>
              );
            })}

            {/* Google Map Embedded iframe */}
            <motion.div
              className="h-[300px] rounded-[1.5rem] overflow-hidden shadow-md border border-gray-100 relative group"
              whileHover={{ scale: 1.02 }}
            >
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d126442.50293121545!2d36.75836477810336!3d7.674996489370155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x17ad02319c5c2fc7%3A0xc665123fc471d440!2sJimma!5e0!3m2!1sen!2set!4v1709653066355!5m2!1sen!2set" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 grayscale contrast-125 opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
              ></iframe>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            className="space-y-6 bg-warm p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            onSubmit={(e) => {
              e.preventDefault();
              // Prevent default submit
            }}
          >
            <h3 className="text-2xl font-bold text-primary-900 mb-8">Send us a Message</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {['Full Name', 'Email Address'].map((label, idx) => (
                <motion.div key={idx} className="group">
                  <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider group-focus-within:text-primary-500 transition-colors">
                    {label}
                  </label>
                  <input
                    type={label === 'Email Address' ? 'email' : 'text'}
                    placeholder={`Enter your ${label.toLowerCase().replace(' address', '')}`}
                    className="w-full px-5 py-4 border-2 border-white rounded-xl focus:outline-none focus:border-primary-500 transition-all bg-white shadow-sm font-medium text-primary-900"
                    required
                  />
                </motion.div>
              ))}
            </div>
            
            <motion.div className="group">
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider group-focus-within:text-primary-500 transition-colors">
                Subject
              </label>
              <input
                type="text"
                placeholder="How can we help?"
                className="w-full px-5 py-4 border-2 border-white rounded-xl focus:outline-none focus:border-primary-500 transition-all bg-white shadow-sm font-medium text-primary-900"
                required
              />
            </motion.div>

            <motion.div className="group">
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider group-focus-within:text-primary-500 transition-colors">
                Message
              </label>
              <textarea
                rows="5"
                placeholder="Your message..."
                className="w-full px-5 py-4 border-2 border-white rounded-xl focus:outline-none focus:border-primary-500 transition-all resize-none bg-white shadow-sm font-medium text-primary-900"
                required
              ></textarea>
            </motion.div>
            
            <motion.button
              type="submit"
              className="w-full px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-lg shadow-primary-500/20 transition-all flex items-center justify-center gap-3 mt-4 text-lg group overflow-hidden relative"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
              Send Message
              <Send size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
