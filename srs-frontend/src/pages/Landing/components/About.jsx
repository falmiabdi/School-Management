import React from 'react';
import { motion } from 'framer-motion';
import { Target, Heart, Lightbulb, CheckCircle2, ArrowRight } from 'lucide-react';
import classroomImage from '../../../assets/image teacher teach.jpg';
import studentsImage from '../../../assets/student girl.jpg';

export default function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Side - Overlapping Images with Years Badge */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative flex items-center justify-center min-h-[400px] lg:min-h-[500px]"
          >
            {/* Main Background Image */}
            <div className="w-[70%] rounded-[2rem] overflow-hidden shadow-xl aspect-[4/3] mr-auto relative z-10 border-4 border-white">
              <img 
                src={classroomImage} 
                alt="Teacher leading classroom discussion" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Overlapping Foreground Image */}
            <div className="absolute right-0 bottom-0 w-[55%] rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/3] z-20 border-8 border-white">
              <img 
                src={studentsImage} 
                alt="Students studying and collaborating" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Circular Badge - Matches "18+ YEARS EXPERIENCE" */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -top-6 right-1/4 w-28 h-28 lg:w-32 lg:h-32 bg-white rounded-full shadow-2xl z-30 flex items-center justify-center border-4 border-primary-50 p-2"
            >
              <div className="w-full h-full bg-primary-50 rounded-full flex flex-col items-center justify-center text-center">
                <span className="text-xl lg:text-2xl font-extrabold text-primary-600 leading-none">18+</span>
                <span className="text-[9px] font-extrabold text-primary-950 tracking-wider uppercase mt-1">Years of<br/>Excellence</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-[2px] bg-accent-500"></div>
              <span className="text-sm font-bold tracking-widest text-primary-600 uppercase">About Our Institution</span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
              Empowering Minds, <br />
              <span className="text-accent-500">Shaping Futures.</span>
            </h2>

            <p className="text-gray-600 leading-relaxed font-medium">
              Since 2006, Jireen Jimma High School has been at the forefront of educational excellence in Ethiopia. We provide a nurturing environment where students develop intellectually, morally, and physically to become globally competitive leaders.
            </p>

            {/* Mission & Vision Grid */}
            <div className="space-y-5">
              {[
                {
                  title: 'Our Mission',
                  content: 'To provide holistic education that develops critical thinking, creativity, and character through innovative teaching methods.',
                  icon: Target,
                },
                {
                  title: 'Our Vision',
                  content: 'To be a beacon of academic excellence producing globally competitive leaders who contribute positively to society.',
                  icon: Lightbulb,
                },
                {
                  title: 'Core Values',
                  content: 'Integrity, Excellence, Inclusivity, Innovation, and Respect guide everything we do.',
                  icon: Heart,
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={idx} 
                    className="flex gap-4 p-5 bg-primary-50/50 rounded-2xl border border-primary-100/50 shadow-sm hover:shadow-md transition-all group"
                  >
                    <div className="w-12 h-12 bg-white text-primary-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary-600 group-hover:text-white transition-colors shadow-sm">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-primary-950 mb-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.content}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <a href="#academics" className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/30 text-sm tracking-wide">
                EXPLORE PATHWAYS <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}