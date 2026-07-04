import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, GraduationCap, MapPin } from 'lucide-react';
import { Facebook, Twitter, Instagram, Linkedin } from '../../../components/SocialIcons';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'HOME', href: '#home' },
    { name: 'ABOUT', href: '#about' },
    { name: 'ACADEMICS', href: '#academics' },
    { name: 'CAMPUS LIFE', href: '#student-life' },
    { name: 'NEWS', href: '#news' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <header className="fixed w-full z-50 transition-all duration-500 font-sans">
      {/* Top Info Bar */}
      <div className="hidden lg:block w-full bg-[#081a10] text-gray-300 py-2.5 px-4 sm:px-6 lg:px-8 border-b border-[#1c3c28]">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[13px] font-medium">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 hover:text-accent-400 transition-colors cursor-pointer">
              <Phone size={14} className="text-accent-400" />
              <span>+251 116 192 000</span>
            </div>
            <div className="flex items-center gap-2 hover:text-accent-400 transition-colors cursor-pointer">
              <Mail size={14} className="text-accent-400" />
              <span>info@jireenjimma.edu.et</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <MapPin size={14} className="text-accent-400" />
              <span>Jimma City, Ethiopia</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 border-r border-[#1c3c28] pr-6">
              <span className="text-gray-400 mr-1">Follow Us:</span>
              <Facebook size={14} className="hover:text-accent-400 transition-colors cursor-pointer" />
              <Twitter size={14} className="hover:text-accent-400 transition-colors cursor-pointer" />
              <Linkedin size={14} className="hover:text-accent-400 transition-colors cursor-pointer" />
              <Instagram size={14} className="hover:text-accent-400 transition-colors cursor-pointer" />
            </div>
            <div className="flex items-center gap-2 hover:text-accent-400 transition-colors cursor-pointer">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              <Link to="/login" className="font-semibold">Portal Login</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className={`w-full bg-white transition-all duration-300 ${isScrolled ? 'shadow-md py-3' : 'py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center gap-4">
            
            {/* Logo */}
            <a href="#home" className="flex items-center flex-shrink-0 gap-3">
              <div className="bg-primary-600 text-white p-2.5 rounded-xl flex items-center justify-center shadow-lg border border-primary-500">
                <GraduationCap size={28} className="text-accent-400" />
              </div>
              <div>
                <span className="text-lg md:text-xl font-extrabold tracking-tight text-primary-950 block">
                  Jireen Jimma
                </span>
                <span className="text-[10px] md:text-xs font-bold tracking-widest text-accent-500 uppercase block -mt-1">
                  High School
                </span>
              </div>
            </a>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2 mx-auto">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="px-3.5 py-2 text-[13px] font-bold text-gray-800 hover:text-primary-600 transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </nav>

            {/* Right section - Portal button & Apply Button */}
            <div className="hidden lg:flex items-center gap-4 flex-shrink-0">
              <Link to="/login" className="px-5 py-2.5 text-sm font-bold text-primary-700 hover:bg-primary-50 rounded-xl transition-all">
                Sign In
              </Link>
              <a href="#contact" className="px-6 py-2.5 bg-accent-400 text-[#081a10] text-sm font-extrabold rounded-xl shadow-lg shadow-accent-400/20 hover:bg-accent-300 transition-colors flex items-center gap-2">
                APPLY NOW
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-primary-900 hover:text-primary-600 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="lg:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-lg"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="px-4 py-4 flex flex-col gap-2">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="px-4 py-3 text-sm font-bold text-gray-800 hover:text-primary-600 hover:bg-gray-50 rounded-lg block"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </a>
                ))}
                <div className="border-t border-gray-100 my-2 pt-4">
                  <Link to="/login" className="px-4 py-3 text-sm font-bold text-primary-600 flex items-center gap-2" onClick={() => setIsOpen(false)}>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    Portal Login
                  </Link>
                  <a href="#contact" className="mt-2 w-full px-4 py-3 bg-accent-400 text-primary-950 text-center font-bold rounded-lg block" onClick={() => setIsOpen(false)}>
                    APPLY NOW
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}