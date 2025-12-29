import React, { useState } from 'react';
import { EXPERIENCES, EDUCATIONS } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';

const Experience: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'work' | 'education'>('work');

  return (
    <section id="experience" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Journey</span>
          </h2>
          
          {/* Toggle Switch */}
          <div className="inline-flex p-1 bg-white dark:bg-surface rounded-full border border-primary/20 backdrop-blur-sm shadow-inner shadow-black/5 dark:shadow-black/30">
            <button
              onClick={() => setActiveTab('work')}
              className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold transition-all ${
                activeTab === 'work' 
                  ? 'bg-primary text-white shadow-lg' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-white'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              Experience
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold transition-all ${
                activeTab === 'education' 
                  ? 'bg-secondary text-white shadow-lg' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              Education
            </button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto relative min-h-[400px]">
          {/* Central Line with Gradient */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-secondary/30 to-transparent md:-translate-x-1/2"></div>

          <AnimatePresence mode="wait">
            {activeTab === 'work' ? (
              <motion.div
                key="work"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="space-y-12"
              >
                {EXPERIENCES.map((exp, index) => (
                  <div key={exp.id} className={`relative pl-20 md:pl-0 flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                    {/* Timeline Dot */}
                    <div className="absolute left-8 md:left-1/2 top-0 w-4 h-4 rounded-full bg-white dark:bg-surface border-4 border-primary shadow-[0_0_15px_rgba(244,114,182,0.5)] -translate-x-1/2 z-10"></div>

                    <div className="md:w-1/2 group">
                      <div className={`
                        p-6 rounded-2xl bg-white dark:bg-surface border border-primary/10 dark:border-white/5 hover:border-primary/30 transition-all duration-300
                        hover:bg-primary/5 shadow-lg shadow-primary/5 dark:shadow-none
                        ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}
                      `}>
                        <span className="text-primary text-xs font-bold tracking-wider uppercase mb-1 block">
                          {exp.period}
                        </span>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                          {exp.role}
                        </h3>
                        <h4 className="text-slate-600 dark:text-slate-400 font-medium mb-3 text-sm">{exp.company}</h4>
                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                          {exp.description}
                        </p>
                      </div>
                    </div>
                    
                    <div className="hidden md:block md:w-1/2"></div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="education"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-12"
              >
                {EDUCATIONS.map((edu, index) => (
                  <div key={edu.id} className={`relative pl-20 md:pl-0 flex flex-col md:flex-row gap-8 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                    {/* Timeline Dot */}
                    <div className="absolute left-8 md:left-1/2 top-0 w-4 h-4 rounded-full bg-white dark:bg-surface border-4 border-accent shadow-[0_0_15px_rgba(249,168,212,0.5)] -translate-x-1/2 z-10"></div>

                    <div className="md:w-1/2 group">
                      <div className={`
                        p-6 rounded-2xl bg-white dark:bg-surface border border-primary/10 dark:border-white/5 hover:border-accent/30 transition-all duration-300
                        hover:bg-accent/5 shadow-lg shadow-primary/5 dark:shadow-none
                        ${index % 2 !== 0 ? 'md:text-left' : 'md:text-right'}
                      `}>
                        <span className="text-accent text-xs font-bold tracking-wider uppercase mb-1 block">
                          {edu.period}
                        </span>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                          {edu.degree}
                        </h3>
                        <h4 className="text-slate-600 dark:text-slate-400 font-medium mb-3 text-sm">{edu.school}</h4>
                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                          {edu.description}
                        </p>
                      </div>
                    </div>
                    
                    <div className="hidden md:block md:w-1/2"></div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Experience;