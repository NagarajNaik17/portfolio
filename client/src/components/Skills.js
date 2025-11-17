import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skills = [
    { name: 'Python', level: 90 },
    { name: 'Java', level: 85 },
    { name: 'JavaScript', level: 80 },
    { name: 'React.js', level: 75 },
    { name: 'Node.js', level: 70 },
    { name: 'HTML/CSS', level: 85 },
    { name: 'MySQL', level: 75 },
    { name: 'Git & GitHub', level: 80 },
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
    <section id="skills" className="py-20">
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
            My Skills
          </motion.h2>
          <motion.div 
            variants={item}
            className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8"
          ></motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={item}
              className="bg-white dark:bg-dark p-6 rounded-xl shadow-lg"
            >
              <div className="flex justify-between mb-2">
                <span className="font-medium">{skill.name}</span>
                <span className="text-primary">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                <motion.div 
                  className="bg-gradient-to-r from-primary to-secondary h-2.5 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={container}
          className="mt-16"
        >
          <motion.h3 
            variants={item}
            className="text-2xl font-bold text-center mb-8"
          >
            Technologies & Tools
          </motion.h3>
          
          <div className="flex flex-wrap justify-center gap-4">
            {['Python', 'Java', 'C', 'HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Flask', 'Git', 'GitHub', 'MySQL', 'DSA', 'OOP'].map((tech, index) => (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ y: -5, scale: 1.05 }}
                className="px-4 py-2 bg-white dark:bg-dark border border-gray-200 dark:border-gray-700 rounded-full shadow-sm hover:shadow-md transition-all duration-300"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;