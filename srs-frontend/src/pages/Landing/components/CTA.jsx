import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section id="cta" className="py-32 bg-primary-600 relative overflow-hidden font-sans">
      {/* Curved separator top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,40 350,0 600,30 C850,60 1050,20 1200,50 L1200,0 Z" fill="#FAF9F6"></path>
        </svg>
      </div>

      {/* Floating Shapes */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-32 h-32 bg-white/5 rounded-full blur-xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 6,
              delay: i * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-white mb-6"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Ready to Join Jireen Jimma High School?
        </motion.h2>

        <motion.p
          className="text-xl text-white/90 mb-12 max-w-2xl mx-auto font-medium"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Take the first step towards a bright academic future. Join thousands of
          successful students who have passed through our doors.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="inline-flex items-center justify-center gap-3 px-10 py-4 bg-accent-500 text-primary-900 font-bold rounded-xl hover:bg-accent-400 transition-all shadow-2xl"
            whileHover={{ scale: 1.05, boxShadow: "0 25px 50px rgba(244, 180, 0, 0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            Apply Today
            <ArrowRight size={20} />
          </motion.button>
          <motion.button
            className="inline-flex items-center justify-center gap-3 px-10 py-4 border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all backdrop-blur-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Schedule a Tour
          </motion.button>
        </motion.div>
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