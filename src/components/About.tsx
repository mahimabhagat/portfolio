import React from 'react';
import { motion } from 'framer-motion';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const About = () => {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <h2 className="text-sm font-bold tracking-widest text-brand uppercase mb-3">About Me</h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
              Engineering solutions for <span className="text-gradient">modern businesses</span>.
            </h3>
            <div className="space-y-4 text-text-secondary text-lg leading-relaxed">
              <p>
                I am a Senior Software Engineer specializing in backend infrastructure and full-stack development. Over the past 4+ years, I have built microservices architectures, engineered high-concurrency APIs, and deployed scalable applications to the cloud.
              </p>
              <p>
                My focus goes beyond code—I optimize for system performance, developer experience, and clear business impact. Whether it's reducing query latency, automating CI/CD pipelines, or constructing a polished frontend component architecture, I bring an engineering mindset to every challenge.
              </p>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                'Enterprise Backend Systems',
                'Microservices Architecture',
                'Cloud Deployment & DevOps',
                'Database Optimization',
                'Event-Driven Design',
                'Performance Engineering'
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand"></div>
                  <span className="text-sm font-medium text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 relative"
          >
            <div className="aspect-square max-w-md mx-auto relative rounded-3xl overflow-hidden glass-card p-2 group">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              {/* Lottie Animation instead of basic visual */}
              <div className="w-full h-full bg-surface rounded-2xl flex items-center justify-center overflow-hidden relative p-4">
                <div className="absolute w-[200%] h-[200%] rotate-45 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:40px_40px]"></div>
                <div className="relative w-full h-[300px] z-10 opacity-90 mix-blend-screen scale-110">
                  <DotLottieReact
                    src="https://lottie.host/801fd699-b1d6-4444-baa8-879e9538a8e3/qJpHT1zYvN.json"
                    loop
                    autoplay
                  />
                  {/* Fallback to stable url if previous fails */}
                  <div className="absolute inset-0 z-[-1]">
                    <DotLottieReact
                      src="https://assets3.lottiefiles.com/packages/lf20_UJNc2t.json"
                      loop
                      autoplay
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
