import React from 'react';
import { motion } from 'framer-motion';

const Certifications = () => {
  const certifications = [
    {
      id: 1,
      title: 'Java Internship Certificate',
      issuer: 'BNMIT',
      date: '2025',
      description: 'Completed comprehensive Java programming course covering OOP concepts, data structures, and application development.'
    },
    {
      id: 2,
      title: 'Python Certificate',
      issuer: 'Infosys',
      date: '2024',
      description: 'Demonstrated proficiency in Python programming, including data analysis, automation, and web development.'
    },
    {
      id: 3,
      title: 'Full Stack Bootcamp',
      issuer: 'GFG',
      date: '2025',
      description: 'Intensive program covering both frontend and backend technologies for full-stack web development.'
    },
    {
      id: 4,
      title: 'Data Science Certificate',
      issuer: 'GFG',
      date: '2025',
      description: 'Gained knowledge in data analysis, machine learning, and statistical modeling using Python.'
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <section id="certifications" className="py-20 bg-gray-50 dark:bg-dark-light">
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={container}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={item}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Certifications
          </motion.h2>
          <motion.div 
            variants={item}
            className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8"
          ></motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certifications.map((cert) => (
            <motion.div
              key={cert.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={item}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-dark p-6 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold">{cert.title}</h3>
                <span className="px-2 py-1 bg-primary/10 text-primary text-sm rounded-full">
                  {cert.date}
                </span>
              </div>
              <p className="text-primary font-medium mb-3">{cert.issuer}</p>
              <p className="text-gray-600 dark:text-gray-300">
                {cert.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;