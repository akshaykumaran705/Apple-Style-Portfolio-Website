import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import profileImage from '../guidelines/Akshay.jpg';
export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    "AI & Machine Learning",
    "Full-Stack Development",
    "Database Architecture",
    "Cloud Engineering",
    "Real-Time Systems",
    "LLM Integration"
  ];

  return (
    <section ref={ref} className="py-32 px-6 bg-neutral-50 dark:bg-neutral-950 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
  <div className="aspect-square rounded-3xl bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-neutral-800 dark:to-neutral-900 overflow-hidden shadow-2xl">
              <img src={profileImage} alt="Akshay Kumaran" className="w-full h-full object-cover" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-blue-500/10 dark:bg-blue-400/5 rounded-full blur-3xl" />
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="text-5xl md:text-6xl mb-8 text-black dark:text-white">
              About Me
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-6 leading-relaxed">
              I'm a Master's student in Applied Data Analytics at Boston University, specializing in AI-driven systems and full-stack development. 
            </p>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-8 leading-relaxed">
              My work focuses on building intelligent systems that bridge the gap between complex data and actionable insights—from real-time pipelines and LLM-powered agents to scalable cloud architectures.
            </p>

            {/* Skills badges */}
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="px-4 py-2 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-full text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors duration-300"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
