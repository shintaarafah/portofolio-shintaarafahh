
import React from 'react';
import { EXPERIENCES } from './constants';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="pt-24 pb-12 bg-primary-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Background Accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-500/10 rounded-full blur-[160px] pointer-events-none"></div>

        <div className="text-center mb-20 relative z-10">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary-400 mb-4">Milestones</h2>
          <h3 className="text-4xl font-heading font-extrabold text-white">Career Journey</h3>
        </div>

        <div className="relative max-w-4xl mx-auto z-10">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500/0 via-primary-500/50 to-primary-500/0 hidden md:block"></div>

          <div className="space-y-16">
            {EXPERIENCES.map((exp, index) => (
              <div key={exp.company} className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                {/* Mobile/Timeline Dot */}
                <div className="absolute left-[-10px] md:left-1/2 md:-translate-x-1/2 top-0 w-5 h-5 bg-primary-500 rounded-full border-4 border-primary-950 z-20 shadow-lg shadow-primary-500/40"></div>

                <div className="md:w-1/2">
                  <div className={`p-8 glass-card border-white/10 hover:border-primary-500/30 transition-all rounded-3xl h-[320px] flex flex-col ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-white mb-1">{exp.role}</h4>
                        <p className="text-primary-400 font-semibold">{exp.company}</p>
                      </div>
                      <span className="text-xs font-bold px-3 py-1 bg-white/10 rounded-full text-slate-300 backdrop-blur-sm">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="space-y-3">
                      {exp.description.map((desc, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="text-primary-500 shrink-0">•</span>
                          <p
                            className="text-slate-400 text-base leading-relaxed"
                            style={{ textAlign: 'justify' }}
                          >
                            {desc}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="md:w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
