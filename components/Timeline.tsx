
import React from 'react';
import { EXPERIENCES, EDUCATION_HISTORY } from './constants';

export const Timeline: React.FC = () => {
  return (
    <section id="experience" className="pt-0 pb-12 px-6 lg:px-12 bg-brand-cream/30">
      <div className="flex flex-col sm:flex-row items-start sm:items-center mb-4 gap-2 sm:gap-0" style={{ marginLeft: '50px', marginRight: '50px', marginTop: 0 }}>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 uppercase text-left whitespace-nowrap">Working Experience</h2>
        <div className="flex-1 ml-0 sm:ml-6 mt-2 sm:mt-0" style={{ borderTop: '5px solid #fb923c', borderRadius: '5px' }}></div>
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8" style={{ marginTop: '30px', marginBottom: '40px' }}>

        <div>

          <div className="space-y-8 relative before:absolute before:left-6 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
            {EXPERIENCES.map((exp, i) => (
              <div key={i} className="relative pl-16 group">
                <div className="absolute left-4 top-2 w-4 h-4 rounded-full bg-brand-purple border-4 border-white shadow-md z-10 group-hover:scale-125 transition-transform"></div>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-50 group-hover:shadow-lg transition-all h-[315px] max-h-[600px] flex flex-col">
                  <span className="text-xs font-bold text-brand-purple mb-2 block uppercase">{exp.period}</span>
                  <h4 className="text-xl font-bold text-slate-900 mb-1">{exp.company}</h4>
                  <p className="text-slate-500 font-semibold mb-4 text-sm">{exp.role}</p>
                  <ul className="space-y-2">
                    {exp.description.map((desc, idx) => (
                      <li key={idx} className="text-slate-500 flex gap-2">
                        <span className="text-brand-purple">•</span>
                        <p className="leading-relaxed text-[12px]" style={{ textAlign: 'justify' }}>
                          {desc}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>


        <div>
          <div className="space-y-8 relative before:absolute before:left-6 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
            {EDUCATION_HISTORY.map((edu, i) => (
              <div key={i} className="relative pl-16 group">
                <div className="absolute left-4 top-2 w-4 h-4 rounded-full bg-brand-green border-4 border-white shadow-md z-10 group-hover:scale-125 transition-transform"></div>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-50 group-hover:shadow-lg transition-all h-[315px] max-h-[600px] flex flex-col">
                  <span className="text-xs font-bold text-brand-green mb-2 block uppercase">{edu.period}</span>
                  <h4 className="text-xl font-bold text-slate-900 mb-1">{edu.company}</h4>
                  <p className="text-slate-500 font-semibold text-sm mb-2">{edu.role}</p>
                  <ul className="space-y-2">
                    {edu.description.map((desc, idx) => (
                      <li key={idx} className="text-slate-500 flex gap-2">
                        <span className="text-brand-green">•</span>
                        <p className="leading-relaxed text-[12px]" style={{ textAlign: 'justify' }}>
                          {desc}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
