import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    company: 'Enterprise Solutions Inc.',
    role: 'Senior Software Engineer',
    period: '2023 - Present',
    responsibilities: [
      'Architected and implemented a microservices-based backend handling 50k+ requests per minute.',
      'Led the migration from a monolithic architecture to Node.js/NestJS microservices.',
      'Optimized database queries in PostgreSQL, reducing average response times by 40%.'
    ],
    achievements: 'Improved system uptime to 99.99% and reduced infrastructure costs by 20% through optimized containerization.'
  },
  {
    company: 'TechFlow SaaS',
    role: 'Full Stack Engineer',
    period: '2021 - 2023',
    responsibilities: [
      'Developed real-time collaborative features using React.js, WebSockets, and Redis.',
      'Designed and deployed CI/CD pipelines using GitHub Actions and AWS ECS.',
      'Integrated Apache Kafka for event-driven processing of high-volume analytics data.'
    ],
    achievements: 'Delivered 3 major product modules ahead of schedule, directly contributing to a 30% increase in active users.'
  },
  {
    company: 'Innovex Digital',
    role: 'Backend Developer',
    period: '2019 - 2021',
    responsibilities: [
      'Built secure RESTful APIs using Express.js and MongoDB for enterprise clients.',
      'Implemented robust authentication and authorization systems (OAuth2, JWT).',
      'Automated daily data synchronized jobs, replacing manual processes.'
    ],
    achievements: 'Winner of internal "Code Quality" award for maintaining test coverage above 90%.'
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative z-10 bg-surface/30">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand uppercase mb-3">Career Journey</h2>
          <h3 className="text-3xl md:text-4xl font-bold tracking-tight">Professional Experience</h3>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-4 md:gap-8 items-start">
                {/* Timeline Line & Dot (Mobile/Desktop logic handled via CSS/Layout) */}
                <div className="hidden md:flex flex-col items-end pt-1 pr-6 relative w-full h-full">
                  <div className="text-sm text-text-secondary font-medium tracking-widest uppercase mb-1">
                    {exp.period}
                  </div>
                  <div className="text-brand font-semibold text-right">{exp.company}</div>
                  
                  {/* Desktop Timeline Dot & Line */}
                  <div className="absolute top-2 right-[-5px] w-3 h-3 rounded-full bg-brand shadow-[0_0_10px_rgba(59,130,246,0.6)] z-10"></div>
                  {index !== experiences.length - 1 && (
                    <div className="absolute top-4 right-[-1px] w-[2px] h-full bg-gradient-to-b from-brand/50 to-transparent"></div>
                  )}
                </div>

                {/* Mobile Timeline elements */}
                <div className="md:hidden absolute left-0 top-2 w-3 h-3 rounded-full bg-brand shadow-[0_0_10px_rgba(59,130,246,0.6)] z-10"></div>
                {index !== experiences.length - 1 && (
                  <div className="md:hidden absolute left-[5px] top-4 w-[2px] h-full bg-gradient-to-b from-brand/50 to-transparent"></div>
                )}
                
                <div className="md:col-span-3 glass-card p-6 md:p-8 relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-brand/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"></div>
                  
                  <div className="md:hidden mb-4">
                    <div className="text-sm text-brand font-bold mb-1 tracking-widest">{exp.period}</div>
                    <div className="text-lg font-semibold text-white">{exp.company}</div>
                  </div>

                  <h4 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                    <Briefcase size={24} className="text-brand hidden md:block" />
                    {exp.role}
                  </h4>
                  
                  <ul className="space-y-3 mb-6 text-text-secondary">
                    {exp.responsibilities.map((resp, rIndex) => (
                      <li key={rIndex} className="flex flex-col relative pl-5">
                         <span className="absolute left-0 top-2.5 w-1.5 h-1.5 rounded-full bg-white/20"></span>
                        {resp}
                      </li>
                    ))}
                  </ul>

                  <div className="p-4 rounded-lg bg-brand/5 border border-brand/10 inline-block w-full">
                    <div className="text-sm font-bold text-white mb-1 uppercase tracking-wider text-xs">Key Achievement</div>
                    <p className="text-brand/90 font-medium text-sm">
                      {exp.achievements}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
