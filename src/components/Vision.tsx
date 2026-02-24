import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Target, Globe, Lightbulb } from 'lucide-react';

const VisionCard = ({ icon, title, text, delay }: { icon: React.ReactNode, title: string, text: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay }}
    className="glass p-10 rounded-3xl border-white/5 relative group"
  >
    <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
      {React.cloneElement(icon as React.ReactElement, { size: 120 } as any)}
    </div>
    <div className="mb-6 text-accent p-4 bg-accent/10 rounded-2xl w-fit border border-accent/20">
      {icon}
    </div>
    <h3 className="text-3xl font-bold mb-4 text-white font-display">{title}</h3>
    <p className="text-slate-400 leading-relaxed text-lg">
      {text}
    </p>
  </motion.div>
);

const Vision = () => {
  return (
    <section className="py-24 container mx-auto px-6 relative">
      <div className="text-center mb-16">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-accent font-semibold tracking-widest uppercase text-sm mb-4 block"
        >
          My Manifesto
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          Vision for <span className="accent-gradient">Future</span>
        </motion.h2>
        <p className="text-xl text-slate-400 max-w-3xl mx-auto italic font-display">
          "Technology is more than tools; it's the bridge to a self-sufficient and thriving Africa."
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <VisionCard
          icon={<Globe size={32} />}
          title="AI for Rwanda"
          text="Transforming local sectors like education and agriculture through accessible, localized Artificial Intelligence that understands our context."
          delay={0.1}
        />
        <VisionCard
          icon={<Target size={32} />}
          title="Sustainability"
          text="Building through the lens of longevity. From environmental e-commerce (Sukura) to efficient agriculture (Chicken Coop)."
          delay={0.2}
        />
        <VisionCard
          icon={<Lightbulb size={32} />}
          title="Youth Empowerment"
          text="Mentoring the next generation of Rwandan youth to realize that they can build world-class technology from right here."
          delay={0.3}
        />
        <VisionCard
          icon={<Eye size={32} />}
          title="Human Centricity"
          text="Tech should never be cold. Every line of code I write is analyzed for its impact on real human lives and needs."
          delay={0.4}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="glass p-12 rounded-[2rem] border-white/10 text-center max-w-4xl mx-auto shadow-[0_0_50px_rgba(37,99,235,0.05)]"
      >
        <h3 className="text-2xl md:text-4xl font-bold mb-4 text-gradient">The "Unbelievable" Impact</h3>
        <p className="text-lg text-slate-300 leading-relaxed">
          I don't just build websites or apps. I build solutions that bring light where there was darkness—like my blind navigation system or agricultural automations. My dream is to see an Africa defined by its innovation, not its challenges.
        </p>
      </motion.div>
    </section>
  );
};

export default Vision;
