import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, GraduationCap, Award, BookOpen, Users, HelpCircle } from 'lucide-react';

const heroVideo =
  'https://res.cloudinary.com/drdkujv3t/video/upload/v1783099685/Hailuo_Video_Animate_this_exact_image_witho_529495838842744832_cohmba.mp4';

export default function Hero() {
  const heroRef = useRef(null);

  return (
    <section 
      id="home" 
      ref={heroRef}
      className="relative pt-[120px] lg:pt-[150px] pb-20 lg:pb-32 overflow-visible bg-[#FAF9F6] font-sans z-0"
    >
      {/* Background Abstract Elements */}
      <div className="absolute inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-accent-100/50 rounded-full blur-3xl opacity-30"></div>
        {/* Dotted pattern top left */}
        <div className="absolute top-32 left-10 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #1F5E3B 1.5px, transparent 0)', backgroundSize: '20px 20px', width: '150px', height: '150px' }}></div>
        {/* Dotted pattern bottom center */}
        <div className="absolute bottom-20 left-1/3 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #1F5E3B 1.5px, transparent 0)', backgroundSize: '20px 20px', width: '200px', height: '100px' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[2px] bg-accent-500"></div>
              <span className="text-sm font-bold tracking-widest text-primary-700 uppercase">Jireen Jimma High School</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-extrabold leading-[1.1] mb-6 tracking-tight text-gray-900">
              Building Tomorrow's <span className="text-primary-600">Leaders</span> <br />
              Through Knowledge & Innovation
            </h1>

            <p className="text-lg text-gray-600 font-medium leading-relaxed mb-10">
              Providing a world-class learning environment, nurturing academic excellence, critical thinking, and character development in Ethiopia since 2006.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-10 text-gray-700 font-bold">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-primary-600 fill-primary-100" />
                <span>Academic Excellence</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-accent-500 fill-accent-50" />
                <span>Character Development</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-primary-600 fill-primary-100" />
                <span>STEM Focused</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a href="#contact" className="px-8 py-3.5 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/30 flex items-center gap-2 text-sm tracking-wide">
                APPLY NOW <ArrowRight size={16} />
              </a>
              <a href="#about" className="px-8 py-3.5 bg-white border-2 border-primary-600 text-primary-600 font-bold rounded-xl hover:bg-primary-50 transition-colors flex items-center gap-2 text-sm tracking-wide">
                EXPLORE CAMPUS <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>

          {/* Right Content - Hero Video */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-10"
          >
            {/* Background Primary Green Circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] lg:w-[450px] lg:h-[450px] rounded-full border-[8px] border-primary-500 z-0 opacity-10"></div>
            
            {/* Main Video */}
            <motion.div
              animate={{
                y: [0, -15, 0, 12, 0],
                x: [0, -8, 0, 10, 0],
                rotate: [0, -1.5, 0, 1.2, 0],
                scale: [1, 1.025, 1, 0.985, 1],
              }}
              transition={{
                duration: 8,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="relative z-10 w-full h-[500px] lg:h-[580px]"
            >
              <div className="relative w-full h-full overflow-hidden rounded-[42px] p-4 bg-white/8 shadow-2xl border border-white/10">
                <video
                  src={heroVideo}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover rounded-[32px]"
                />
              </div>
            </motion.div>

            {/* Floating Stats Badges - School Life themed */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-24 -left-6 lg:-left-12 bg-white px-6 py-4 rounded-2xl shadow-xl flex items-center gap-4 z-20 border border-gray-100"
            >
              <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center">
                <Users size={24} className="fill-primary-100" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-gray-900">1,250+</div>
                <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">Active Students</div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/3 -right-6 lg:-right-4 bg-white px-6 py-4 rounded-2xl shadow-xl flex items-center gap-4 z-20 border border-gray-100"
            >
              <div className="w-12 h-12 bg-accent-50 text-accent-600 rounded-xl flex items-center justify-center">
                <GraduationCap size={24} className="text-accent-500" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-gray-900">5,000+</div>
                <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">Alumni Network</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Overlapping Feature Strip - School values themed */}
      <div className="absolute -bottom-[45px] left-0 w-full z-30 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-premium border border-gray-100 p-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 lg:gap-4 divide-x divide-gray-100">
            
            <div className="flex flex-col xl:flex-row items-center justify-center gap-3 text-center xl:text-left px-2">
              <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                <Award size={22} className="text-primary-600" />
              </div>
              <div>
                <span className="font-bold text-sm text-gray-800 block">Academic Path</span>
                <span className="text-[10px] text-gray-500 font-bold block">Rigorous Curriculum</span>
              </div>
            </div>
            
            <div className="flex flex-col xl:flex-row items-center justify-center gap-3 text-center xl:text-left px-2">
              <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                <BookOpen size={22} className="text-primary-600" />
              </div>
              <div>
                <span className="font-bold text-sm text-gray-800 block">Expert Teachers</span>
                <span className="text-[10px] text-gray-500 font-bold block">Mentorship Driven</span>
              </div>
            </div>
            
            <div className="flex flex-col xl:flex-row items-center justify-center gap-3 text-center xl:text-left px-2">
              <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                <Users size={22} className="text-primary-600" />
              </div>
              <div>
                <span className="font-bold text-sm text-gray-800 block">Campus Life</span>
                <span className="text-[10px] text-gray-500 font-bold block">Holistic Activities</span>
              </div>
            </div>
            
            <div className="flex flex-col xl:flex-row items-center justify-center gap-3 text-center xl:text-left px-2">
              <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                <Award size={22} className="text-primary-600" />
              </div>
              <div>
                <span className="font-bold text-sm text-gray-800 block">Proven Success</span>
                <span className="text-[10px] text-gray-500 font-bold block">Elite University Prep</span>
              </div>
            </div>
            
            <div className="flex flex-col xl:flex-row items-center justify-center gap-3 text-center xl:text-left px-2 border-l-0 md:border-l">
              <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                <HelpCircle size={22} className="text-primary-600" />
              </div>
              <div>
                <span className="font-bold text-sm text-gray-800 block">Active Support</span>
                <span className="text-[10px] text-gray-500 font-bold block">Parent Engagement</span>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}