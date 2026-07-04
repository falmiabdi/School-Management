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
    <section id="testimonials" className="py-32 bg-primary-600 relative overflow-hidden font-sans">
      {/* Curved separator top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,40 350,0 600,30 C850,60 1050,20 1200,50 L1200,0 Z" fill="#ffffff"></path>
        </svg>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-20 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-[2px] bg-accent-500"></div>
            <span className="text-sm font-bold tracking-widest text-accent-500 uppercase">TESTIMONIALS</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            What People Say
          </h2>
          <p className="text-xl text-white/80">
            Real stories from parents, students, and graduates
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="bg-white/5 backdrop-blur-sm rounded-[2rem] p-12 md:p-16 shadow-xl border border-white/10 relative overflow-hidden"
              initial={{ opacity: 0, x: 100, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -100, scale: 0.95 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
            >
              {/* Quote Icon */}
              <div className="absolute top-8 right-8 text-accent-500/10">
                <Quote size={80} />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6 relative z-10">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="fill-accent-500 text-accent-500"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-2xl md:text-3xl font-light text-white mb-8 leading-relaxed relative z-10">
                "{testimonials[current].text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-3xl border border-white/30">
                  {testimonials[current].avatar}
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">
                    {testimonials[current].name}
                  </h4>
                  <p className="text-white/70 text-sm flex items-center gap-1">
                    <span className="w-2 h-2 bg-accent-500 rounded-full"></span>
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
              className="p-4 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all border border-white/20"
              whileHover={{ scale: 1.1, backgroundColor: "rgba(244, 180, 0, 0.2)" }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft size={28} className="text-white" />
            </motion.button>
            <motion.button
              onClick={next}
              className="p-4 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all border border-white/20"
              whileHover={{ scale: 1.1, backgroundColor: "rgba(244, 180, 0, 0.2)" }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight size={28} className="text-white" />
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
                    ? 'w-12 h-3 bg-accent-500'
                    : 'w-3 h-3 bg-white/30 hover:bg-white/50'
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