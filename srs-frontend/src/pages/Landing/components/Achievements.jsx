import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, GraduationCap, Globe, Users, BookOpen } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    {
      year: '2024',
      title: 'National Science Competition Winners',
      description: 'Our students secured top positions in the national science competition.',
      icon: Trophy,
    },
    {
      year: '2023',
      title: 'University Acceptance Rate',
      description: '98% of our graduates were accepted to top universities worldwide.',
      icon: GraduationCap,
    },
    {
      year: '2022',
      title: 'International Recognition',
      description: 'Awarded for excellence in STEM education by Ethiopian Ministry of Education.',
      icon: Award,
    },
    {
      year: '2021',
      title: 'Best Sports School',
      description: 'Recognized as the best sports school in the Oromia region.',
      icon: Trophy,
    },
    {
      year: '2020',
      title: 'Student Exchange Program',
      description: 'Launched international exchange programs with 5 countries.',
      icon: Globe,
    },
    {
      year: '2019',
      title: 'Academic Excellence Award',
      description: 'Received national award for outstanding academic results.',
      icon: BookOpen,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, type: "spring", stiffness: 100 },
    },
  };

  return (
    <section id="achievements" className="py-32 bg-white relative overflow-hidden font-sans">
      {/* Curved separator top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,40 350,0 600,30 C850,60 1050,20 1200,50 L1200,0 Z" fill="#FAF9F6"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <span className="text-sm font-bold tracking-widest text-primary-600 uppercase">OUR JOURNEY</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Achievements & Milestones
          </h2>
          <p className="text-xl text-gray-600">
            Years of excellence and remarkable accomplishments
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-1 bg-primary-600/20 rounded-full hidden md:block"></div>

          <motion.div
            className="space-y-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {achievements.map((achievement, idx) => {
              const Icon = achievement.icon;
              const isEven = idx % 2 === 0;
              
              return (
                <motion.div
                  key={idx}
                  className={`flex flex-col md:flex-row items-center gap-8 ${isEven ? 'md:flex-row-reverse' : ''}`}
                  variants={itemVariants}
                >
                  {/* Year Badge */}
                  <div className="relative z-10 w-20 h-20 bg-accent-500 rounded-full flex items-center justify-center shadow-lg flex-shrink-0">
                    <div className="text-2xl font-extrabold text-primary-900">{achievement.year}</div>
                  </div>

                  {/* Content Card */}
                  <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                    <motion.div
                      className="bg-warm/50 backdrop-blur-sm p-8 rounded-2xl shadow-sm border border-gray-100 max-w-xl"
                      whileHover={{ scale: 1.02, y: -5 }}
                    >
                      <div className={`flex items-start gap-4 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                        <div className="w-12 h-12 bg-primary-600/10 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Icon size={24} className="text-primary-600" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-3">
                            {achievement.title}
                          </h3>
                          <p className="text-gray-600 leading-relaxed">
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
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