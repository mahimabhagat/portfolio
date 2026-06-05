import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle } from 'lucide-react';

const certs = [
  { name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services' },
  { name: 'AWS Certified Developer – Associate', issuer: 'Amazon Web Services' },
  { name: 'Certified Kubernetes Administrator (CKA)', issuer: 'Cloud Native Computing Foundation' },
  { name: 'MongoDB Certified Developer', issuer: 'MongoDB' }
];

const Certifications = () => {
  return (
    <section className="py-20 relative z-10 bg-surface/50 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/3">
            <h2 className="text-sm font-bold tracking-widest text-brand uppercase mb-3">Continuous Learning</h2>
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Certifications</h3>
            <p className="text-text-secondary">
              Staying updated with the latest cloud architecture patterns, containerization strategies, and backend engineering methodologies.
            </p>
          </div>
          
          <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            {certs.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4 glass-card p-5 border-white/5 hover:border-brand/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-brand/10 border border-brand/20 flex items-center justify-center shrink-0">
                  <Award size={20} className="text-brand" />
                </div>
                <div>
                  <h4 className="font-semibold text-white leading-tight mb-1">{cert.name}</h4>
                  <p className="text-xs text-text-secondary flex items-center gap-1">
                    <CheckCircle size={12} className="text-green-500" />
                    Verified by {cert.issuer}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
