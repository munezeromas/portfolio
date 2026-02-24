import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Layout, Smartphone, Globe, Layers, Terminal, Cpu } from 'lucide-react';

const SkillCard = ({ icon, name, level, category }: { icon: React.ReactNode, name: string, level: string, category: string }) => (
  <motion.div
    whileHover={{ y: -10, scale: 1.02 }}
    className="glass p-6 rounded-2xl border-white/5 relative overflow-hidden group"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="flex items-center justify-between mb-4 relative z-10">
      <div className="p-3 bg-primary rounded-lg text-accent border border-accent/20">
        {icon}
      </div>
      <span className="text-xs font-semibold text-accent-light uppercase tracking-widest">{category}</span>
    </div>
    <h3 className="text-xl font-bold mb-2 text-white relative z-10">{name}</h3>
    <div className="h-2 bg-primary rounded-full overflow-hidden relative z-10">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: level }}
        transition={{ duration: 1, delay: 0.2 }}
        className="h-full bg-gradient-to-r from-accent to-accent-light"
      />
    </div>
  </motion.div>
);

const Skills3D = () => {
  const skills = [
    { name: "Full Stack (React/Node)", icon: <Layout />, level: "95%", category: "Lead" },
    { name: "Java / Spring Boot", icon: <Terminal />, level: "90%", category: "Backend" },
    { name: "AI & Innovation", icon: <Cpu />, level: "85%", category: "Core" },
    { name: "TypeScript / JS", icon: <Code2 />, level: "90%", category: "Logic" },
    { name: "Database Design", icon: <Database />, level: "88%", category: "Data" },
    { name: "Mobile (React Native)", icon: <Smartphone />, level: "80%", category: "App" },
    { name: "Cloud & Devops", icon: <Layers />, level: "75%", category: "Cloud" },
    { name: "Web Integration", icon: <Globe />, level: "92%", category: "Front" },
  ];

  return (
    <section id="skills" className="py-24 container mx-auto px-6">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          Technical <span className="accent-gradient">Mastery</span>
        </motion.h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          From complex backend architectures to fluid frontend experiences, building with the precision of a Full Stack Engineer.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skills.map((skill, index) => (
          <SkillCard
            key={skill.name}
            icon={skill.icon}
            name={skill.name}
            level={skill.level}
            category={skill.category}
          />
        ))}
      </div>

      {/* Floating 3D Elements Placeholder or interaction decorator */}
      <div className="mt-20 flex justify-center">
        <div className="glass px-8 py-4 rounded-full border-white/10 text-sm text-slate-300 animate-bounce">
          Scroll to explore the depth of my expertise
        </div>
      </div>
    </section>
  );
};

export default Skills3D;
