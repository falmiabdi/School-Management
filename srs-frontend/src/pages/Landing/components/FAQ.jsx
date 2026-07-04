import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircleQuestion } from 'lucide-react';

const faqs = [
  {
    id: 1,
    question: 'What are the admission requirements for new students?',
    answer: 'Admissions are based on previous academic records, an entrance assessment, and a brief interview with the student and parents. Requirements vary slightly depending on the grade level.',
  },
  {
    id: 2,
    question: 'How do parents track their child\'s progress?',
    answer: 'Parents have exclusive access to our digital portal where they can monitor attendance, academic results, teacher feedback, and school announcements in real-time.',
  },
  {
    id: 3,
    question: 'What extracurricular activities are available?',
    answer: 'We offer a wide range of clubs including Robotics, Debate, Drama, Arts, and various sports teams (football, basketball, athletics). Students are encouraged to participate in at least one club.',
  },
  {
    id: 4,
    question: 'What is the teacher-to-student ratio?',
    answer: 'We maintain a low teacher-to-student ratio of 1:25 to ensure personalized attention, better classroom management, and effective learning experiences for every student.',
  },
  {
    id: 5,
    question: 'How is technology integrated into the curriculum?',
    answer: 'Classrooms are equipped with smart boards, and we have modern computer labs. We integrate digital literacy and coding into our curriculum starting from primary levels.',
  },
  {
    id: 6,
    question: 'Do you offer transportation services?',
    answer: 'Yes, we provide safe and reliable bus transportation covering most areas of Jimma City. Routes and fees are determined at the beginning of each academic year.',
  },
  {
    id: 7,
    question: 'What are the school timings?',
    answer: 'The regular school day runs from 8:00 AM to 3:30 PM, Monday through Friday. Extracurricular activities typically run from 3:30 PM to 4:30 PM.',
  },
  {
    id: 8,
    question: 'Are there scholarship opportunities?',
    answer: 'Yes, Jireen Jimma High School offers merit-based scholarships for outstanding students, as well as financial aid programs based on demonstrated need.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-32 bg-warm relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-[2px] bg-red-500"></div>
            <span className="text-sm font-bold tracking-widest text-primary-600 uppercase">HELP CENTER</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Find quick answers to common questions about our school, admissions, and programs.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={faq.id}
                className={`border border-gray-200 rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen ? 'bg-white shadow-md border-primary-500/20' : 'bg-white/50 hover:bg-white'
                }`}
                layout
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-2xl"
                >
                  <span className={`text-lg font-bold transition-colors duration-300 ${isOpen ? 'text-primary-600' : 'text-primary-900'}`}>
                    {faq.question}
                  </span>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isOpen ? 'bg-primary-100 text-primary-600 rotate-180' : 'bg-gray-100 text-gray-500'
                  }`}>
                    <ChevronDown size={18} />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-5 pt-1 text-gray-600 leading-relaxed border-t border-gray-100 mt-2">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-6 py-3 border-2 border-primary-900 text-primary-900 font-bold rounded-xl hover:bg-primary-900 hover:text-white transition-colors"
          >
            Contact Admissions
          </a>
        </motion.div>
      </div>
    </section>
  );
}
