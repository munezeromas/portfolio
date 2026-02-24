import React from 'react';
import { motion } from 'framer-motion';
import { Code2, ExternalLink, Github, Monitor, Smartphone, Cpu } from 'lucide-react';

const ProjectCard = ({ title, description, tech, impact, type, link, github }: { title: string, description: string, tech: string[], impact: string, type: 'web' | 'mobile' | 'ai', link?: string, github?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ y: -10 }}
    className="glass p-8 rounded-[2rem] border-white/5 relative group h-full flex flex-col"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-accent-light/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-[2rem]" />

    <div className="flex items-center justify-between mb-6">
      <div className="p-4 bg-primary rounded-2xl text-accent border border-accent/20 shadow-lg">
        {type === 'web' && <Monitor size={24} />}
        {type === 'mobile' && <Smartphone size={24} />}
        {type === 'ai' && <Cpu size={24} />}
      </div>
      <div className="flex space-x-2">
        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer" className="p-2 glass rounded-full hover:bg-accent/20 text-slate-300 hover:text-white transition-all">
            <Github size={18} />
          </a>
        )}
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="p-2 glass rounded-full hover:bg-accent-light/20 text-slate-300 hover:text-white transition-all">
            <ExternalLink size={18} />
          </a>
        )}
      </div>
    </div>

    <h3 className="text-2xl font-bold mb-3 text-white font-display uppercase tracking-tight">{title}</h3>
    <p className="text-slate-400 mb-6 text-sm leading-relaxed">{description}</p>

    <div className="mb-6 flex-grow">
      <h4 className="text-xs font-bold text-accent uppercase tracking-widest mb-3">Core Tech</h4>
      <div className="flex flex-wrap gap-2">
        {tech.map(t => (
          <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-slate-300">
            {t}
          </span>
        ))}
      </div>
    </div>

    <div className="pt-6 border-t border-white/5 mt-auto">
      <p className="text-xs text-accent-light font-semibold italic">Impact: {impact}</p>
    </div>
  </motion.div>
);

const Projects = () => {
  const highlightProjects = [
    {
      title: "Sukura Eco-Store",
      description: "A high-performance e-commerce platform dedicated to environmental sustainability. Features clean code architecture and optimized user flows.",
      tech: ["React.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
      impact: "Promoting green alternatives across Rwanda.",
      type: "web" as const,
      github: "https://github.com/munezeromas/sukura"
    },
    {
      title: "Blind Navigation AI",
      description: "An innovative AI system designed to help visually impaired individuals navigate their environment using real-time object detection and audio feedback.",
      tech: ["Python", "TensorFlow", "IoT Hub", "Raspberry Pi"],
      impact: "Hackathon Winner: Revolutionizing mobility for the disabled.",
      type: "ai" as const,
      github: "https://github.com/munezeromas/blind-nav"
    },
    {
      title: "Rwanda Chicken Coop",
      description: "Smart agricultural automation system for monitoring and managing chicken coops. Uses IoT sensors for temperature, humidity, and feed tracking.",
      tech: ["Java", "Spring Boot", "Arduino", "MySQL"],
      impact: "Empowering local farmers with data-driven poultry management.",
      type: "mobile" as const,
      github: "https://github.com/munezeromas/chicken-coop"
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 container mx-auto">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
        <div className="max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl md:text-8xl font-bold mb-6"
          >
            Elite <span className="accent-gradient">Projects</span>
          </motion.h1>
          <p className="text-xl text-slate-400">
            Building software that matters. Exploring the intersection of Full Stack engineering and social impact in Rwanda.
          </p>
        </div>
        <div className="pb-4">
          <a
            href="https://github.com/munezeromas"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-3 bg-white/5 border border-white/10 px-6 py-3 rounded-2xl hover:bg-white/10 transition-all font-medium"
          >
            <Github size={20} />
            <span>More on GitHub</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {highlightProjects.map((p, i) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="mt-24 p-12 glass rounded-[3rem] border-white/10 text-center"
      >
        <h2 className="text-3xl font-bold mb-4">Interested in a Collaboration?</h2>
        <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
          I'm always looking for projects that challenge the status quo and drive meaningful change through technology.
        </p>
        <button className="btn-primary">Let's Discuss Impact</button>
      </motion.div>
    </div>
  );
};

export default Projects;
