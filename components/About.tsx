import React from 'react';

export const About: React.FC = () => {
	return (
		<section id="about" className="py-24 bg-white">
			<div className="max-w-7xl mx-auto px-6">
				<div className="flex flex-col md:flex-row md:items-start md:justify-between gap-12">
					{/* Left: Title & Description */}
					<div className="flex-1">
						<div className="flex items-center mb-8" style={{ marginLeft: '50px', marginRight: '50px' }}>
							<h2 className="text-5xl font-extrabold text-slate-900 uppercase text-left whitespace-nowrap">About Me</h2>
							<div className="flex-1 ml-6" style={{ borderTop: '5px solid #fb923c', borderRadius: '5px' }}></div>
						</div>
						<p className="text-base text-slate-800 max-w-3xl leading-relaxed" style={{ marginLeft: '50px', marginRight: '50px', textAlign: 'justify' }}>
							I am a Junior Web Developer with a Bachelor of Applied Software Engineering Technology from IPB University.
							I have experience in designing and developing web applications, giving me a strong understanding of user needs and system requirements.
							<br></br>
							<br></br>
							With skills in Laravel and modern technologies like Node.js, React, Angular, Express, and Prisma, I build scalable and efficient solutions.
							Beyond development, I am interested in roles such as Business Analyst and System Analyst.
							I am passionate about bridging business needs with technical solutions to create impactful digital products.
						</p>
						{/* Certification Card */}
						<div className="flex items-start gap-4 bg-white/90 rounded-xl shadow border border-amber-200 px-5 py-4 mt-6 mx-[50px] max-w-3xl">
							<div className="bg-amber-100 rounded-full p-2 flex items-center justify-center mt-1">
								<svg width="28" height="28" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#fbbf24" /><path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
							</div>
							<div>
								<p className="font-bold text-slate-900 text-base mb-0.5">Software Engineering</p>
								<div className="mt-1 flex items-center gap-4 text-slate-600 text-sm">
									<span className="flex-1">
										Professional certification issued by the National Professional Certification Agency (BNSP), valid from 2025 to 2028.
									</span>
									<a
										href="/assets/SERTIFIKASI_SHINTA%20ARAFAH%20HIDAYANTI.pdf"
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center px-3 py-1 text-xs font-semibold text-amber-800 bg-amber-100 rounded-full shadow-sm ml-auto hover:bg-amber-200 transition-colors"
									>
										View Certificate
									</a>
								</div>
							</div>
						</div>
					</div>
					{/* Right: Achievement Cards */}
					<div className="flex flex-col gap-6 w-full md:w-[370px]" style={{ marginRight: '50px' }}>
						{/* Card 1 */}
						<div className="flex items-start gap-4 bg-white/90 rounded-xl shadow border border-violet-100 px-5 py-4 transition-all duration-200 hover:shadow-lg hover:scale-[1.03] cursor-pointer">
							<div className="bg-violet-100 rounded-full p-2 flex items-center justify-center mt-1">
								<svg width="28" height="28" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#a78bfa" /><path d="M12 7v5l3 3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
							</div>
							<div>
								<p className="font-bold text-slate-900 text-base mb-0.5">4th Place – Village E-book & Logo Competition (UNESCO)</p>
								<p className="text-slate-600 text-sm">Developed the Bumiharjo Village e-book and Wanurejo Village logo for the UNESCO program (2022).</p>
							</div>
						</div>
						{/* Card 2 */}
						<div className="flex items-start gap-4 bg-white/90 rounded-xl shadow border border-violet-100 px-5 py-4 transition-all duration-200 hover:shadow-lg hover:scale-[1.03] cursor-pointer">
							<div className="bg-violet-100 rounded-full p-2 flex items-center justify-center mt-1">
								<svg width="28" height="28" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#a78bfa" /><path d="M8 12h8M12 8v8" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
							</div>
							<div>
								<p className="font-bold text-slate-900 text-base mb-0.5">Top 20 Finalist – Scientific Paper Competition (UNY)</p>
								<p className="text-slate-600 text-sm">Scientific Paper Competition, Yogyakarta State University (2023).</p>
							</div>
						</div>
						{/* Card 3 */}
						<div className="flex items-start gap-4 bg-white/90 rounded-xl shadow border border-violet-100 px-5 py-4 transition-all duration-200 hover:shadow-lg hover:scale-[1.03] cursor-pointer">
							<div className="bg-violet-100 rounded-full p-2 flex items-center justify-center mt-1">
								<svg width="28" height="28" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#a78bfa" /><path d="M8 16l4-8 4 8" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
							</div>
							<div>
								<p className="font-bold text-slate-900 text-base mb-0.5">4 Scientific Journal Publications</p>
								<p className="text-slate-600 text-sm">Published four research articles in peer-reviewed scientific journals (2023–2024).</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

