import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Layout } from 'lucide-react';

const About = () => {
  const skills = [
    { name: 'Languages', icon: Code, desc: 'JavaScript (ES6+), Python, C++, SQL, HTML/CSS' },
    { name: 'Frontend', icon: Layout, desc: 'React.js, Tailwind CSS, Framer Motion' },
    { name: 'Backend', icon: Database, desc: 'Node.js, Express.js, Socket.io' },
    { name: 'Database & Cloud', icon: Database, desc: 'MongoDB, Firebase Realtime DB, Cloudinary, GCP' },
    { name: 'Tools & Security', icon: Code, desc: 'Git, GitHub, JWT, HMAC-SHA256, Vercel' },
  ];

  return (
    <section id="about">
      <div className="container">
        <motion.h2 
          className="heading-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          About <span className="text-gradient-accent">Me.</span>
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ color: 'var(--text-secondary)' }}
          >
            <p style={{ marginBottom: '1rem' }}>
              Hello! I'm Guruprasad Jena, an MCA student and full-stack developer based in Odisha, India. I am focused on building scalable web applications using the MERN stack, Firebase, and modern frontend technologies.
            </p>
            <p>
              I am experienced in developing real-time systems, secure authentication workflows, and user-focused interfaces with deployment experience on cloud platforms. Currently, I am exploring scalable MERN architectures, system design fundamentals, and real-time application engineering.
            </p>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {skills.map((skill, index) => (
              <motion.div 
                key={index}
                className="glass"
                style={{ padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div style={{ padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '12px', color: 'var(--accent)' }}>
                  <skill.icon size={24} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{skill.name}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{skill.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
