import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const fallbackProjects = [
  {
    id: 1,
    title: "Sahayam",
    description: "Humanitarian Logistics & Coordination Platform. Developed a full-stack humanitarian assistance platform for donations, blood matching, and volunteer coordination.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Firebase"],
    link: "#",
    github: "#",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 2,
    title: "Aahaaram",
    description: "Decentralized Meal Pass System. Built a secure digital meal coupon verification system using HMAC-SHA256 signed QR codes.",
    tech: ["React.js", "Node.js", "HMAC-SHA256"],
    link: "#",
    github: "#",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1000"
  }
];

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => setProjects(data))
      .catch(err => {
        console.error("Failed to fetch projects, using fallback data");
        setProjects(fallbackProjects);
      });
  }, []);

  return (
    <section id="projects">
      <div className="container">
        <motion.h2 
          className="heading-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Featured <span className="text-gradient-accent">Work.</span>
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="glass"
              style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'var(--bg-color)', opacity: 0.2, zIndex: 1 }}></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
              </div>
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{project.title}</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flexGrow: 1 }}>{project.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {project.tech.map(tech => (
                    <span key={tech} style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', color: 'var(--accent)' }}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <a href={project.github} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.9rem' }}>
                    <Github size={16} /> Code
                  </a>
                  <a href={project.link} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.9rem' }}>
                    <ExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
