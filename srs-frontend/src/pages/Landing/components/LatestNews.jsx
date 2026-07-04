import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, BookOpen, Trophy, Globe } from 'lucide-react';
import graduator from '../../../assets/graduator.jpg';
import geneiesStudent from '../../../assets/geneies student.jpg';
import studentGirl from '../../../assets/student girl.jpg';
import teacherWithStudent from '../../../assets/teacher with student.jpg';

export default function LatestNews() {
  const news = [
    {
      title: 'Annual Science Fair 2024 - Outstanding Results',
      description: 'Our students showcased innovative projects at the annual science fair, winning prizes in multiple categories.',
      date: 'June 15, 2024',
      author: 'Admin',
      category: 'Events',
      image: geneiesStudent,
    },
    {
      title: 'University Admission Results - Record Breaking Year',
      description: 'Congratulations to our graduating class with 98% university acceptance rate this year.',
      date: 'May 28, 2024',
      author: 'Principal',
      category: 'Achievements',
      image: graduator,
    },
    {
      title: 'New Computer Lab Inauguration',
      description: 'State-of-the-art computer lab opens with 50 new workstations for student learning.',
      date: 'April 10, 2024',
      author: 'IT Director',
      category: 'Facilities',
      image: teacherWithStudent,
    },
    {
      title: 'International Exchange Program Launched',
      description: 'New partnership with schools in Kenya and Uganda for student exchange programs.',
      date: 'March 5, 2024',
      author: 'Admin',
      category: 'Programs',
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
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, type: "spring", stiffness: 100 },
    },
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Events': return Calendar;
      case 'Achievements': return Trophy;
      case 'Facilities': return BookOpen;
      case 'Programs': return Globe;
      default: return BookOpen;
    }
  };

  return (
    <section id="news" className="py-24 bg-gradient-warm relative overflow-hidden">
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
            <span className="text-primary-500 font-semibold uppercase tracking-wider text-sm">Latest Updates</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary-500 mb-4">
            News & Announcements
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest happenings at our school
          </p>
        </motion.div>

        {/* News Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {news.map((item, idx) => {
            const Icon = getCategoryIcon(item.category);
            return (
              <motion.div
                key={idx}
                className="group bg-white rounded-2xl overflow-hidden shadow-glass hover:shadow-glass-lg transition-all duration-300 border border-gray-100 flex flex-col h-full"
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                {/* Image */}
                <div className="h-48 relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-500/30 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-accent-400/10 rounded-lg flex items-center justify-center">
                      <Icon size={16} className="text-accent-400" />
                    </div>
                    <span className="text-sm font-semibold text-accent-400 uppercase">{item.category}</span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-primary-500 mb-3 line-clamp-2 group-hover:text-accent-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
                    {item.description}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      {item.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <User size={14} />
                      {item.author}
                    </div>
                  </div>

                  {/* Read More */}
                  <motion.button
                    className="mt-4 flex items-center gap-2 text-accent-400 font-semibold text-sm hover:text-accent-300 transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    Read More <ArrowRight size={16} />
                  </motion.button>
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