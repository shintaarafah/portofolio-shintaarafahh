
import React from 'react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="pt-5 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="glass-card rounded-[3rem] p-8 md:p-16 shadow-2xl bg-grid overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100/50 rounded-full blur-[100px] -z-10"></div>

          <div className="grid md:grid-cols-2 gap-16 relative z-10">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary-600 mb-4">Contact</h2>
              <h3 className="text-4xl font-heading font-extrabold text-slate-900 mb-8 leading-tight">
               Let’s talk <span className="gradient-text">about your next project.</span> Reach out to me!
              </h3>

              <div className="space-y-8 mt-12">
                <div className="flex gap-6 items-center">
                  <div className="w-14 h-14 bg-accent-50 rounded-2xl flex items-center justify-center text-accent-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Location</p>
                    <p className="text-lg font-bold text-slate-900">Bogor, Indonesia </p>
                  </div>
                </div>
              </div>
            </div>

            <a
              className="group bg-white/90 px-6 py-3 md:px-8 md:py-4 rounded-[2.5rem] shadow border border-amber-200 flex items-center transition-all duration-200 hover:shadow-lg hover:bg-amber-50/80 hover:border-amber-300 cursor-pointer"
              href="mailto:shintaarafah@gmail.com"
            >
              <div className="flex gap-5 items-center">
                <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Email Me</p>
                  <p className="text-lg font-bold text-slate-900 group-hover:text-amber-700">
                    shintaarafah@gmail.com
                  </p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};