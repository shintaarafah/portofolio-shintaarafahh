
import React from 'react';
import { PROJECTS } from './constants';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="pt-12 pb-8 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-brand-orange font-bold uppercase tracking-widest text-xs border-b-2 border-brand-orange pb-1">Portfolio</span>
            <h2 className="text-4xl font-extrabold text-slate-900 mt-4">All My Projects</h2>
          </div>
        
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {PROJECTS.map((project, index) => (
            <div
              key={project.id}
              className="group flex flex-col bg-white rounded-[2.5rem] overflow-hidden hover:shadow-2xl transition-all duration-500 border border-slate-100"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-brand-orange/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-8">
                  <div className="flex gap-4">
                    <a href={project.link} className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-orange hover:scale-110 transition-transform">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-10 flex flex-col flex-grow">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-primary-50 text-brand-orange text-[10px] font-bold rounded-full uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-orange transition-colors">
                  {project.title}
                </h4>
                <p
                  className="text-slate-500 text-sm leading-relaxed mb-6"
                  style={{ textAlign: 'justify' }}
                >
                  {project.description}
                </p>
                <div className="mt-auto pt-6 border-t border-slate-50">
                  <button className="text-brand-orange font-bold text-sm flex items-center gap-2 group/btn">
                    Lihat Detail
                    <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
