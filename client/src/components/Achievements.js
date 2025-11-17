import React from 'react';
import { motion } from 'framer-motion';

const Achievements = () => {
  const achievements = [
    {
      id: 1,
      title: 'SprintX Hackathon Winner',
      description: 'Secured first place in the annual college hackathon competition with an innovative project.',
      icon: '🏆'
    },
    {
      id: 2,
      title: '400+ DSA Problems',
      description: 'Solved over 400 data structures and algorithms problems on various coding platforms.',
      icon: '💻'
    },
    {
      id: 3,
      title: 'LeetCode 100 Days Badge',
      description: 'Achieved the 100 Days Badge on LeetCode for consistent daily problem-solving.',
      icon: '🔥'
    },
    {
      id: 4,
      title: 'Top 10% in Class',
      description: 'Consistently ranked in the top 10% of my computer science engineering class.',
      icon: '🎓'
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
    <section id="achievements" className="py-20">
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
            Achievements
          </motion.h2>
          <motion.div 
            variants={item}
            className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8"
          ></motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement) => (
            <motion.div
              key={achievement.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={item}
              whileHover={{ y: -10, scale: 1.05 }}
              className="bg-white dark:bg-dark p-6 rounded-xl shadow-lg text-center transition-all duration-300 hover:shadow-xl"
            >
              <div className="text-4xl mb-4">{achievement.icon}</div>
              <h3 className="text-xl font-bold mb-2">{achievement.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">
                {achievement.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;