import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  BookOpen,
  Microscope,
  Trophy,
  Shield,
  Globe,
} from 'lucide-react';
import teacherWithStudent from '../../../assets/teacher with student.jpg';
import geneiesStudent from '../../../assets/geneies student.jpg';
import studentGirl from '../../../assets/student girl.jpg';

export default function WhyChoose() {
  // Reduced to 6 premium features
  const features = [
    {
      icon: Users,
      title: 'Experienced Faculty',
      description: 'Highly qualified educators dedicated to student success and holistic development.',
      image: teacherWithStudent,
    },
    {
      icon: BookOpen,
      title: 'Modern Curriculum',
      description: 'Interactive, tech-enabled learning spaces that foster engagement and critical thinking.',
      image: geneiesStudent,
    },
    {
      icon: Microscope,
      title: 'Advanced Laboratories',
      description: 'State-of-the-art facilities for practical experimentation in sciences.',
      image: studentGirl,
    },
    {
      icon: Trophy,
      title: 'Sports & Athletics',
      description: 'Comprehensive athletic programs building teamwork, discipline, and champions.',
      image: geneiesStudent,
    },
    {
      icon: Shield,
      title: 'Character Building',
      description: 'Strong focus on moral education, discipline, and developing future leaders.',
      image: teacherWithStudent,
    },
    {
      icon: Globe,
      title: 'Global Perspective',
      description: 'International programs preparing students for a connected, dynamic world.',
      image: studentGirl,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, type: "spring", stiffness: 100 },
    },
  };

  return (
    <section id="why-choose" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-20 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-primary-500"></span>
            <span className="text-primary-500 font-bold uppercase tracking-wider text-xs">Why Choose Us</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-primary-900 mb-6">
            Excellence in Every Aspect of Education
          </h2>
          <p className="text-xl text-gray-600">
            We provide a comprehensive educational experience that prepares students not just for exams, but for life.
          </p>
        </motion.div>

        {/* Features Grid - Reduced to 3 columns */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                className="group relative overflow-hidden rounded-[2rem] bg-warm shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100"
                variants={itemVariants}
                whileHover={{ y: -10 }}
              >
                {/* Image Background & Overlay */}
                <div className="h-64 relative overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900 via-primary-900/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                  <motion.div
                    className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 border border-white/30"
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <Icon size={26} className="text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-3 tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-white/80 font-medium leading-relaxed opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}