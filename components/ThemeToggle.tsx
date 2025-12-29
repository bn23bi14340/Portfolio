import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";

const ThemeToggle: React.FC = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme) {
        return savedTheme === "dark";
      }
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return true;
  });

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => setIsDark(!isDark)}
      className="relative p-2 rounded-full bg-white/10 border border-primary/20 backdrop-blur-md shadow-lg hover:shadow-primary/30 transition-all group overflow-hidden"
      aria-label="Toggle Theme"
    >
      <div className="relative z-10 text-primary">
        {isDark ? (
          <Moon className="w-5 h-5 fill-current" />
        ) : (
          <Sun className="w-5 h-5 fill-current" />
        )}
      </div>

      {/* Glow effect */}
      <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity blur-md"></div>
    </motion.button>
  );
};

export default ThemeToggle;
