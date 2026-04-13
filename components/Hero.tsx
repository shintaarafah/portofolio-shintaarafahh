
import React from 'react';

const FloatingIcon = ({ src, className, delay = '0s' }: { src: string, className: string, delay?: string }) => (
  <div
    className={`absolute w-12 h-12 md:w-16 md:h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center p-3 animate-float z-20 border border-slate-50 ${className}`}
    style={{ animationDelay: delay }}
  >
    <img src={src} className="w-full h-full object-contain" alt="tech-icon" />
  </div>
);

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden px-6 lg:px-12 bg-brand-cream">
      {/* Background Dots */}
      <div className="absolute top-10 left-10 opacity-20 hidden lg:block">
        <div className="grid grid-cols-5 gap-4">
          {[...Array(25)].map((_, i) => <div key={i} className="w-1.5 h-1.5 rounded-full bg-brand-orange"></div>)}
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-20">

        {/* LEFT: Text Content */}
        <div className="w-full lg:w-1/2 text-left animate-fade-in-up order-2 lg:order-1">
          <div className="mb-6">
            <h1 className="flex items-center gap-4 text-4xl md:text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1]">
              <span className="hand-drawn-circle">Hello.</span>
              <span
                className="inline-flex items-center justify-center text-white font-bold text-base md:text-lg lg:text-xl tracking-wide ml-2 shadow rounded-full px-8 py-2"
                style={{
                  borderRadius: '9999px',
                  height: '3.2rem',
                  minHeight: '3.2rem',
                  background: 'linear-gradient(90deg, #ffb347 0%, #ff7e5f 100%)'
                }}
              >
                I'm
              </span>
            </h1>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mt-2">
              <span className="text-brand-orange">Shinta Arafah Hidayanti</span> <br />
            </h1>
          </div>

          <p className="text-slate-600 text-xs md:text-sm mb-6 max-w-lg leading-relaxed">
            As a <b>Web Developer</b> I focus on building websites that not only function well,<br />
            but are also user-friendly, creative, and easy to maintain.<br />
            <b>Let’s</b> turn ideas into high-quality digital product
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="bg-brand-orange text-white px-8 py-4 rounded-full font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-200 active:scale-95 block text-center">
              View my project
            </a>
            {/* <a
              href="https://github.com/shintaarafah"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-4 rounded-full font-bold flex items-center gap-2 border-2 border-slate-100 transition-all hover:scale-110 active:scale-95 group relative overflow-hidden hover:border-slate-900/10 hover:shadow-lg hover:shadow-slate-200"
            >
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(135deg, rgba(36, 41, 46, 0.1) 0%, rgba(255, 255, 255, 0) 100%)' }}></span>
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub" className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover:rotate-12" />
            </a> */}
            <a
              href="https://www.linkedin.com/in/shintaarafahh"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-4 rounded-full font-bold flex items-center gap-2 border-2 border-slate-100 transition-all hover:scale-110 active:scale-95 group relative overflow-hidden hover:border-blue-400/20 hover:shadow-lg hover:shadow-blue-100"
            >
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(135deg, rgba(0, 119, 181, 0.1) 0%, rgba(255, 255, 255, 0) 100%)' }}></span>
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" alt="LinkedIn" className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover:-rotate-12" />
            </a>
            <a
              href="https://www.instagram.com/shinelogy.design/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-4 rounded-full font-bold flex items-center gap-2 border-2 border-slate-100 transition-all hover:scale-110 active:scale-95 group relative overflow-hidden hover:border-pink-400/20 hover:shadow-lg hover:shadow-pink-100"
            >
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(135deg, rgba(225, 48, 108, 0.1) 0%, rgba(255, 255, 255, 0) 100%)' }}></span>
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/instagram/instagram-original.svg"
                alt="Instagram"
                className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover:scale-110"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.onerror = null;
                  target.src = 'data:image/svg+xml;utf8,<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="url(%23paint0_linear)"/><circle cx="12" cy="12" r="5" stroke="white" stroke-width="2"/><circle cx="18" cy="6" r="1" fill="white"/><defs><linearGradient id="paint0_linear" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse"><stop stop-color="%23F58529"/><stop offset="0.5" stop-color="%23DD2A7B"/><stop offset="1" stop-color="%23376EDF"/></linearGradient></defs></svg>';
                }}
              />
            </a>
          </div>
        </div>

        {/* RIGHT: Profile Composition */}
        <div className="w-full lg:w-1/2 relative order-1 lg:order-2 flex justify-center lg:justify-end">
          <div className="relative w-full aspect-square max-w-[350px] md:max-w-[420px]">
            {/* Main Circle Photo */}
            <div className="absolute inset-6 bg-white rounded-full shadow-2xl overflow-hidden border-[12px] border-white z-10 group">
              <img
                src="/assets/Profile.jpg"
                alt="Shinta Arafah"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            </div>

            {/* Background Accent Rings */}
            <div className="absolute inset-0 bg-brand-orange/10 rounded-full -z-0 scale-105"></div>
            <div className="absolute inset-0 border border-brand-orange/20 rounded-full scale-115 border-dashed animate-spin-slow"></div>

            {/* Floating Programming Icons */}
            <FloatingIcon
              src="https://cdn.worldvectorlogo.com/logos/typescript.svg"
              className="-top-4 left-10"
              delay="0s"
            />
            <FloatingIcon
              src="https://cdn.worldvectorlogo.com/logos/laravel-2.svg"
              className="top-1/3 -left-10"
              delay="1.2s"
            />
            <FloatingIcon
              src="https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg"
              className="bottom-10 -left-6"
              delay="0.6s"
            />
            <FloatingIcon
              src="https://cdn.worldvectorlogo.com/logos/php-1.svg"
              className="-bottom-4 right-10"
              delay="1.8s"
            />
            <FloatingIcon
              src="https://cdn.worldvectorlogo.com/logos/html-1.svg"
              className="top-1/4 -right-8"
              delay="2.2s"
            />
          </div>
        </div>

      </div>
    </section>
  );
};
