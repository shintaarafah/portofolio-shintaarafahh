
import React from 'react';

const FeatureCard = ({ icon, title, desc, colorClass }: { icon: React.ReactNode, title: string, desc: string, colorClass: string }) => (
  <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-50 hover:shadow-2xl hover:-translate-y-2 transition-all group">
    <div className={`w-16 h-16 ${colorClass} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:rotate-6 transition-transform`}>
      {icon}
    </div>
    <h4 className="text-xl font-bold text-slate-900 mb-4">{title}</h4>
    <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
  </div>
);

export const Features: React.FC = () => {
  return (
    <section className="py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-8">
        <div>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
            Keunggulan <br /> Layanan Saya
          </h2>
          <p className="text-slate-500 text-sm mb-8 leading-relaxed">
            Menyediakan keahlian teknis tingkat tinggi untuk memastikan produk digital Anda berjalan lancar dan aman.
          </p>
          <div className="flex gap-4">
            <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-brand-orange hover:text-brand-orange transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-brand-orange hover:text-brand-orange transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>

        <FeatureCard 
          colorClass="bg-brand-purple"
          title="Sistem Terukur"
          desc="Arsitektur backend menggunakan Laravel dan Node.js yang siap menangani ribuan request per detik."
          icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
        />

        <FeatureCard 
          colorClass="bg-brand-green"
          title="Kode Bersih"
          desc="Penulisan kode yang mengikuti standar SOLID, mudah dipelihara, dan didokumentasikan dengan baik."
          icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
        />

        <FeatureCard 
          colorClass="bg-brand-orange"
          title="Keamanan Utama"
          desc="Perlindungan data end-to-end dan penanganan vulnerability untuk menjaga kepercayaan pengguna Anda."
          icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>}
        />
      </div>
    </section>
  );
};
