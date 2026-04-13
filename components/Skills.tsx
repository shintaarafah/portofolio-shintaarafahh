
import React from 'react';
import { HARD_SKILLS, SOFT_SKILLS } from './constants';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-primary-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary-600 mb-4">Expertise</h2>
          <h3 className="text-4xl font-heading font-extrabold text-slate-900">Technical Arsenal</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <div className="glass-card p-10 rounded-3xl shadow-xl shadow-primary-900/5">
            <h4 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
              </div>
              Hard Skills
            </h4>
            <div className="space-y-8">
              {HARD_SKILLS.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-slate-700">{skill.name}</span>
                    <span className="text-primary-600 font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="glass-card p-10 rounded-3xl shadow-xl shadow-accent-900/5 flex-grow">
              <h4 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <div className="w-8 h-8 bg-accent-100 rounded-lg flex items-center justify-center text-accent-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                </div>
                Soft Skills
              </h4>
              <div className="flex flex-wrap gap-4">
                {SOFT_SKILLS.map((skill) => (
                  <div
                    key={skill}
                    className="px-6 py-3 bg-white text-slate-700 font-medium rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-accent-200 transition-all cursor-default flex items-center gap-2 group"
                  >
                    <div className="w-2 h-2 rounded-full bg-accent-400 group-hover:scale-150 transition-transform"></div>
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-10 rounded-3xl shadow-xl bg-gradient-to-br from-primary-600 to-accent-600 text-white relative overflow-hidden group">
              <div className="absolute top-[-50%] right-[-30%] w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition duration-700"></div>
              <h4 className="text-2xl font-bold mb-4">Continuous Learning</h4>
              <p className="text-white/80 leading-relaxed mb-6">
                The tech world moves fast. I spend 5-10 hours a week learning new frameworks and best practices to ensure your projects always stay ahead of the curve.
              </p>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl backdrop-blur-md flex items-center justify-center text-white font-bold">AWS</div>
                <div className="w-12 h-12 bg-white/20 rounded-xl backdrop-blur-md flex items-center justify-center text-white font-bold">v8</div>
                <div className="w-12 h-12 bg-white/20 rounded-xl backdrop-blur-md flex items-center justify-center text-white font-bold">Go</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
