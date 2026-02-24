import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, Briefcase, GraduationCap, Star, Code2, Globe, Maximize2 } from 'lucide-react';
import Lightbox from '../components/Lightbox';

const JourneyStep = ({ year, title, company, description, icon: Icon, delay }: { year: string, title: string, company: string, description: string, icon: any, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, delay }}
    className="relative pl-12 pb-16 border-l-2 border-white/10 last:border-0"
  >
    <div className="absolute -left-[9px] top-0 p-2 bg-primary border-2 border-accent rounded-full text-accent shadow-[0_0_15px_rgba(37,99,235,0.3)]">
      <Icon size={16} />
    </div>

    <div className="glass p-8 rounded-3xl border-white/5 hover:border-accent/30 transition-all group">
      <span className="text-accent font-bold tracking-widest text-sm mb-2 block uppercase">{year}</span>
      <h3 className="text-2xl font-bold mb-1 text-white group-hover:text-accent-light transition-colors">{title}</h3>
      <p className="text-slate-400 font-medium mb-4 text-lg">{company}</p>
      <p className="text-slate-400 leading-relaxed italic border-l-2 border-white/10 pl-4">
        {description}
      </p>
    </div>
  </motion.div>
);

const Journey = () => {
  const [lightbox, setLightbox] = React.useState({ isOpen: false, src: '', alt: '' });

  const openLightbox = (src: string, alt: string) => {
    setLightbox({ isOpen: true, src, alt });
  };

  const steps = [
    {
      year: "2024 - Present",
      title: "Full Stack Innovation",
      company: "SheCanCode & Personal Projects",
      description: "Intensive focus on building impactful web solutions. Mastering React.js, TypeScript, and Node.js while developing the Sukura eco-store and advanced AI integrations.",
      icon: Code2
    },
    {
      year: "2024",
      title: "AI Hackathon Winner",
      company: "GLC-HP Competition",
      description: "Developed and presented a ground-breaking AI blind navigation system. Recognized for innovation that solves real human needs in the Rwandan community.",
      icon: Award
    },
    {
      year: "2023 - 2024",
      title: "AI Foundations & Logic",
      company: "SolveIt Africa",
      description: "Deep-dived into AI specialized training and algorithms. Strengthened problem-solving skills and learned to build technology from first principles.",
      icon: Star
    },
    {
      year: "2023",
      title: "Global AI Finalist",
      company: "Switzerland (ESI Kayonza Representative)",
      description: "Represented Rwandan youth in a global AI challenge. Secured 2nd place and gained international perspective on the future of tech.",
      icon: Globe
    },
    {
      year: "2022 - 2023",
      title: "Leadership & Media",
      company: "Cyber Hub / Media Club",
      description: "Facilitated discussions on tech education and led student initiatives. Developed the 'Born Leader' mindset and confidence in public speaking.",
      icon: Briefcase
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 container mx-auto">
      <div className="text-center mb-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-8xl font-bold mb-6"
        >
          My <span className="accent-gradient">Odyssey</span>
        </motion.h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-16">
          A chronical of technical mastery, leadership, and unwavering commitment to impact.
        </p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => openLightbox("/assets/aline_3.jpg", "Munezero Aline")}
          className="relative w-64 h-64 mx-auto mb-24 rounded-3xl border-4 border-accent/30 p-2 overflow-hidden bg-primary shadow-[0_0_60px_rgba(37,99,235,0.2)] group cursor-zoom-in"
        >
          <img src="/assets/aline_3.jpg" alt="Munezero Aline" className="w-full h-full object-cover rounded-2xl transition-transform group-hover:scale-110 duration-700" />
          <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Maximize2 className="text-white" size={32} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-accent/40 to-transparent" />
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto">
        {steps.map((step, i) => (
          <JourneyStep key={step.title} {...step} delay={i * 0.1} />
        ))}
      </div>

      <Lightbox
        isOpen={lightbox.isOpen}
        imageSrc={lightbox.src}
        imageAlt={lightbox.alt}
        onClose={() => setLightbox({ ...lightbox, isOpen: false })}
      />
    </div>
  );
};

export default Journey;
