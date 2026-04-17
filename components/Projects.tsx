
import React, { useEffect, useState } from 'react';
import { PROJECTS, DESIGN_PROJECTS } from './constants';

export const Projects: React.FC = () => {
  const ITEMS_PER_PAGE = 6;
  const [activeCategory, setActiveCategory] = useState<'application' | 'design'>('application');
  const [currentPage, setCurrentPage] = useState(0);
  const currentProjects = activeCategory === 'application' ? PROJECTS : DESIGN_PROJECTS;
  const totalPages = Math.max(1, Math.ceil(currentProjects.length / ITEMS_PER_PAGE));
  const page = Math.min(currentPage, totalPages - 1);
  const pagedProjects = currentProjects.slice(
    page * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE + ITEMS_PER_PAGE
  );

  useEffect(() => {
    setCurrentPage(0);
  }, [activeCategory]);

  useEffect(() => {
    if (currentPage > totalPages - 1) {
      setCurrentPage(totalPages - 1);
    }
  }, [currentPage, totalPages]);

  return (
    <section id="projects" className="pt-12 pb-8 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <span className="text-brand-orange font-bold uppercase tracking-widest text-xs border-b-2 border-brand-orange pb-1">Portofolio</span>
            <h2 className="text-4xl font-extrabold text-slate-900 mt-4">All My Projects</h2>
          </div>
          <div className="flex items-center gap-2 bg-slate-100 rounded-full p-1 self-start md:self-auto">
            <button
              type="button"
              onClick={() => {
                setActiveCategory('application');
                setCurrentPage(0);
              }}
              className={`px-4 py-1.5 text-xs md:text-sm font-semibold rounded-full transition-all ${activeCategory === 'application'
                ? 'bg-brand-orange text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
                }`}
            >
              Application
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('design');
                setCurrentPage(0);
              }}
              className={`px-4 py-1.5 text-xs md:text-sm font-semibold rounded-full transition-all ${activeCategory === 'design'
                ? 'bg-brand-orange text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
                }`}
            >
              Design Graphic
            </button>
          </div>
        </div>

        {currentProjects.length > ITEMS_PER_PAGE && (
          <div className="flex items-center justify-end gap-2 mb-4">
            <button
              type="button"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 0))}
              disabled={page === 0}
              className="px-3 py-1.5 text-xs font-semibold rounded-full border border-slate-200 text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
            >
              Prev
            </button>
            <span className="text-xs text-slate-500 font-semibold">
              {page + 1} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages - 1))}
              disabled={page >= totalPages - 1}
              className="px-3 py-1.5 text-xs font-semibold rounded-full border border-slate-200 text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
            >
              Next
            </button>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentProjects.length === 0 && (
            <div className="col-span-full flex items-center justify-center py-16">
              <div className="text-center max-w-md">
                <p className="text-sm font-semibold text-brand-orange mb-2">Coming Soon</p>
                <p className="text-slate-500 text-xs md:text-sm">
                  Belum ada project untuk kategori ini. Nantinya, karya design grafis akan ditampilkan dengan layout yang sama seperti aplikasi.
                </p>
              </div>
            </div>
          )}

          {pagedProjects.map((project) => {
            const visibleTags = project.tags.slice(0, 3);
            const extraCount = project.tags.length - visibleTags.length;

            return (
              <div
                key={project.id}
                className="group relative rounded-[2.5rem] overflow-hidden hover:shadow-2xl transition-all duration-500 border border-slate-100 bg-slate-900/90 aspect-[4/3]"
              >
                {/* Background image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-slate-900/50 group-hover:bg-slate-900/60 transition-colors duration-500" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-900/85 via-slate-900/40 to-transparent pointer-events-none" />

                {/* Content */}
                <div className="relative h-full flex flex-col p-6 md:p-7 lg:p-8 text-white">
                  {/* Tags at the very top (only for Application projects) */}
                  {activeCategory === 'application' && (
                    <div className="flex items-start justify-start gap-3 mb-3">
                      <div className="flex flex-wrap gap-2 max-w-full">
                        {visibleTags.map(tag => (
                          <span
                            key={tag}
                            className="px-3 py-1 bg-white/10 text-[10px] font-semibold rounded-full uppercase tracking-wider backdrop-blur-sm"
                          >
                            {tag}
                          </span>
                        ))}
                        {extraCount > 0 && (
                          <span className="px-3 py-1 bg-white/10 text-[10px] font-semibold rounded-full uppercase tracking-wider backdrop-blur-sm">
                            +{extraCount}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Title, role, description (top of remaining space) + button pinned at bottom */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5 md:space-y-2 max-w-full pr-2">
                      <h4 className="text-[19px] md:text-xl font-bold leading-tight">
                        {project.title}
                      </h4>
                      {/* Application: role; Design: year */}
                      <p className="text-[11px] md:text-xs text-white font-semibold">
                        {activeCategory === 'application' ? project.role : project.role}
                      </p>
                      <p
                        className="text-[9px] md:text-[10px] text-slate-100/90 leading-relaxed max-h-16 overflow-hidden"
                        style={{ textAlign: 'justify' }}
                      >
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-3 flex justify-end">
                      <button className="inline-flex items-center px-4 py-2 bg-white/90 text-brand-orange rounded-full text-xs md:text-sm font-bold hover:bg-white transition-colors">
                        View More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  );
};
