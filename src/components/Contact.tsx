import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Code, Globe, MessageSquare } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-5/12"
          >
            <h2 className="text-sm font-bold tracking-widest text-brand uppercase mb-3">Get In Touch</h2>
            <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Let's build something <span className="text-gradient">remarkable</span>.
            </h3>
            <p className="text-text-secondary text-lg mb-10 leading-relaxed">
              I'm currently open to new opportunities, whether it's a specialized consulting role or a full-time Senior Engineering position at an innovative company.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-brand/20 group-hover:border-brand/40 transition-all">
                  <Mail className="text-brand" size={20} />
                </div>
                <div>
                  <div className="text-sm text-text-secondary">Email</div>
                  <a href="mailto:hello@johndoe.com" className="text-white font-medium hover:text-brand transition-colors">hello@johndoe.com</a>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-brand/20 group-hover:border-brand/40 transition-all">
                  <Phone className="text-brand" size={20} />
                </div>
                <div>
                  <div className="text-sm text-text-secondary">Phone</div>
                  <a href="tel:+1234567890" className="text-white font-medium hover:text-brand transition-colors">+1 (234) 567-890</a>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-brand/20 group-hover:border-brand/40 transition-all">
                  <MapPin className="text-brand" size={20} />
                </div>
                <div>
                  <div className="text-sm text-text-secondary">Location</div>
                  <div className="text-white font-medium">San Francisco, CA (Remote Open)</div>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Code size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2] transition-all">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[#1DA1F2] hover:text-white hover:border-[#1DA1F2] transition-all">
                <MessageSquare size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-7/12"
          >
            <form className="glass-card p-8 md:p-10 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-text-secondary">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all"
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-text-secondary">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all"
                    placeholder="jane@company.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-text-secondary">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all"
                  placeholder="Senior Engineering Role Opportunity"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-text-secondary">Message</label>
                <textarea 
                  id="message" 
                  rows={5}
                  className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all resize-none"
                  placeholder="Tell me about the project or role..."
                ></textarea>
              </div>
              
              <button 
                type="button" 
                className="w-full bg-white text-black font-bold py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors"
              >
                Send Message
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
