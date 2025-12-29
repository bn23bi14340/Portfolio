import React from "react";
import { SKILLS } from "../constants";
import { motion } from "framer-motion";
import { User, Code2, Coffee, Zap, Sparkles } from "lucide-react";

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Story Card - Large */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 md:row-span-2 rounded-3xl p-8 bg-white dark:bg-gradient-to-br dark:from-surface dark:via-surface dark:to-purple/20 border border-primary/10 relative overflow-hidden group shadow-xl shadow-primary/5 dark:shadow-none"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none group-hover:bg-primary/20 transition-colors duration-700"></div>

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-medium text-primary mb-6">
                <User className="w-3 h-3" />
                About Me
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 leading-tight text-slate-900 dark:text-white">
                Crafting emotional <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple">
                  digital experiences.
                </span>
              </h2>
              <div className="space-y-4 text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                <p>
                  Hello, I'm Ngoc. I don't just write code, I weave digital
                  dreams.
                </p>
                <p>
                  My philosophy:{" "}
                  <strong className="text-slate-900 dark:text-white">
                    Technology must be lovely
                  </strong>
                  . I always seek the perfect balance between iron logic and the
                  softness of art.
                </p>
                <p>
                  When not working, you'll find me hunting for pink cafes,
                  shooting film photos, or researching AI.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="rounded-3xl p-8 bg-white dark:bg-surface border border-primary/10 flex flex-col justify-center items-center text-center hover:border-primary/40 transition-colors group shadow-lg shadow-primary/5 dark:shadow-none"
          >
            <div className="w-16 h-16 rounded-2xl bg-primary/5 dark:bg-white/5 flex items-center justify-center text-accent mb-4 group-hover:scale-110 transition-transform">
              <Zap className="w-8 h-8 text-primary" />
            </div>
            <span className="text-5xl font-bold text-slate-900 dark:text-white font-display mb-2">
              3+
            </span>
            <span className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">
              Years Exp
            </span>
          </motion.div>

          {/* Tech Stack Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="md:col-span-1 md:row-span-2 rounded-3xl p-8 bg-white/50 dark:bg-surface/50 border border-primary/10 backdrop-blur-sm shadow-lg shadow-primary/5 dark:shadow-none"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple/10 border border-purple/20 text-xs font-medium text-purple mb-6">
              <Code2 className="w-3 h-3" />
              Tech Stack
            </span>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              Tools & Languages
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {SKILLS.map((skill, index) => (
                <div
                  key={index}
                  className="p-3 rounded-xl bg-white/50 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 border border-primary/5 dark:border-white/5 hover:border-primary/30 transition-all flex flex-col items-center gap-2 group cursor-default"
                >
                  <div className="text-slate-500 dark:text-slate-400 group-hover:text-primary transition-colors">
                    {skill.icon}
                  </div>
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300 text-center">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Interests Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="rounded-3xl p-8 bg-gradient-to-br from-primary/20 to-white dark:to-surface border border-primary/10 flex flex-col justify-center relative overflow-hidden shadow-lg shadow-primary/5 dark:shadow-none"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-2 text-slate-900 dark:text-white">
                <Sparkles className="w-6 h-6 text-accent" />
                <span className="font-bold text-xl">Interests</span>
              </div>
              <p className="text-slate-600 dark:text-purple-100 text-sm">
                Photography, Mechanical Keyboards, Anime, Drawing.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
