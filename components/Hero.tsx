import React from 'react';
import { ArrowRight, Github, Linkedin, Twitter, MousePointer2, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-purple/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/3 w-[600px] h-[600px] bg-secondary/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-white/5 border border-primary/20 mb-8 backdrop-blur-md hover:bg-white/60 dark:hover:bg-white/10 transition-colors cursor-default shadow-[0_0_15px_rgba(244,114,182,0.2)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          <span className="text-sm font-medium text-slate-700 dark:text-purple-100">Open to Work</span>
        </motion.div>

        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="block text-slate-900 dark:text-white drop-shadow-sm dark:drop-shadow-lg"
          >
            Crafting Digital
          </motion.span>
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="block bg-gradient-to-r from-primary via-purple to-secondary bg-clip-text text-transparent text-glow"
          >
            Magic & Dreams
          </motion.span>
        </h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed"
        >
          I am <strong className="text-primary">Tran Bao Ngoc</strong>. I turn dry code into <span className="text-purple-500 dark:text-purple-300 italic">sparkling</span> and colorful digital experiences.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a 
            href="#projects"
            className="group relative px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-950 rounded-full font-bold transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-[0_0_30px_rgba(244,114,182,0.4)]"
          >
            View Projects
            <Heart className="w-4 h-4 fill-pink-500 text-pink-500 transition-transform group-hover:scale-125" />
          </a>
          <a 
            href="#contact"
            className="px-8 py-4 rounded-full font-semibold border border-slate-200 dark:border-white/20 hover:bg-slate-100 dark:hover:bg-white/10 dark:hover:border-primary/50 transition-all hover:scale-105 active:scale-95 backdrop-blur-sm text-slate-700 dark:text-purple-100"
          >
            Contact Me
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-20 flex items-center justify-center gap-8 opacity-70"
        >
          {[
            { icon: <Github className="w-6 h-6" />, href: "#" },
            { icon: <Linkedin className="w-6 h-6" />, href: "#" },
            { icon: <Twitter className="w-6 h-6" />, href: "#" }
          ].map((item, idx) => (
            <motion.a 
              key={idx}
              whileHover={{ y: -5, color: '#f472b6' }}
              href={item.href}
              className="p-2 text-slate-500 dark:text-slate-400 transition-colors"
            >
              {item.icon}
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-primary/70 flex flex-col items-center gap-2"
      >
        <MousePointer2 className="w-5 h-5" />
        <span className="text-xs uppercase tracking-widest font-bold">Scroll</span>
      </motion.div>
    </section>
  );
};

export default Hero;