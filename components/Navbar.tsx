import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-300 ${isScrolled ? 'pt-4' : 'pt-6'}`}
      >
        <div className={`
          relative flex items-center justify-between px-6 transition-all duration-300
          ${isScrolled 
            ? 'w-[95%] md:w-auto bg-white/70 dark:bg-[#1e0b36]/80 backdrop-blur-xl border border-primary/20 rounded-full shadow-lg shadow-primary/10 py-3 md:px-8' 
            : 'w-full container bg-transparent py-2'}
        `}>
          <a href="#" className="font-display font-bold text-2xl tracking-tighter text-slate-900 dark:text-white z-50 mr-8">
            ngoc<span className="text-primary">.dev</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="relative text-sm font-medium text-slate-600 dark:text-purple-200 hover:text-primary dark:hover:text-white transition-colors group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
            ))}
            
            <div className="w-px h-6 bg-slate-300 dark:bg-white/10 mx-2"></div>
            
            <ThemeToggle />

            <motion.a 
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-primary to-purple text-white text-sm font-bold hover:shadow-[0_0_20px_rgba(244,114,182,0.4)] transition-all"
            >
              Hire Me
            </motion.a>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-4 md:hidden z-50">
            <ThemeToggle />
            <button 
              className="text-slate-900 dark:text-white p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 bg-background z-40 md:hidden flex items-center justify-center"
          >
            <div className="flex flex-col items-center gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a 
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  href={link.href}
                  className="font-display text-3xl font-bold text-slate-800 dark:text-purple-200 hover:text-primary"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;