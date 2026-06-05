import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Frontend',
    skills: ['React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux', 'Framer Motion']
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'NestJS', 'REST APIs', 'GraphQL', 'WebSockets', 'gRPC']
  },
  {
    title: 'Databases',
    skills: ['MongoDB', 'PostgreSQL', 'MSSQL', 'Redis', 'Elasticsearch']
  },
  {
    title: 'Architecture',
    skills: ['Microservices', 'Event Driven', 'System Design', 'API Gateway', 'Distributed Systems']
  },
  {
    title: 'Cloud & DevOps',
    skills: ['AWS', 'Docker', 'Jenkins', 'GitHub Actions', 'Nginx', 'Linux', 'CI/CD Pipelines']
  },
  {
    title: 'Messaging & Caching',
    skills: ['Apache Kafka', 'RabbitMQ', 'Redis Pub/Sub', 'Background Jobs']
  }
];

const Skills = () => {
  return (
    <section id="expertise" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand uppercase mb-3">Technical Arsenal</h2>
          <h3 className="text-3xl md:text-4xl font-bold tracking-tight">Core Competencies</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 border-white/5 hover:border-brand/30 transition-colors duration-300"
            >
              <h4 className="text-xl font-semibold mb-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-brand">
                  {"<>"}
                </div>
                {category.title}
              </h4>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIndex) => (
                  <span
                    key={sIndex}
                    className="px-3 py-1 text-sm font-medium bg-white/5 border border-white/10 rounded-full hover:bg-brand/10 hover:border-brand/30 hover:text-white transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
