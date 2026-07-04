import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Calendar, Book, Users, ArrowRight } from 'lucide-react';

export default function AdmissionProcess() {
  const steps = [
    {
      step: 1,
      title: 'Apply Online',
      description: 'Complete the online application form with required documents',
      icon: FileText,
    },
    {
      step: 2,
      title: 'Interview',
      description: 'Student and parent interview with admissions team',
      icon: Calendar,
    },
    {
      step: 3,
      title: 'Registration',
      description: 'Submit required documents and pay registration fee',
      icon: Book,
    },
    {
      step: 4,
      title: 'Orientation',
      description: 'Welcome session and campus tour for new students',
      icon: Users,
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
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, type: "spring", stiffness: 100 },
    },
  };

  return (
    <section id="admissions" className="py-32 bg-white relative overflow-hidden font-sans">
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
            <span className="text-sm font-bold tracking-widest text-primary-600 uppercase">JOIN US</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Admission Process
          </h2>
          <p className="text-xl text-gray-600">
            Simple steps to become part of our learning community
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Connecting Line - Desktop */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-1 bg-primary-600/20"></div>

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                className="relative"
                variants={itemVariants}
              >
                <div className="bg-white rounded-[2rem] p-8 shadow-sm text-center h-full border border-gray-100 hover:shadow-xl transition-all duration-300">
                  {/* Step Number */}
                  <div className="w-20 h-20 bg-accent-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg relative">
                    <div className="text-3xl font-extrabold text-primary-900">{step.step}</div>
                    
                    {/* Icon on hover */}
                    <motion.div
                      className="absolute inset-0 bg-primary-600 rounded-full flex items-center justify-center"
                      initial={{ opacity: 0, scale: 0 }}
                      whileHover={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Icon size={28} className="text-accent-500" />
                    </motion.div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed font-medium">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="inline-flex items-center gap-3 px-10 py-4 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/25 text-sm tracking-wide"
            whileHover={{ scale: 1.05, boxShadow: "0 25px 50px rgba(31, 94, 59, 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            Start Application Process
            <ArrowRight size={20} />
          </motion.button>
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