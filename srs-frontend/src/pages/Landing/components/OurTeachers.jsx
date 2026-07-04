import React from 'react';
import { motion } from 'framer-motion';
import { Mail, GraduationCap } from 'lucide-react';
import { Linkedin, Twitter } from '../../../components/SocialIcons';
import teacherWithStudent from '../../../assets/teacher with student.jpg';
import geneiesStudent from '../../../assets/geneies student.jpg';
import studentGirl from '../../../assets/student girl.jpg';
import classroomImage from '../../../assets/image teacher teach.jpg';

export default function OurTeachers() {
  const teachers = [
    {
      name: 'Dr. Abebe Getnet',
      subject: 'Mathematics & Physics',
      experience: '15 years',
      education: 'PhD in Applied Mathematics',
      avatar: teacherWithStudent,
    },
    {
      name: 'Miss Almaz Desta',
      subject: 'English Language',
      experience: '12 years',
      education: 'MA in English Literature',
      avatar: geneiesStudent,
    },
    {
      name: 'Prof. Yohannes Tekle',
      subject: 'Chemistry & Biology',
      experience: '18 years',
      education: 'MSc in Chemical Engineering',
      avatar: studentGirl,
    },
    {
      name: 'Ms. Hirut Assefa',
      subject: 'History & Geography',
      experience: '10 years',
      education: 'MA in History',
      avatar: classroomImage,
    },
    {
      name: 'Mr. Girma Bekele',
      subject: 'Computer Science',
      experience: '8 years',
      education: 'BSc in Computer Science',
      avatar: geneiesStudent,
    },
    {
      name: 'Dr. Kebya Negash',
      subject: 'Economics & Business',
      experience: '14 years',
      education: 'PhD in Economics',
      avatar: teacherWithStudent,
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
    hidden: { opacity: 0, scale: 0.8, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.6, type: "spring", stiffness: 100 },
    },
  };

  return (
    <section id="teachers" className="py-24 bg-gradient-warm relative overflow-hidden">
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
            <span className="text-primary-500 font-semibold uppercase tracking-wider text-sm">Meet Our Team</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary-500 mb-4">
            Meet Our Educators
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experienced, passionate teachers committed to student success
          </p>
        </motion.div>

        {/* Teachers Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {teachers.map((teacher, idx) => (
            <motion.div
              key={idx}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-glass hover:shadow-glass-lg transition-all duration-300 border border-gray-100"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              {/* Avatar/Image */}
              <div className="h-64 relative overflow-hidden">
                <img
                  src={teacher.avatar}
                  alt={teacher.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-500 via-primary-500/40 to-transparent"></div>
                
                {/* Experience Badge */}
                <div className="absolute top-4 right-4 bg-accent-400 text-primary-500 px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                  {teacher.experience}
                </div>
              </div>

              {/* Info */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-primary-500 mb-2 group-hover:text-accent-400 transition-colors">
                  {teacher.name}
                </h3>
                <p className="text-accent-400 font-semibold mb-2">{teacher.subject}</p>
                <p className="text-gray-600 text-sm flex items-center justify-center gap-1 mb-4">
                  <GraduationCap size={16} />
                  {teacher.education}
                </p>

                {/* Social Icons */}
                <div className="flex justify-center gap-3">
                  {[Mail, Linkedin, Twitter].map((Icon, iconIdx) => (
                    <motion.button
                      key={iconIdx}
                      className="p-3 bg-primary-500/10 hover:bg-accent-400/20 rounded-xl transition-all"
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Icon size={18} className="text-primary-500" />
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent-400/30 rounded-2xl transition-all duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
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