
import React from 'react';
import { LANGUAGES } from './constants';

export const ProgrammingLanguages: React.FC = () => {
  // Dummy data tools dan webdev
  const TOOLS = [
    { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg', desc: 'Code Editor' },
    { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', desc: 'Version Control' },
    { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg', desc: 'UI Design' },
    { name: 'Postman', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg', desc: 'API Testing' },
  ];
  const WEBDEVS = LANGUAGES.filter(l => ['TypeScript', 'Laravel', 'PHP', 'HTML5', 'Node.js'].includes(l.name));

  return (
    <section id="languages" className="pt-4 pb-2 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-brand-orange font-bold uppercase tracking-widest text-xs border-b-2 border-brand-orange pb-1">Technical Skills</span>
          <h2 className="text-4xl font-extrabold text-slate-900 mt-4">Skills & Tools</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Tools */}
          <div className="bg-white rounded-2xl p-5 flex flex-col gap-4 border border-purple-200 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-full bg-brand-purple flex items-center justify-center">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#a78bfa" /><path d="M8 12h8M12 8v8" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <h3 className="text-base font-bold text-slate-900">Tools</h3>
            </div>
            <div className="flex flex-wrap gap-4">
              {TOOLS.map(tool => (
                <div key={tool.name} className="flex flex-col items-center w-14">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow mb-1">
                    <img src={tool.icon} alt={tool.name} className="w-6 h-6 object-contain" />
                  </div>
                  <span className="font-bold text-[11px] text-slate-900">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Card 2: WebDev Languages */}
          <div className="bg-white rounded-2xl p-5 flex flex-col gap-4 border border-amber-100 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#27ae60" /><path d="M8 16l4-8 4 8" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <h3 className="text-base font-bold text-slate-900">Programming Languages</h3>
            </div>
            <div className="flex flex-wrap gap-4">
              {WEBDEVS.map(lang => (
                <div key={lang.name} className="flex flex-col items-center w-14">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow mb-1">
                    <img src={lang.icon} alt={lang.name} className="w-6 h-6 object-contain" />
                  </div>
                  <span className="font-bold text-[11px] text-slate-900">{lang.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
