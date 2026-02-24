import React from 'react';
import { motion } from 'framer-motion';
import { Youtube, Mail, Github, Linkedin } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: <Youtube size={20} />, url: 'https://www.youtube.com/@debugwithmas', label: 'YouTube' },
    { icon: <Linkedin size={20} />, url: 'https://www.linkedin.com/in/munezero-aline-389058314/', label: 'LinkedIn' },
    { icon: <Github size={20} />, url: 'https://github.com/munezeromas', label: 'GitHub' },
    { icon: <Mail size={20} />, url: 'mailto:munezeromas@gmail.com', label: 'Email' },
  ];
  return (
    <footer className="py-16 bg-primary border-t border-white/5 pt-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
          <div>
            <div className="flex flex-col items-center md:items-start">
              <span className="text-xl font-display font-bold text-white tracking-widest">MUNEZERO ALINE</span>
              <span className="text-xs text-accent font-semibold tracking-widest mt-1">FULL STACK ENGINEER</span>
            </div>
            <p className="text-slate-400 max-w-sm">
              Engineering impact in Rwanda through AI, Full Stack development, and sustainable social entrepreneurship.
            </p>
          </div>

          <div className="flex space-x-4">
            <a href="mailto:munezeromas@gmail.com" className="p-3 glass rounded-full hover:bg-accent/20 text-slate-300 hover:text-accent transition-all">
              <Mail size={20} />
            </a>
            <a href="https://linkedin.com/in/munezero-aline-389058314/" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full hover:bg-accent/20 text-slate-300 hover:text-accent transition-all">
              <Linkedin size={20} />
            </a>
            <a href="https://github.com/munezeromas" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full hover:bg-accent/20 text-slate-300 hover:text-accent transition-all">
              <Github size={20} />
            </a>
            <a href="https://youtube.com/@debugwithmas" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full hover:bg-accent/20 text-slate-300 hover:text-accent transition-all">
              <Youtube size={20} />
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Munezero Aline. Built for impact in Rwanda.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
