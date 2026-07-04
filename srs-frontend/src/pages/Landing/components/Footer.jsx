import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import { Facebook, Twitter, Linkedin, Instagram } from '../../../components/SocialIcons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Quick Links',
      links: [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Academics', href: '#academics' },
        { name: 'Admissions', href: '#admissions' },
        { name: 'Student Life', href: '#student-life' },
        { name: 'News', href: '#news' },
      ],
    },
    {
      title: 'Programs',
      links: [
        { name: 'Kindergarten', href: '#academics' },
        { name: 'Primary', href: '#academics' },
        { name: 'Junior Secondary', href: '#academics' },
        { name: 'Senior Secondary', href: '#academics' },
      ],
    },
    {
      title: 'Contact Info',
      links: [
        { name: '+251 (0) 116 192 000', href: '#', icon: Phone },
        { name: 'info@jireenjimma.edu.et', href: '#', icon: Mail },
        { name: 'Jimma City, Ethiopia', href: '#', icon: MapPin },
        { name: 'Mon-Fri: 8:00 AM - 4:00 PM', href: '#', icon: Clock },
      ],
    },
  ];

  const socialLinks = [
    { icon: Facebook, label: 'Facebook' },
    { icon: Twitter, label: 'Twitter' },
    { icon: Linkedin, label: 'LinkedIn' },
    { icon: Instagram, label: 'Instagram' },
  ];

  return (
    <footer className="bg-primary-500 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <motion.div 
              className="flex items-center gap-3 mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-12 h-12 bg-accent-400 rounded-xl flex items-center justify-center text-primary-500 font-bold text-xl">
                J
              </div>
              <div>
                <h3 className="font-bold text-xl">Jireen Jimma</h3>
                <p className="text-sm text-white/70">High School</p>
              </div>
            </motion.div>
            <p className="text-white/70 mb-6 leading-relaxed">
              Building tomorrow's leaders through knowledge, character, and innovation since 2006.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <motion.button
                    key={idx}
                    className="p-3 bg-white/10 hover:bg-accent-400 rounded-xl transition-all"
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    aria-label={social.label}
                  >
                    <Icon size={20} />
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, idx) => (
            <div key={idx}>
              <h4 className="font-bold mb-6 text-accent-400 text-lg">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIdx) => {
                  const Icon = link.icon;
                  return (
                    <li key={linkIdx}>
                      <a
                        href={link.href}
                        className="text-white/70 hover:text-accent-400 transition-colors text-sm flex items-center gap-2"
                      >
                        {Icon && <Icon size={16} />}
                        {link.name}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-white/10 pt-12 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="font-bold text-lg mb-2">Subscribe to Our Newsletter</h4>
              <p className="text-white/70 text-sm">
                Get updates about admissions, events, and news from our school community.
              </p>
            </div>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-xl text-primary-500 focus:outline-none text-base"
              />
              <motion.button
                className="px-8 py-4 bg-accent-400 text-primary-500 font-bold rounded-xl hover:bg-accent-300 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/70">
          <p>
            &copy; {currentYear} Jireen Jimma High School. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-accent-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-accent-400 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}