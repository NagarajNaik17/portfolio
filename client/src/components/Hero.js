import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import profileImage from './profile.jpeg'; // Assuming profile.jpeg is in the same directory as Hero.js

const Hero = () => {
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

  const letterVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.05, // Adjusted delay for smoother effect
        duration: 0.3
      }
    })
  };

  const name = "NAGARAJ NAIK";
  const letters = name.split("");

  return (
    <section id="hero" className="min-h-screen flex items-center pt-16 pb-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={container}
            className="text-center lg:text-left"
          >
            <motion.h1
              variants={item}
              className="text-4xl md:text-6xl font-bold mb-1 py-1 leading-tight" // Added leading-tight for line height adjustment
            >
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent inline-block">
                {letters.map((letter, i) => (
                  <motion.span
                    key={i}
                    variants={letterVariants}
                    initial="hidden"
                    animate="visible"
                    custom={i}
                    className="inline-block" // Ensure each letter is an inline-block for proper spacing and animation
                  >
                    {letter === ' ' ? '\u00A0' : letter} {/* Handle spaces correctly */}
                  </motion.span>
                ))}
              </span>
            </motion.h1>
            
            <motion.h2
              variants={item}
              className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-6"
            >
              Computer Science Engineering Student
            </motion.h2>
            
            <motion.p
              variants={item}
              className="text-lg text-gray-500 dark:text-gray-400 mb-8 max-w-2xl"
            >
              Enthusiastic Computer Science Engineering student with experience in Python, Java,
              MySQL, React.js, Node.js, JavaScript, DSA, and OOP.
            </motion.p>
            
            <motion.div
              variants={item}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link
                to="contact"
                smooth={true}
                duration={500}
                className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-medium cursor-pointer text-center hover:opacity-90 transition-opacity"
              >
                Get In Touch
              </Link>
              <a
                href="/resume.pdf" // Correct path if resume.pdf is in the public folder
                className="px-8 py-3 border-2 border-primary text-primary dark:text-white dark:border-white rounded-full font-medium text-center hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-dark transition-colors"
                download // This will prompt a download
              >
                Download Resume
              </a>
            </motion.div>
            
            <motion.div
              variants={item}
              className="flex justify-center lg:justify-start mt-8 space-x-6"
            >
              <a href="https://linkedin.com/in/nagarajnaik17/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a href="https://github.com/NagarajNaik17" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="https://leetcode.com/u/nagaraj__naik" target="_blank" rel="noopener noreferrer">
                <img src="https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png"
                    className="w-6 h-6" alt="LeetCode" />
              </a>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1 }} // Delay to sync with name animation
            className="relative mx-auto"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full animate-spin-slow opacity-20"></div>
              <motion.img
                src={profileImage} // This will now correctly use the imported image
                alt="Profile"
                className="absolute inset-4 rounded-full object-cover w-full h-full border-2 border-white dark:border-dark shadow-lg"
                initial={{ opacity: 0, rotateY: -180 }}
                animate={{ opacity: 1, rotateY: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;