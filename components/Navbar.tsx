
import React, { useState, useEffect } from 'react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (!contactSection) return;

    const offset = 80; // tinggi kira-kira navbar
    const top = contactSection.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 lg:px-12 ${isScrolled ? 'py-3 bg-white/90 backdrop-blur-md shadow-sm' : 'py-5 bg-transparent'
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

        {/* Links */}
        <div className="hidden lg:flex items-center gap-10">
          {[
            { label: 'Beranda', href: '#' },
            { label: 'Tentang', href: '#about' },
            { label: 'Experience', href: '#experience' },
            { label: 'Project', href: '#projects' },
            { label: 'Skill', href: '#languages' }
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-slate-600 dark:text-slate-200 font-bold text-sm hover:text-brand-orange dark:hover:text-brand-orange transition-colors scroll-smooth"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          <button
            onClick={scrollToContact}
            className="hidden sm:flex items-center justify-center gap-2 px-10 py-2.5 bg-slate-900 text-white rounded-full font-bold text-sm hover:bg-brand-orange transition-all shadow-xl active:scale-95"
          >
            <span className="flex items-center">Contact Me</span>
            <span className="flex items-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};
