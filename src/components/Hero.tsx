import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Heart, Sparkles, Anchor, ArrowRight, Maximize2 } from 'lucide-react';
import Lightbox from './Lightbox';

const personalImages = [
  '/assets/aline_hero.jpg',
  '/assets/aline_1.jpg',
  '/assets/aline_2.jpg',
  '/assets/aline_3.jpg',
];

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const titles = [
    "AI Innovator",
    "Full Stack Engineer",
    "Java Developer",
    "Ecopreneur",
    "Founder of Sukura",
    "GLC AI Hackathon Winner"
  ];

  const [lightbox, setLightbox] = useState({ isOpen: false, src: '', alt: '' });

  const openLightbox = (src: string, alt: string) => {
    setLightbox({ isOpen: true, src, alt });
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const values = [
    { icon: <Anchor size={18} />, label: "God First" },
    { icon: <Heart size={18} />, label: "Love to Pray" },
    { icon: <Shield size={18} />, label: "Born Leader" },
    { icon: <Sparkles size={18} />, label: "Confident" },
  ];

  return (
    <section className="min-h-screen flex flex-col justify-center container mx-auto px-6 overflow-hidden relative">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-semibold mb-6 shadow-[0_0_15px_rgba(37,99,235,0.2)]"
          >
            <Sparkles size={14} className="text-accent-light" />
            <AnimatePresence mode="wait">
              <motion.span
                key={titles[titleIndex]}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
              >
                {titles[titleIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-4 leading-none">
            <span className="block mb-2 text-white">MUNEZERO</span>
            <span className="accent-gradient relative">
              ALINE
              <span className="absolute -right-16 md:-right-32 bottom-2 text-3xl md:text-5xl text-slate-500 font-normal italic opacity-50">(MAS)</span>
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 max-w-xl mb-6 font-display font-medium">
            "Building Africa’s Future with AI, Web & Full-Stack Innovation"
          </p>

          <p className="text-lg text-slate-400 max-w-xl mb-10 leading-relaxed">
            A purpose-driven Full Stack Engineer from Rwanda, committed to building technology that is clean, impactful, and centered on real human needs.
          </p>

          {/* Faith & Leadership Badges */}
          <div className="flex flex-wrap gap-4 mb-10">
            {values.map((v, i) => (
              <motion.div
                key={v.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.5 }}
                whileHover={{ scale: 1.05, borderColor: '#2563eb' }}
                className="flex items-center space-x-2 glass px-4 py-2 rounded-xl text-sm font-medium border-white/5 transition-all shadow-sm"
              >
                <span className="text-accent">{v.icon}</span>
                <span>{v.label}</span>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <button className="btn-primary flex items-center space-x-2 px-8 py-4">
              <span>Explore My Work</span>
              <ArrowRight size={18} />
            </button>
            <button className="btn-secondary px-8 py-4 border-white/10 hover:border-accent/50">Read My Journey</button>
          </div>
        </motion.div>

        {/* Spaced Mosaic - Organized Storytelling */}
        <div className="relative h-[650px] hidden lg:block">
          <div className="absolute inset-0 flex items-center justify-center">

            {/* The Visionary (Center - Most Prominent) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1 }}
              onClick={() => openLightbox(personalImages[0], "The Visionary - Munezero Aline")}
              className="relative z-30 w-72 h-96 rounded-2xl overflow-hidden glass border-2 border-accent/40 shadow-[0_0_50px_rgba(37,99,235,0.3)] group cursor-zoom-in"
            >
              <img src={personalImages[0]} alt="The Visionary" className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-700" />
              <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Maximize2 className="text-white" size={40} />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-primary to-transparent">
                <span className="text-accent font-bold tracking-widest text-[10px] uppercase block mb-1">Elite Engineer</span>
                <span className="text-white text-lg font-bold">The Visionary</span>
              </div>
            </motion.div>

            {/* Leading the Future (Right - Tilted Out) */}
            <motion.div
              initial={{ opacity: 0, x: 0 }}
              animate={{ opacity: 1, x: 200, y: -60, rotate: 6 }}
              whileHover={{ x: 220, rotate: 0, scale: 1.05 }}
              onClick={() => openLightbox(personalImages[1], "Leading the Future")}
              className="absolute z-20 w-56 h-72 rounded-2xl overflow-hidden glass border border-white/10 shadow-2xl group cursor-zoom-in"
            >
              <img src={personalImages[1]} alt="Leading the Future" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Maximize2 className="text-white" size={28} />
              </div>
              <div className="absolute bottom-4 left-4">
                <span className="text-white/90 text-xs font-semibold glass px-3 py-1 rounded-full border border-white/10">Leadership</span>
              </div>
            </motion.div>

            {/* Innovating for Impact (Left - Staggered Down) */}
            <motion.div
              initial={{ opacity: 0, x: 0 }}
              animate={{ opacity: 1, x: -220, y: 80, rotate: -6 }}
              whileHover={{ x: -240, rotate: 0, scale: 1.05 }}
              onClick={() => openLightbox(personalImages[2], "Innovating for Impact")}
              className="absolute z-10 w-56 h-72 rounded-2xl overflow-hidden glass border border-white/10 shadow-2xl group cursor-zoom-in"
            >
              <img src={personalImages[2]} alt="Innovation" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Maximize2 className="text-white" size={28} />
              </div>
              <div className="absolute bottom-4 left-4">
                <span className="text-white/90 text-xs font-semibold glass px-3 py-1 rounded-full border border-white/10">Innovation</span>
              </div>
            </motion.div>

            {/* Community & Purpose (Strategic Corner) */}
            <motion.div
              animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              onClick={() => openLightbox(personalImages[3], "Community & Purpose")}
              className="absolute z-0 top-10 -right-10 w-40 h-40 rounded-3xl border border-accent/20 p-1 overflow-hidden glass shadow-2xl group cursor-zoom-in"
            >
              <img src={personalImages[3]} alt="Purpose" className="w-full h-full object-cover rounded-2xl opacity-70 group-hover:opacity-100 transition-all" />
              <div className="absolute inset-0 flex items-end p-3">
                <span className="text-[10px] font-bold text-accent-light bg-primary/80 px-2 py-1 rounded">Community</span>
              </div>
            </motion.div>

          </div>

          {/* Glowing Ambient Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/10 blur-[150px] rounded-full -z-10" />
        </div>
      </div>
      <Lightbox
        isOpen={lightbox.isOpen}
        imageSrc={lightbox.src}
        imageAlt={lightbox.alt}
        onClose={() => setLightbox({ ...lightbox, isOpen: false })}
      />
    </section>
  );
};

export default Hero;
