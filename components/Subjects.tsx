
import React from 'react';

const SubjectCard = ({ icon, title, count }: { icon: React.ReactNode, title: string, count: string }) => (
  <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-50 text-center hover:shadow-xl hover:border-brand-orange/20 transition-all group cursor-pointer">
    <div className="w-16 h-16 mx-auto mb-6 bg-slate-50 rounded-full flex items-center justify-center text-slate-700 group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
      {icon}
    </div>
    <h5 className="font-bold text-slate-900 text-sm mb-2">{title}</h5>
    <p className="text-brand-orange text-[10px] font-bold uppercase tracking-wider">{count}</p>
  </div>
);

export const Subjects: React.FC = () => {
  return (
    <section id="skills" className="py-24 px-6 lg:px-12 bg-brand-cream/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-brand-orange font-bold uppercase tracking-widest text-xs border-b-2 border-brand-orange pb-1">Technical Stack</span>
          <h2 className="text-4xl font-extrabold text-slate-900 mt-4">Jelajahi Spesialisasi Kami</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          <SubjectCard 
            title="Laravel Specialist"
            count="15+ Proyek"
            icon={<img src="https://cdn.worldvectorlogo.com/logos/laravel-2.svg" className="w-8 opacity-80 group-hover:brightness-0 group-hover:invert" />}
          />
          <SubjectCard 
            title="Node.js API"
            count="10+ Integrasi"
            icon={<img src="https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg" className="w-8 opacity-80" />}
          />
          <SubjectCard 
            title="TypeScript Core"
            count="Scalable Code"
            icon={<img src="https://cdn.worldvectorlogo.com/logos/typescript.svg" className="w-8 opacity-80" />}
          />
          <SubjectCard 
            title="Database Design"
            count="SQL & NoSQL"
            icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>}
          />
          <SubjectCard 
            title="Modern PHP"
            count="8.3 Standard"
            icon={<img src="https://cdn.worldvectorlogo.com/logos/php-1.svg" className="w-10 opacity-80" />}
          />
        </div>
      </div>
    </section>
  );
};
