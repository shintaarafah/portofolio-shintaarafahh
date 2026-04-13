
import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ProgrammingLanguages } from './components/ProgrammingLanguages';
import { Projects } from './components/Projects';
import { Timeline } from './components/Timeline';
import { Certificates } from './components/Certificates';
import { Contact } from './components/Contact';

const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 200;
      setIsVisible(nearBottom);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-brand-orange text-white shadow-lg flex items-center justify-center hover:bg-orange-500 active:scale-95 transition-all"
      aria-label="Back to top"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M5 15l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Timeline />
        <ProgrammingLanguages />
        <Projects />
        <Certificates />
        <Contact />
      </main>


      <footer className="bg-slate-900 text-white py-8 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <a href="https://www.instagram.com/shinelogy.design/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 group hover:text-brand-orange transition-all">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="w-7 h-7">
              <rect width="20" height="20" x="2" y="2" rx="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
            </svg>
            <span className="font-extrabold text-xl tracking-tighter">shinelogy.design</span>
          </a>
          <div className="flex gap-6 text-slate-400 text-xl md:ml-auto md:justify-end w-full md:w-auto justify-center">
            <a href="mailto:shintaarafah@gmail.com" className="hover:text-brand-orange transition-all" aria-label="Email">
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="w-6 h-6">
                <rect width="20" height="14" x="2" y="5" rx="3" />
                <path d="M4 7l8 6 8-6" />
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/shintaarafahh" target="_blank" rel="noopener noreferrer" className="hover:text-brand-orange transition-all" aria-label="LinkedIn">
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="w-6 h-6">
                <rect width="20" height="20" x="2" y="2" rx="5" />
                <path d="M16 8a6 6 0 0 1 6 6v5h-4v-5a2 2 0 0 0-4 0v5h-4v-5a6 6 0 0 1 6-6z" />
                <circle cx="8" cy="11" r="1" />
              </svg>
            </a>
            <a href="https://www.instagram.com/shintaarafahh/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-orange transition-all" aria-label="Instagram">
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="w-6 h-6">
                <rect width="20" height="20" x="2" y="2" rx="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-6 mt-6 border-t border-slate-800 text-center text-slate-500 text-xs">
          © {new Date().getFullYear()} Shinta Arafah Hidayanti. All rights reserved.
        </div>
      </footer>

      <BackToTop />
    </div>
  );
};

export default App;
