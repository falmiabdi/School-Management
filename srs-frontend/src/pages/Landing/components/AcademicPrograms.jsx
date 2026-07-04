import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, BookOpen, Layers, Milestone, School } from 'lucide-react';
import kgStudents from '../../../assets/Kg Students.webp';
import studentGirl from '../../../assets/student girl.jpg';
import geneiesStudent from '../../../assets/geneies student.jpg';
import graduator from '../../../assets/graduator.jpg';
import classroomImage from '../../../assets/image teacher teach.jpg';

const heroVideo =
  'https://res.cloudinary.com/drdkujv3t/video/upload/v1783099685/Hailuo_Video_Animate_this_exact_image_witho_529495838842744832_cohmba.mp4';

export default function AcademicPrograms() {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', name: 'All Departments' },
    { id: 'early', name: 'Early Childhood' },
    { id: 'general', name: 'General Education' },
    { id: 'advanced', name: 'Advanced & Prep' },
  ];

  const programs = [
    {
      id: 1,
      category: 'early',
      name: 'Kindergarten Program',
      level: 'Ages 3-6',
      icon: School,
      description: 'Foundational learning through structured play, creative discovery, and early social development. We foster curiosity in a safe environment.',
      image: kgStudents,
    },
    {
      id: 2,
      category: 'general',
      name: 'Primary School (Grades 1-6)',
      level: 'Grades 1-6',
      icon: BookOpen,
      description: 'Focusing on core academic skills in science, math, and literacy, alongside essential 21st-century skills and critical thinking.',
      image: studentGirl,
    },
    {
      id: 3,
      category: 'general',
      name: 'Junior Secondary (Grades 7-8)',
      level: 'Grades 7-8',
      icon: Layers,
      description: 'Preparing students for advanced subjects with a strong STEM focus, developing critical inquiry, logic, and self-expression.',
      image: geneiesStudent,
    },
    {
      id: 4,
      category: 'general',
      name: 'Senior Secondary (Grades 9-12)',
      level: 'Grades 9-12',
      icon: Milestone,
      description: 'Advanced studies with dedicated streams (Natural Science & Social Science) designed to prepare students for national entrance examinations.',
      video: heroVideo,
    },
    {
      id: 5,
      category: 'advanced',
      name: 'University Preparation',
      level: 'Grades 11-12',
      icon: School,
      description: 'Guidance and preparation classes for university entrance exams, international testing standards, and academic career path advising.',
      image: graduator,
    },
    {
      id: 6,
      category: 'advanced',
      name: 'Special Needs Education',
      level: 'Inclusive Support',
      icon: BookOpen,
      description: 'Tailored learning environments and individualized resources designed to support every student’s unique educational needs and success.',
      image: classroomImage,
    },
  ];

  const filteredPrograms = activeTab === 'all' 
    ? programs 
    : programs.filter(p => p.category === activeTab);

  return (
    <section id="academics" className="py-32 bg-[#FAF9F6] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-[2px] bg-accent-500"></div>
            <span className="text-sm font-bold tracking-widest text-primary-600 uppercase">ACADEMIC OFFERINGS</span>
          </div>
          <h2 className="text-4xl lg:text-[45px] font-extrabold text-gray-900 leading-tight">
            Educational Pathways
          </h2>
          <p className="text-gray-600 mt-4 text-lg font-medium">
            Comprehensive programs designed for every stage of development, nurturing academic excellence and character.
          </p>
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-6 py-3.5 text-sm font-bold rounded-xl transition-all duration-300 ${
                activeTab === cat.id
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/25'
                  : 'bg-white text-gray-700 border border-gray-100 hover:bg-gray-50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          <AnimatePresence mode="popLayout">
            {filteredPrograms.map((program) => {
              const Icon = program.icon;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={program.id}
                  className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-[0_4px_25px_rgba(0,0,0,0.02)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group relative"
                >
                  {/* Image and Level Badge */}
                  <div className="h-56 relative overflow-hidden">
                    {program.video ? (
                      <video
                        src={program.video}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img 
                        src={program.image} 
                        alt={program.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <div className="absolute top-4 left-4 bg-primary-600 text-white text-[11px] font-extrabold px-3 py-1.5 rounded-lg shadow-sm border border-primary-500">
                      {program.level}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-8 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Icon & Title */}
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center">
                          <Icon size={20} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors leading-tight">
                          {program.name}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="text-gray-600 text-sm leading-relaxed mb-6 font-medium">
                        {program.description}
                      </p>
                    </div>

                    {/* Explore Link */}
                    <div className="pt-4 border-t border-gray-100">
                      <a href="#contact" className="inline-flex items-center gap-2 text-sm font-bold text-primary-600 hover:text-accent-500 transition-colors group/link">
                        Explore Pathway
                        <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* View All Button */}
        <div className="text-center">
          <a href="#contact" className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/25 text-sm tracking-wide">
            ADMISSIONS INQUIRY <ArrowRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}