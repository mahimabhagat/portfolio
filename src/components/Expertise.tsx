import React from 'react';
import { motion } from 'framer-motion';
import { Server, Database, Cloud, Shield, Activity, GitBranch } from 'lucide-react';

const expertiseAreas = [
  {
    icon: <Server size={24} />,
    title: 'Microservices Architecture',
    description: 'Designing decoupled, scalable services using NestJS and Node.js. Implementing circuit breakers, API gateways, and inter-service communication protocols like gRPC.'
  },
  {
    icon: <Activity size={24} />,
    title: 'Event-Driven Systems',
    description: 'Building highly resilient systems using Apache Kafka and RabbitMQ to handle asynchronous processing, real-time data streaming, and distributed state management.'
  },
  {
    icon: <Database size={24} />,
    title: 'Scalable Data Solutions',
    description: 'Expertise in database sharding, replication, and optimization. Utilizing Redis for caching strategies to drastically reduce latency and load on primary data stores.'
  },
  {
    icon: <Shield size={24} />,
    title: 'Security & Auth',
    description: 'Implementing robust authentication mechanisms (OAuth2, JWT, SSO) and ensuring enterprise-grade security protocols across API endpoints and internal communications.'
  },
  {
    icon: <Cloud size={24} />,
    title: 'Cloud Infrastructure',
    description: 'Deploying and orchestrating applications on AWS using Docker, ECS, and EKS. Implementing Infrastructure as Code for reliable and repeatable environments.'
  },
  {
    icon: <GitBranch size={24} />,
    title: 'CI/CD Automation',
    description: 'Constructing robust delivery pipelines with Jenkins and GitHub Actions. Automating testing, linting, and zero-downtime deployments for continuous integration.'
  }
];

const Expertise = () => {
  return (
    <section className="py-24 relative z-10 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand uppercase mb-3">Engineering Excellence</h2>
          <h3 className="text-3xl md:text-4xl font-bold tracking-tight max-w-2xl">
            Building systems designed for <span className="text-gradient">scale and reliability</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseAreas.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
            >
              {/* Animated background gradient */}
              <div className="absolute inset-x-0 -bottom-32 h-32 bg-brand/20 blur-3xl rounded-full group-hover:bg-brand/30 transition-all duration-500 pointer-events-none"></div>
              
              <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:bg-brand group-hover:border-brand transition-all duration-300">
                {area.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-3">{area.title}</h4>
              <p className="text-text-secondary leading-relaxed text-sm">
                {area.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
