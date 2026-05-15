import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Twitter } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '80px' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <span style={{ color: 'var(--accent)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            MCA Student — Full-Stack Developer
          </span>
        </motion.div>
        
        <motion.h1 
          className="heading-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          Hi, I'm <br />
          <span className="text-gradient-accent">Guruprasad Jena.</span>
        </motion.h1>

        <motion.p 
          style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Full-stack developer focused on building scalable web applications using the MERN stack, Firebase, and modern frontend technologies.
        </motion.p>

        <motion.div 
          style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <a href="#projects" className="btn btn-primary">
            View My Work <ArrowRight size={20} />
          </a>
          <a href="#contact" className="btn btn-outline">
            Contact Me
          </a>
        </motion.div>

        <motion.div 
          style={{ display: 'flex', gap: '1.5rem', marginTop: '3rem' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          {[Github, Linkedin, Twitter].map((Icon, index) => (
            <a 
              key={index} 
              href="#" 
              style={{ color: 'var(--text-secondary)', transition: 'color 0.3s ease' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--accent)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
            >
              <Icon size={24} />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
