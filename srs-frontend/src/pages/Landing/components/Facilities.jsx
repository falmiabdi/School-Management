import React from 'react';
import { motion } from 'framer-motion';
import { 
  Monitor, 
  Book, 
  Microscope, 
  Trophy, 
  Landmark, 
  Music, 
  Palette, 
  Bus 
} from 'lucide-react';
import teacherWithStudent from '../../../assets/teacher with student.jpg';
import geneiesStudent from '../../../assets/geneies student.jpg';
import studentGirl from '../../../assets/student girl.jpg';
import classroomImage from '../../../assets/image teacher teach.jpg';

export default function Facilities() {
  const facilities = [
    { 
      name: 'Computer Lab', 
      icon: Monitor,
      description: 'Modern computer lab with 50+ workstations and high-speed internet',
      image: geneiesStudent,
    },
    { 
      name: 'Library', 
      icon: Book,
      description: 'Extensive collection of books, journals, and digital resources',
      image: teacherWithStudent,
    },
    { 
      name: 'Science Lab', 
      icon: Microscope,
      description: 'Fully equipped labs for physics, chemistry, and biology',
      image: studentGirl,
    },
    { 
      name: 'Basketball Court', 
      icon: Trophy,
      description: 'Indoor and outdoor courts for competitive sports',
      image: classroomImage,
    },
    { 
      name: 'Football Field', 
      icon: Landmark,
      description: 'Well-maintained field for training and matches',
      image: geneiesStudent,
    },
    { 
      name: 'Music Room', 
      icon: Music,
      description: 'Dedicated space for musical practice and performances',
      image: teacherWithStudent,
    },
    { 
      name: 'Art Studio', 
      icon: Palette,
      description: 'Creative space for visual arts and crafts',
      image: studentGirl,
    },
    { 
      name: 'Transportation', 
      icon: Bus,
      description: 'Safe and reliable school transport services',
      image: classroomImage,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, type: "spring", stiffness: 100 },
    },
  };

  return (
    <section id="facilities" className="py-24 bg-gradient-warm relative overflow-hidden">
      {/* Curved separator top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,40 350,0 600,30 C850,60 1050,20 1200,50 L1200,0 Z" fill="#ffffff"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-block px-6 py-2 bg-primary-500/10 rounded-full mb-6">
            <span className="text-primary-500 font-semibold uppercase tracking-wider text-sm">Our Infrastructure</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary-500 mb-4">
            World-Class Facilities
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything students need for comprehensive development
          </p>
        </motion.div>

        {/* Facilities Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {facilities.map((facility, idx) => {
            const Icon = facility.icon;
            return (
              <motion.div
                key={idx}
                className="group relative overflow-hidden rounded-2xl shadow-glass hover:shadow-glass-lg transition-all duration-300 bg-white border border-gray-100"
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {/* Image Background */}
                <div className="h-32 relative overflow-hidden">
                  <img
                    src={facility.image}
                    alt={facility.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-primary-500/60 group-hover:bg-primary-500/70 transition-all"></div>
                </div>

                {/* Content */}
                <div className="p-5 text-center">
                  <div className="w-12 h-12 bg-accent-400/10 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-accent-400/20 transition-all">
                    <Icon size={24} className="text-accent-400" />
                  </div>
                  <h3 className="text-lg font-bold text-primary-500 mb-2 group-hover:text-accent-400 transition-colors">
                    {facility.name}
                  </h3>
                  <p className="text-gray-600 text-xs leading-relaxed line-clamp-2">
                    {facility.description}
                  </p>
                </div>

                {/* Hover Border */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent-400/30 rounded-2xl transition-all duration-300"></div>
              </motion.div>
            );
          })}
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