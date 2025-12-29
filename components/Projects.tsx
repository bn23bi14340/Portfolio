import React, { useState } from 'react';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import { ExternalLink, Github, ArrowUpRight, X, Layers, Code, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Filter Categories
const CATEGORIES = ["All", "Web App", "Mobile", "AI"];

const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = activeCategory === "All" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-32 bg-background relative overflow-hidden transition-colors duration-300">
      {/* Mesh Gradient Background */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
              Featured <span className="text-primary">Projects</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              A collection of my most passionate products, solving difficult UI/UX and Performance problems with a bit of magic.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                    : 'bg-white dark:bg-surface text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-surface/80 hover:text-primary dark:hover:text-white border border-primary/10 dark:border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedProject(project)}
                className="group relative rounded-3xl bg-white dark:bg-surface border border-primary/10 dark:border-white/10 overflow-hidden cursor-pointer hover:border-primary/50 transition-colors shadow-lg shadow-primary/5 dark:shadow-black/20"
              >
                {/* Image Area */}
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-surface/10 dark:bg-surface/40 group-hover:bg-transparent transition-colors duration-500"></div>
                  
                  {/* Overlay Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-sm">
                    <span className="px-6 py-3 bg-white text-purple-900 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform">
                      View Details
                    </span>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-primary text-xs font-bold uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 line-clamp-2 text-sm">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* PROJECT DETAIL MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-white/80 dark:bg-[#0f0518]/90 backdrop-blur-md"
            ></motion.div>

            {/* Modal Content */}
            <motion.div 
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.9 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-surface border border-primary/20 rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 flex flex-col"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-black/10 dark:bg-black/50 hover:bg-black/20 dark:hover:bg-white text-slate-900 dark:text-white hover:text-slate-900 dark:hover:text-black rounded-full transition-all backdrop-blur-md"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Scrollable Content */}
              <div className="overflow-y-auto custom-scrollbar">
                {/* Hero Image */}
                <div className="w-full h-64 md:h-96 relative">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-surface via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-8">
                    <span className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-full mb-4 inline-block">
                      {selectedProject.category}
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white font-display drop-shadow-lg">
                      {selectedProject.title}
                    </h2>
                  </div>
                </div>

                <div className="p-8 md:p-10 space-y-10">
                  {/* Overview */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-4">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">Overview</h3>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                        {selectedProject.longDescription}
                      </p>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-slate-500 text-sm font-bold uppercase mb-2">Technologies</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.tech.map(t => (
                            <span key={t} className="px-2 py-1 bg-primary/5 dark:bg-white/5 border border-primary/10 dark:border-white/10 rounded text-xs text-slate-700 dark:text-purple-200">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                         <h4 className="text-slate-500 text-sm font-bold uppercase mb-2">Links</h4>
                         <div className="flex gap-4">
                           <a href={selectedProject.link} className="flex items-center gap-2 text-primary hover:underline">
                             <ExternalLink className="w-4 h-4" /> Live Demo
                           </a>
                           {selectedProject.github && (
                             <a href={selectedProject.github} className="flex items-center gap-2 text-slate-500 dark:text-slate-300 hover:text-primary dark:hover:text-white transition-colors">
                               <Github className="w-4 h-4" /> Source Code
                             </a>
                           )}
                         </div>
                      </div>
                    </div>
                  </div>

                  {/* Challenge & Solution */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 rounded-2xl bg-red-50 dark:bg-red-500/5 border border-red-200 dark:border-red-500/10">
                      <div className="flex items-center gap-3 mb-3 text-red-500 dark:text-red-400">
                        <Layers className="w-5 h-5" />
                        <h3 className="font-bold text-lg">Challenge</h3>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                        {selectedProject.challenge}
                      </p>
                    </div>
                    <div className="p-6 rounded-2xl bg-green-50 dark:bg-green-500/5 border border-green-200 dark:border-green-500/10">
                      <div className="flex items-center gap-3 mb-3 text-green-500 dark:text-green-400">
                        <Code className="w-5 h-5" />
                        <h3 className="font-bold text-lg">Solution</h3>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                        {selectedProject.solution}
                      </p>
                    </div>
                  </div>

                  {/* Gallery */}
                  {selectedProject.gallery.length > 0 && (
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">Gallery</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {selectedProject.gallery.map((img, idx) => (
                          <img 
                            key={idx} 
                            src={img} 
                            alt="Gallery" 
                            className="rounded-xl border border-primary/10 dark:border-white/5 hover:opacity-80 transition-opacity cursor-pointer shadow-md"
                          />
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;