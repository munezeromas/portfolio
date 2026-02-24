import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 container mx-auto">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-8xl font-bold mb-6"
          >
            Let's <span className="accent-gradient">Connect</span>
          </motion.h1>
          <p className="text-xl text-slate-400">
            Have a project in mind or want to discuss the future of AI in Africa?
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="glass p-10 rounded-[2.5rem] border-white/5 relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple/10 blur-[50px] rounded-full group-hover:bg-purple/20 transition-all" />
              <h2 className="text-3xl font-bold mb-8">Direct Contact</h2>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="p-4 bg-purple/20 text-purple rounded-2xl">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Email Me</p>
                    <p className="text-lg font-medium">munezeromas@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="p-4 bg-neon/20 text-neon rounded-2xl">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Call / WhatsApp</p>
                    <p className="text-lg font-medium">+250 798 434 106</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="p-4 bg-gold/20 text-gold rounded-2xl">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Location</p>
                    <p className="text-lg font-medium">Kigali, Rwanda</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass p-10 rounded-[2.5rem] border-white/5">
              <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
                <MessageSquare className="text-neon" />
                <span>Mentorship & Speaking</span>
              </h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                I am actively involved in youth empowerment and community development. If you'd like me to speak at your event or if you're a student looking for guidance, feel free to reach out.
              </p>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <form className="glass p-10 rounded-[2.5rem] border-white/5 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                  <input type="text" className="w-full bg-primary/50 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-purple/50 transition-all" placeholder="Enter your name" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                  <input type="email" className="w-full bg-primary/50 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-purple/50 transition-all" placeholder="your@email.com" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Your Message</label>
                <textarea rows={6} className="w-full bg-primary/50 border border-white/10 rounded-3xl px-6 py-4 outline-none focus:border-purple/50 transition-all resize-none" placeholder="Tell me about your project or inquiry..."></textarea>
              </div>

              <button className="btn-primary w-full py-5 flex items-center justify-center space-x-4 group overflow-hidden relative">
                <span className="relative z-10 text-lg">Send Message</span>
                <Send size={20} className="relative z-10 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                <div className="absolute inset-x-0 bottom-0 h-0 bg-white/20 group-hover:h-full transition-all" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
