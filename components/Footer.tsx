import React from 'react';
import { Github, Twitter, Linkedin, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 border-t border-white/10 overflow-hidden">
      {/* Transparent background to show the global starry scene */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-0" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="text-center md:text-left">
             <h2 className="text-2xl font-bold tracking-tighter mb-2">
                DEV<span className="text-cyan-400">.</span>FOLIO
             </h2>
             <p className="text-gray-400 text-sm font-light">
                Crafting digital experiences in the void.
             </p>
          </div>

          <div className="flex gap-6">
            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-cyan-500/20 text-gray-400 hover:text-cyan-400 transition-all duration-300">
                <Github size={20} />
            </a>
            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-cyan-500/20 text-gray-400 hover:text-cyan-400 transition-all duration-300">
                <Twitter size={20} />
            </a>
            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-cyan-500/20 text-gray-400 hover:text-cyan-400 transition-all duration-300">
                <Linkedin size={20} />
            </a>
          </div>

          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-sm font-mono text-cyan-400 hover:text-white transition-colors uppercase tracking-widest"
          >
            Return_To_Orbit
            <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-500 font-mono uppercase tracking-wider">
            <p>&copy; {new Date().getFullYear()} DEVFOLIO. ALL SYSTEMS NOMINAL.</p>
            <div className="flex gap-6">
                <a href="#" className="hover:text-cyan-400 transition-colors">Privacy_Protocol</a>
                <a href="#" className="hover:text-cyan-400 transition-colors">Terms_of_Engagement</a>
            </div>
        </div>
      </div>
    </footer>
  );
};