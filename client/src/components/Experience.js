import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const [loading, setLoading] = useState(true);
  const [experiences, setExperiences] = useState([]);

  const experienceData = [
    {
      id: 1,
      company: 'Version1',
      position: 'Intern',
      duration: 'Sept 2025 – Jan 2026',
      description: 'Worked on full-stack development projects using React.js and Node.js. Gained hands-on experience in building scalable web applications and RESTful APIs.'
    }
  ];

  useEffect(() => {
    // Simulate API call
    const fetchExperiences = async () => {
      setLoading(true);
      try {
        // In a real implementation, we would fetch from an API
        setTimeout(() => {
          setExperiences(experienceData);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching experiences:', error);
        setExperiences(experienceData);
        setLoading(false);
      }
    };

    fetchExperiences();
  }, []);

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

  // Skeleton loader component
  const ExperienceSkeleton = () => (
    <div className="flex animate-pulse">
      <div className="flex flex-col items-center mr-4">
        <div className="w-3 h-3 bg-gray-200 dark:bg-gray-700 rounded-full mb-1"></div>
        <div className="w-0.5 h-full bg-gray-200 dark:bg-gray-700"></div>
      </div>
      <div className="flex-1 pb-8">
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-2"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-4"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
      </div>
    </div>
  );

  return (
    <section id="experience" className="py-20">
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
            Experience
          </motion.h2>
          <motion.div 
            variants={item}
            className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8"
          ></motion.div>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {loading ? (
            Array.from({ length: 2 }).map((_, index) => (
              <ExperienceSkeleton key={index} />
            ))
          ) : (
            experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={item}
                className="flex"
              >
                <div className="flex flex-col items-center mr-4">
                  <div className="w-3 h-3 bg-primary rounded-full mb-1"></div>
                  <div className="w-0.5 h-full bg-gray-200 dark:bg-gray-700"></div>
                </div>
                <div className="flex-1 pb-8">
                  <h3 className="text-xl font-bold">{exp.position}</h3>
                  <p className="text-primary font-medium">{exp.company}</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">{exp.duration}</p>
                  <p className="text-gray-600 dark:text-gray-300">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))
          )}
          {!loading && (
            <div className="flex">
              <div className="flex flex-col items-center mr-4">
                <div className="w-3 h-3 bg-primary rounded-full mb-1"></div>
              </div>
              <div className="flex-1"></div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Experience;