import React from 'react';
import { motion } from 'framer-motion';
import {
  Trophy,
  MessageSquare,
  Lightbulb,
  Music,
  Palette,
  Heart,
  Bus,
  Book,
} from 'lucide-react';
import studentGirl from '../../../assets/student girl.jpg';
import geneiesStudent from '../../../assets/geneies student.jpg';
import teacherWithStudent from '../../../assets/teacher with student.jpg';
import graduator from '../../../assets/graduator.jpg';

export default function StudentLife() {
  const activities = [
    {
      name: 'Sports',
      icon: Trophy,
      description: 'Football, basketball, athletics and more competitive sports',
      image: studentGirl,
    },
    {
      name: 'Debate Club',
      icon: MessageSquare,
      description: 'Developing critical thinking through structured debates',
      image: geneiesStudent,
    },
    {
      name: 'STEM Club',
      icon: Lightbulb,
      description: 'Science, Technology, Engineering and Mathematics exploration',
      image: teacherWithStudent,
    },
    {
      name: 'Music',
      icon: Music,
      description: 'Vocal training, instruments and performance arts',
      image: geneiesStudent,
    },
    {
      name: 'Art',
      icon: Palette,
      description: 'Visual arts, crafts and creative expression',
      image: graduator,
    },
    {
      name: 'Community Service',
      icon: Heart,
      description: 'Giving back to the community through volunteer work',
      image: teacherWithStudent,
    },
    {
      name: 'Field Trips',
      icon: Bus,
      description: 'Educational excursions and cultural experiences',
      image: studentGirl,
    },
    {
      name: 'Library Club',
      icon: Book,
      description: 'Reading programs and literacy development',
      image: geneiesStudent,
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
    hidden: { opacity: 0, scale: 0.8, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.6, type: "spring", stiffness: 100 },
    },
  };

  return (
    <section id="student-life" className="py-24 bg-white relative overflow-hidden">
      {/* Curved separator top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,40 350,0 600,30 C850,60 1050,20 1200,50 L1200,0 Z" fill="#FAF9F6"></path>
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
          <div className="inline-block px-6 py-2 bg-accent-400/10 rounded-full mb-6">
            <span className="text-primary-500 font-semibold uppercase tracking-wider text-sm">Beyond Academics</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary-500 mb-4">
            Student Life
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Where learning meets fun and growth
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          className="columns-1 md:columns-2 lg:columns-4 gap-6 space-y-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {activities.map((activity, idx) => {
            const Icon = activity.icon;
            const heights = ['h-64', 'h-80', 'h-72', 'h-60', 'h-96', 'h-56', 'h-88', 'h-76'];
            
            return (
              <motion.div
                key={idx}
                className="group relative overflow-hidden rounded-2xl shadow-glass hover:shadow-glass-lg transition-all duration-300 bg-white break-inside-avoid"
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={activity.image}
                    alt={activity.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-500/80 via-primary-500/40 to-transparent"></div>
                </div>
                <div className="p-6">
                  <div className="w-12 h-12 bg-accent-400/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent-400/20 transition-all">
                    <Icon size={24} className="text-accent-400" />
                  </div>
                  <h3 className="text-xl font-bold text-primary-500 mb-2 group-hover:text-accent-400 transition-colors">
                    {activity.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {activity.description}
                  </p>
                </div>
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