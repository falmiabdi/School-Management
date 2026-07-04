import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

// Import images
import kgStudents from '../../../assets/Kg Students.webp';
import geneiesStudent from '../../../assets/geneies student.jpg';
import gotToGraduation from '../../../assets/got to graduation.jpg';
import graduator from '../../../assets/graduator.jpg';
import heroImage from '../../../assets/hero.png';
import imageTeacherTeach from '../../../assets/image teacher teach.jpg';
import kgStudent2 from '../../../assets/kG student.jpg';
import moveToGoal from '../../../assets/move to goal.jpg';
import studentGirl from '../../../assets/student girl.jpg';
import teacherWithStudent from '../../../assets/teacher with student.jpg';

const galleryItems = [
  { id: 1, src: heroImage, category: 'Campus', title: 'Main Campus Building' },
  { id: 2, src: imageTeacherTeach, category: 'Academics', title: 'Interactive Classroom Session' },
  { id: 3, src: teacherWithStudent, category: 'Academics', title: 'One-on-one Mentorship' },
  { id: 4, src: gotToGraduation, category: 'Events', title: 'Graduation Day Joy' },
  { id: 5, src: graduator, category: 'Events', title: 'Celebrating Success' },
  { id: 6, src: geneiesStudent, category: 'Academics', title: 'Science Laboratory' },
  { id: 7, src: studentGirl, category: 'Campus', title: 'Student Life' },
  { id: 8, src: kgStudents, category: 'Early Years', title: 'Kindergarten Play Area' },
  { id: 9, src: kgStudent2, category: 'Early Years', title: 'Early Childhood Learning' },
  { id: 10, src: moveToGoal, category: 'Events', title: 'Sports Event' },
];

const categories = ['All', 'Academics', 'Campus', 'Events', 'Early Years'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredItems = activeCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-[2px] bg-red-500"></div>
            <span className="text-sm font-bold tracking-widest text-primary-600 uppercase">VISUAL TOUR</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Glimpses of Campus Life
          </h2>
          <p className="text-xl text-gray-600">
            Life, learning, and excellence at Jireen Jimma High School.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-primary-900 text-white shadow-lg'
                  : 'bg-warm text-gray-600 hover:bg-primary-50 hover:text-primary-900'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div 
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
          layout
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative group overflow-hidden rounded-3xl cursor-pointer break-inside-avoid shadow-sm hover:shadow-xl border border-gray-100"
                onClick={() => setSelectedImage(item)}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-primary-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md p-4 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110">
                    <ZoomIn size={24} />
                  </div>
                  <h3 className="text-white font-bold text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {item.title}
                  </h3>
                  <p className="text-white/70 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                    {item.category}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={24} />
            </motion.button>
            
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full h-full object-contain bg-black"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
                <h3 className="text-2xl font-bold">{selectedImage.title}</h3>
                <p className="text-white/70">{selectedImage.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
