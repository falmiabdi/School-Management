import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      text: "Jireen Jimma has transformed my child's academic performance. The teachers are incredibly supportive and the learning environment is outstanding.",
      name: 'Amara Abebe',
      role: 'Parent',
      avatar: '👩',
    },
    {
      text: 'The experience I gained here prepared me perfectly for university. The combination of academic excellence and character building is unique.',
      name: 'Dawit Solomon',
      role: 'Graduate',
      avatar: '👨‍🎓',
    },
    {
      text: "I've developed skills beyond just academics. The clubs, sports, and leadership programs have shaped who I am today.",
      name: 'Sarah Desta',
      role: 'Current Student',
      avatar: '👩‍🎓',
    },
    {
      text: 'As a parent, I appreciate how the school balances discipline with encouragement. My son looks forward to school every day.',
      name: 'Kemal Hassan',
      role: 'Parent',
      avatar: '👨',
    },
  ];

  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      {/* Curved separator top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,40 350,0 600,30 C850,60 1050,20 1200,50 L1200,0 Z" fill="#FAF9F6"></path>
        </svg>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-block px-6 py-2 bg-accent-400/10 rounded-full mb-6">
            <span className="text-primary-500 font-semibold uppercase tracking-wider text-sm">Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary-500 mb-4">
            What People Say
          </h2>
          <p className="text-xl text-gray-600">
            Real stories from parents, students, and graduates
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="bg-gradient-warm rounded-3xl p-12 md:p-16 shadow-glass-lg border border-gray-100 relative overflow-hidden"
              initial={{ opacity: 0, x: 100, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -100, scale: 0.95 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
            >
              {/* Quote Icon */}
              <div className="absolute top-8 right-8 text-accent-400/10">
                <Quote size={80} />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6 relative z-10">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="fill-accent-400 text-accent-400"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-2xl md:text-3xl font-light text-gray-700 mb-8 leading-relaxed relative z-10">
                "{testimonials[current].text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center text-3xl">
                  {testimonials[current].avatar}
                </div>
                <div>
                  <h4 className="font-bold text-primary-500 text-lg">
                    {testimonials[current].name}
                  </h4>
                  <p className="text-gray-600 text-sm flex items-center gap-1">
                    <span className="w-2 h-2 bg-accent-400 rounded-full"></span>
                    {testimonials[current].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center gap-6 mt-12">
            <motion.button
              onClick={prev}
              className="p-4 bg-white rounded-full shadow-glass hover:shadow-glass-lg transition-all border border-gray-100"
              whileHover={{ scale: 1.1, backgroundColor: "rgba(244, 180, 0, 0.1)" }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft size={28} className="text-primary-500" />
            </motion.button>
            <motion.button
              onClick={next}
              className="p-4 bg-white rounded-full shadow-glass hover:shadow-glass-lg transition-all border border-gray-100"
              whileHover={{ scale: 1.1, backgroundColor: "rgba(244, 180, 0, 0.1)" }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight size={28} className="text-primary-500" />
            </motion.button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, idx) => (
              <motion.button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`rounded-full transition-all duration-300 ${
                  idx === current
                    ? 'w-12 h-3 bg-accent-400'
                    : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
                }`}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>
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
