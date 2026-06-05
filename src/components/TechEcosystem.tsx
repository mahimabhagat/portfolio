import React from 'react';
import { motion } from 'framer-motion';

const techRows = [
  ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'NestJS', 'GraphQL', 'Redux', 'Tailwind CSS'],
  ['MongoDB', 'PostgreSQL', 'Redis', 'Kafka', 'Docker', 'AWS', 'Jenkins', 'Linux', 'Flutter']
];

const TechEcosystem = () => {
  return (
    <section className="py-24 relative z-10 overflow-hidden border-y border-white/5">
      <div className="container mx-auto px-6 max-w-7xl mb-12 text-center">
        <h2 className="text-sm font-bold tracking-widest text-brand uppercase mb-3">Ecosystem</h2>
        <h3 className="text-3xl font-bold tracking-tight">Technologies I work with</h3>
      </div>

      <div className="flex flex-col gap-6 relative w-full left-0 right-0 py-10">
        {/* First Row */}
        <div className="flex overflow-hidden relative w-full group">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 30, repeat: Infinity }}
            className="flex gap-6 min-w-max hover:[animation-play-state:paused]"
          >
            {[...techRows[0], ...techRows[0]].map((tech, index) => (
              <div 
                key={index} 
                className="px-8 py-4 glass-card font-mono text-lg font-medium text-white/80 hover:text-white hover:border-brand/50 transition-colors whitespace-nowrap"
              >
                {tech}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Second Row (Reverse direction) */}
        <div className="flex overflow-hidden relative w-full group">
          <motion.div
            animate={{ x: ["-50%", "0%"] }}
            transition={{ ease: "linear", duration: 35, repeat: Infinity }}
            className="flex gap-6 min-w-max hover:[animation-play-state:paused]"
          >
            {[...techRows[1], ...techRows[1]].map((tech, index) => (
              <div 
                key={index} 
                className="px-8 py-4 glass-card font-mono text-lg font-medium text-white/80 hover:text-brand hover:border-brand/50 transition-colors whitespace-nowrap"
              >
                {tech}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Gradient Fades for edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent pointer-events-none z-10"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent pointer-events-none z-10"></div>
      </div>
    </section>
  );
};

export default TechEcosystem;
