import React from 'react';
import { motion } from 'framer-motion';
import { Youtube, Play, ExternalLink } from 'lucide-react';

const YouTubeGallery = () => {
  const videos = [
    {
      id: "MSMLsT3Gp6A",
      title: "Tech Innovation in Rwanda",
      description: "Showcasing the intersection of culture and technology."
    },
    {
      id: "PtqAhesFjXU",
      title: "Building the Future",
      description: "My journey through the SheCanCode bootcamp and beyond."
    }
  ];

  return (
    <section id="youtube" className="py-24 container mx-auto px-6 relative">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            Digital <span className="accent-gradient">Insights</span>
          </motion.h2>
          <p className="text-slate-400 text-lg">
            Sharing my engineering odyssey and tech innovations on YouTube.
          </p>
        </div>
        <a
          href="https://www.youtube.com/@debugwithmas"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-3 text-accent underline-offset-8 hover:underline font-bold"
        >
          <span>Subscribe to @debugwithmas</span>
          <ExternalLink size={20} />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {videos.map((video, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass rounded-3xl overflow-hidden group"
          >
            <div className="relative aspect-video">
              <img
                src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                alt={video.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="p-4 bg-accent rounded-full text-white shadow-xl">
                  <Play size={32} />
                </div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 text-white">{video.title}</h3>
              <p className="text-sm text-slate-400">{video.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default YouTubeGallery;
