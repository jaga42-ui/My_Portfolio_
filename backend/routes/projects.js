import express from 'express';

const router = express.Router();

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with real-time inventory management, payment gateway integration, and a modern admin dashboard.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    link: "#",
    github: "#",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 2,
    title: "AI Chat Application",
    description: "Real-time chat application featuring AI-powered auto-responses, sentiment analysis, and rich media sharing capabilities.",
    tech: ["Next.js", "Socket.io", "OpenAI API", "TailwindCSS"],
    link: "#",
    github: "#",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 3,
    title: "Crypto Dashboard",
    description: "A comprehensive cryptocurrency portfolio tracker with real-time price updates, interactive charts, and predictive analytics.",
    tech: ["Vue.js", "Express", "PostgreSQL", "WebSockets"],
    link: "#",
    github: "#",
    image: "https://images.unsplash.com/photo-1605792657660-596af9009e82?auto=format&fit=crop&q=80&w=1000"
  }
];

router.get('/', (req, res) => {
  res.json(projects);
});

export default router;
