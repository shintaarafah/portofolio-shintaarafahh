
import React from 'react';

export const ActionCards: React.FC = () => {
  return (
    <section className="py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-brand-orange font-bold uppercase tracking-widest text-xs border-b-2 border-brand-orange pb-1">Collaborations</span>
          <h2 className="text-4xl font-extrabold text-slate-900 mt-4">Pilih Cara Kerjasama</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Card 1 - Client focus */}
          <div className="bg-slate-50 p-12 rounded-[3.5rem] text-center border border-slate-100 group hover:bg-white hover:shadow-2xl transition-all duration-500">
             <div className="w-24 h-24 mx-auto mb-8 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
               <svg className="w-12 h-12 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
             </div>
             <h3 className="text-2xl font-bold text-slate-900 mb-4">Ingin Membangun Proyek?</h3>
             <p className="text-slate-500 mb-8 max-w-sm mx-auto leading-relaxed">
               Butuh partner pengembang untuk produk digital Anda? Saya siap membantu dari ide hingga peluncuran.
             </p>
             <button className="px-10 py-4 rounded-full border-2 border-brand-orange text-brand-orange font-bold hover:bg-brand-orange hover:text-white transition-all active:scale-95">
               Ajukan Proposal
             </button>
          </div>

          {/* Card 2 - Mentoring focus */}
          <div className="bg-slate-50 p-12 rounded-[3.5rem] text-center border border-slate-100 group hover:bg-white hover:shadow-2xl transition-all duration-500">
             <div className="w-24 h-24 mx-auto mb-8 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
               <svg className="w-12 h-12 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
             </div>
             <h3 className="text-2xl font-bold text-slate-900 mb-4">Konsultasi Teknis?</h3>
             <p className="text-slate-500 mb-8 max-w-sm mx-auto leading-relaxed">
               Butuh bantuan dalam arsitektur sistem atau review kode tim Anda? Mari diskusikan solusinya.
             </p>
             <button className="px-10 py-4 rounded-full bg-brand-orange text-white font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-100 active:scale-95">
               Jadwalkan Sesi
             </button>
          </div>
        </div>
      </div>
    </section>
  );
};
