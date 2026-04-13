
import React, { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skill', href: '#languages' },
  { label: 'Project', href: '#projects' }
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>('#');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-6 lg:px-12 ${isScrolled ? 'py-3 bg-white/90 backdrop-blur-md shadow-sm' : 'py-5 bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <a href="https://www.instagram.com/shinelogy.design/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-orange rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-orange-200 group-hover:scale-110 transition-transform">
            S
          </div>
          <span className="font-extrabold text-2xl tracking-tighter text-slate-900">
            Shinta<span className="text-brand-orange">.</span>Arafah
          </span>
        </a>

        {/* Links - Desktop */}
        <div className="hidden lg:flex items-center gap-10">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setActiveNav(item.href)}
              className={`relative pb-1 font-bold text-sm transition-colors scroll-smooth border-b-2 ${activeNav === item.href
                ? 'text-brand-orange border-brand-orange'
                : 'text-slate-600 dark:text-slate-200 border-transparent hover:text-brand-orange dark:hover:text-brand-orange'
                }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* No extra desktop button: nav links align to the right */}

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/80 shadow-md border border-slate-200 ml-2"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          <span className="sr-only">Open main menu</span>
          <div className="flex flex-col gap-1.5">
            <span className={`block w-5 h-0.5 rounded-full bg-slate-900 transition-transform ${isMenuOpen ? 'translate-y-1.5 rotate-45' : ''}`}></span>
            <span className={`block w-5 h-0.5 rounded-full bg-slate-900 transition-opacity ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
            <span className={`block w-5 h-0.5 rounded-full bg-slate-900 transition-transform ${isMenuOpen ? '-translate-y-1.5 -rotate-45' : ''}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden max-w-7xl mx-auto mt-3 px-4 sm:px-6">
          <div className="glass-card rounded-3xl p-4 shadow-lg border border-white/70 bg-white/95 backdrop-blur-md">
            <div className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setActiveNav(item.href);
                    setIsMenuOpen(false);
                  }}
                  className={`py-1 text-sm font-semibold transition-colors border-b-2 ${activeNav === item.href
                    ? 'text-brand-orange border-brand-orange'
                    : 'text-slate-700 border-transparent hover:text-brand-orange'
                    }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
