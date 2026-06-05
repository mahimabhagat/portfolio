import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    text: "John's ability to architect complex backend systems is outstanding. He led the transition to microservices which drastically improved our application's performance and maintainability.",
    name: "Sarah Jenkins",
    role: "VP of Engineering",
    company: "Enterprise Solutions Inc."
  },
  {
    text: "Working with him was a game-changer for our team. His knowledge of cloud infrastructure and DevOps practices helped us cut our deployment times in half.",
    name: "Michael Chen",
    role: "Lead Architect",
    company: "TechFlow SaaS"
  },
  {
    text: "Not only does he write clean, scalable code, but he also possesses a product mindset. He always anticipates edge cases and ensures edge-to-edge system reliability.",
    name: "Emily Rodriguez",
    role: "Product Manager",
    company: "Innovex Digital"
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 relative z-10 bg-surface/30">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand uppercase mb-3">Endorsements</h2>
          <h3 className="text-3xl md:text-4xl font-bold tracking-tight">What Leadership Says</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 relative flex flex-col justify-between h-full group"
            >
              <Quote className="absolute top-6 right-6 text-white/5 w-16 h-16 transform rotate-12 group-hover:scale-110 group-hover:text-brand/10 transition-all duration-500" />
              
              <p className="text-text-secondary text-lg leading-relaxed relative z-10 mb-8 italic">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-4 relative z-10 mt-auto">
                <div className="w-12 h-12 rounded-full bg-brand/20 border-2 border-brand/50 flex items-center justify-center text-brand font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{testimonial.name}</h4>
                  <p className="text-xs text-text-secondary">{testimonial.role}, {testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
