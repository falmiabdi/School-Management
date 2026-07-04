import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhyChoose from './components/WhyChoose';
import AcademicPrograms from './components/AcademicPrograms';
import Facilities from './components/Facilities';
import Gallery from './components/Gallery';
import Achievements from './components/Achievements';
import OurTeachers from './components/OurTeachers';
import StudentLife from './components/StudentLife';
import LatestNews from './components/LatestNews';
import Testimonials from './components/Testimonials';
import AdmissionProcess from './components/AdmissionProcess';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Landing() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);

    // Show back-to-top button based on scroll
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="w-full overflow-x-hidden bg-warm font-sans text-gray-900 selection:bg-accent-400 selection:text-primary-900">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <WhyChoose />
        <AcademicPrograms />
        <Gallery />
        <Facilities />
        <Achievements />
        <OurTeachers />
        <StudentLife />
        <LatestNews />
        <Testimonials />
        <AdmissionProcess />
        <FAQ />
        <CTA />
        <Contact />
      </main>

      <Footer />

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 p-4 bg-primary-900 text-white rounded-full shadow-premium hover:bg-primary-800 transition-colors hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-primary-500/50 group"
            aria-label="Back to top"
          >
            <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}