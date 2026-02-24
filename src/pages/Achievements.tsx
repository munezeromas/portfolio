import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Star, Medal, ExternalLink, Code2, Cpu, Maximize2 } from 'lucide-react';
import Lightbox from '../components/Lightbox';

const TrophyCard = ({ title, event, year, description, link }: { title: string, event: string, year: string, description: string, link?: string }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    whileHover={{ y: -10 }}
    className="glass p-8 rounded-3xl border-white/10 relative group flex flex-col items-center text-center"
  >
    <div className="mb-6 relative">
      <div className="absolute inset-0 bg-accent/20 blur-2xl rounded-full scale-150 animate-pulse" />
      <div className="relative p-6 bg-gradient-to-br from-accent to-accent-light rounded-full text-white shadow-[0_0_30px_rgba(37,99,235,0.4)]">
        <Trophy size={48} />
      </div>
    </div>

    <span className="text-accent font-bold tracking-widest text-sm mb-2 uppercase">{year}</span>
    <h3 className="text-2xl font-bold mb-2 text-white">{title}</h3>
    <p className="text-accent-light font-medium mb-4">{event}</p>
    <p className="text-slate-400 mb-6 text-sm flex-grow">{description}</p>

    {link && (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center space-x-2 text-sm text-accent hover:text-white transition-colors"
      >
        <span>View News Feature</span>
        <ExternalLink size={14} />
      </a>
    )}
  </motion.div>
);

const Achievements = () => {
  const [lightbox, React_useState] = React.useState({ isOpen: false, src: '', alt: '' });

  const openLightbox = (src: string, alt: string) => {
    React_useState({ isOpen: true, src, alt });
  };

  const trophies = [
    {
      title: "1st Place Winner",
      event: "GLC-HP AI Hackathon 2024",
      year: "2024",
      description: "Won prestigious first place for developing a blind navigation solution that uses AI to empower visually impaired individuals in Rwanda.",
      link: "https://kura.rw/innovation-inspired-by-disability-wins-prestigious-award/"
    },
    {
      title: "2nd Place Winner",
      event: "Global AI Competition (Switzerland)",
      year: "2023",
      description: "Represented Rwanda internationally and secured 2nd place in a high-stakes AI innovation challenge in Switzerland.",
      link: "https://igihe.com/amakuru/mu-mahanga/article/es-kayonza-yegukanye-umwanya-wa-bakiri-mu-marushanwa-ya-ai-mu-busuwisi"
    },
    {
      title: "Innovation Champion",
      event: "Business Innovation Contest",
      year: "2024",
      description: "Recognized for Sukura, an eco-friendly e-commerce initiative focused on environmental sustainability in the region.",
      link: ""
    }
  ];

  const certificates = [
    "Certified Java Full Stack Developer (SheCanCode)",
    "AI Foundations Specialist (SolveIt Africa)",
    "Cyber Hub Leadership Completion",
    "Social Entrepreneurship Award (Business Competition)"
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 container mx-auto">
      <div className="text-center mb-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-8xl font-bold mb-6"
        >
          Trophy <span className="accent-gradient">Room</span>
        </motion.h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          Honors and recognitions received for pushing the boundaries of technology and social impact.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
        {trophies.map((t, i) => (
          <TrophyCard key={t.event} {...t} />
        ))}
      </div>

      {/* Chapter 1: The Foundation - SheCanCode */}
      <div className="mb-20">
        <h2 className="text-3xl font-bold mb-8 flex items-center space-x-4">
          <Code2 className="text-accent" />
          <span>Milestone: Full Stack Mastering</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { title: "Best Performer (SheCanCode)", image: "/assets/WhatsApp Image 2026-01-15 at 2.41.03 AM (1).jpeg", desc: "Recognized for exceptional performance and technical leadership during the intensive SheCanCode bootcamp." },
            { title: "Full Stack Completion", image: "/assets/WhatsApp Image 2026-01-15 at 2.41.03 AM.jpeg", desc: "Successfully completed the rigorous Java & Web Development track, mastering modern software engineering." },
          ].map((cert, i) => (
            <motion.div
              key={i}
              className="glass p-6 rounded-3xl border-white/5 group hover:border-accent/30 transition-all"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6 border border-white/10 relative">
                <img src={cert.image} alt={cert.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">{cert.title}</h3>
              <p className="text-slate-400 text-sm">{cert.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Chapter 2: Impact & Innovation - Cyber Hub & SolveIt */}
      <div>
        <h2 className="text-3xl font-bold mb-8 flex items-center space-x-4">
          <Cpu className="text-accent" />
          <span>Milestone: Future-Tech & Security</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { title: "Cybersecurity & Ethical Hacking", image: "/assets/WhatsApp Image 2025-11-04 at 10.54.59 AM.jpeg", desc: "Specialized training with Cyber Hub, focusing on protecting digital infrastructure and ethical hacking practices." },
            { title: "AI Foundations Specialist", image: "/assets/WhatsApp Image 2025-11-04 at 10.54.59 AM (1).jpeg", desc: "Certified by SolveIt Africa for foundational excellence in Artificial Intelligence and logical problem-solving." },
          ].map((cert, i) => (
            <motion.div
              key={i}
              className="glass p-6 rounded-3xl border-white/5 group hover:border-accent/30 transition-all"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6 border border-white/10 relative">
                <img src={cert.image} alt={cert.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">{cert.title}</h3>
              <p className="text-slate-400 text-sm">{cert.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <Lightbox
        isOpen={lightbox.isOpen}
        imageSrc={lightbox.src}
        imageAlt={lightbox.alt}
        onClose={() => React_useState({ ...lightbox, isOpen: false })}
      />
    </div>
  );
};

export default Achievements;
