import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import AIChatBot from './components/AIChatBot';

const App: React.FC = () => {
  return (
    <div className="bg-background min-h-screen text-slate-200 selection:bg-primary/30">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <AIChatBot />
    </div>
  );
};

export default App;