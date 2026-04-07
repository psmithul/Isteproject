
import React, { useState } from 'react';
import { risks, strategicImperatives, excisePolicies, industryMetrics, teamMembers, mentors } from '../data';

export function RisksSection() {
    const [expanded, setExpanded] = useState<number | null>(null);

    return (
        <section className="py-24 px-6 bg-[#041329]" id="risks">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12">
                    <span className="text-xs font-medium tracking-widest text-[#FF6B81] uppercase">Phase 03 · Risk Matrix</span>
                    <h2 className="text-4xl font-bold mt-2 text-[#D6E3FF]">Risks & Mitigations</h2>
                    <p className="text-[#C1C6D7] mt-3">Identifying critical risks vs. institutional strategic responses.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-16">
                    {risks.map((r, i) => (
                        <div
                            key={r.risk}
                            className={`bg-[#0D1C32] rounded-xl border transition-all cursor-pointer ${expanded === i ? 'border-[#FF6B81]/40' : 'border-[#ADC6FF]/10 hover:border-[#ADC6FF]/25'}`}
                            onClick={() => setExpanded(expanded === i ? null : i)}
                        >
                            <div className="p-6 flex items-start gap-4">
                                <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center flex-shrink-0">
                                    <span className="material-symbols-outlined text-red-400 text-lg">{r.icon}</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-2">
                                        <h5 className="font-bold text-[#D6E3FF]">{r.risk}</h5>
                                        <span className="material-symbols-outlined text-[#8B90A0] text-sm flex-shrink-0">
                                            {expanded === i ? 'expand_less' : 'expand_more'}
                                        </span>
                                    </div>
                                    <p className="text-xs text-[#8B90A0] mt-1 leading-relaxed">{r.what}</p>
                                </div>
                            </div>
                            {expanded === i && (
                                <div className="px-6 pb-6 border-t border-[#ADC6FF]/10 pt-4 ml-14">
                                    <div className="text-xs uppercase tracking-widest text-[#38DEBB] mb-2">Mitigation Strategy</div>
                                    <p className="text-sm text-[#C1C6D7] leading-relaxed">{r.mitigation}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Strategic Imperatives */}
                <div className="bg-[#0D1C32] rounded-2xl p-8 border border-[#ADC6FF]/10">
                    <div className="text-xs uppercase tracking-widest text-[#8B90A0] mb-6">Strategic Imperatives for Incumbents</div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                        {strategicImperatives.map(s => (
                            <div key={s.title} className="bg-[#112036] rounded-xl p-5 border border-[#ADC6FF]/10 hover:border-[#38DEBB]/30 transition-all group text-center">
                                <span className="material-symbols-outlined text-[#38DEBB] text-2xl mb-3 block">{s.icon}</span>
                                <h5 className="text-xs font-bold text-[#D6E3FF] group-hover:text-[#38DEBB] transition-colors">{s.title}</h5>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Key risks to monitor */}
                <div className="mt-8 bg-gradient-to-r from-red-500/10 to-transparent border border-red-500/20 rounded-2xl p-8">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="material-symbols-outlined text-red-400">warning</span>
                        <h4 className="font-bold text-[#D6E3FF]">Key Risks to Monitor</h4>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {['State excise unpredictability', 'Counterfeiting (~₹20–25K Cr/yr)', 'Climate & water risk', 'Digital backlash risk', 'Gen Z sobriety trend'].map(risk => (
                            <span key={risk} className="px-3 py-1.5 bg-red-500/10 border border-red-500/20 rounded-full text-xs text-red-400 font-medium">{risk}</span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export function PolicySection() {
    return (
        <section className="py-24 px-6 bg-[#0D1C32]" id="policy">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12">
                    <span className="text-xs font-medium tracking-widest text-[#ADC6FF] uppercase">Phase 04 · Regulatory Landscape</span>
                    <h2 className="text-4xl font-bold mt-2 text-[#D6E3FF]">Ease of Excise Policy</h2>
                    <p className="text-[#C1C6D7] mt-3">State-level policy evolution enabling new market opportunities.</p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 mb-16">
                    {excisePolicies.map(p => (
                        <div key={p.state} className="bg-[#041329] rounded-2xl p-8 border" style={{ borderColor: `${p.color}25` }}>
                            <div className="mb-6">
                                <div className="text-xs uppercase tracking-widest mb-1" style={{ color: `${p.color}90` }}>State Policy</div>
                                <h3 className="text-2xl font-black" style={{ color: p.color }}>{p.state}</h3>
                                <p className="text-sm text-[#8B90A0] mt-1">{p.subtitle}</p>
                            </div>
                            <ul className="space-y-4">
                                {p.points.map((point, i) => (
                                    <li key={i} className="flex gap-3 text-sm text-[#C1C6D7]">
                                        <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-black" style={{ backgroundColor: `${p.color}20`, color: p.color }}>
                                            {i + 1}
                                        </span>
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Industry Metrics */}
                <div className="bg-[#041329] rounded-2xl p-8 border border-[#ADC6FF]/10">
                    <div className="text-xs uppercase tracking-widest text-[#8B90A0] mb-6">Industry Disruption Metrics Applicable to Liquor</div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {industryMetrics.map(m => (
                            <div key={m.label} className="bg-[#0D1C32] rounded-xl p-5 border border-[#ADC6FF]/10 hover:border-[#ADC6FF]/25 transition-all group">
                                <h5 className="text-sm font-bold text-[#ADC6FF] group-hover:text-[#D6E3FF] transition-colors mb-2">{m.label}</h5>
                                <p className="text-xs text-[#8B90A0] leading-relaxed">{m.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* LDA Population Fact Box */}
                <div className="mt-8 grid md:grid-cols-2 gap-8">
                    <div className="bg-[#041329] rounded-2xl p-8 border border-[#ADC6FF]/10">
                        <div className="text-xs uppercase tracking-widest text-[#8B90A0] mb-4">LDA Population Pipeline</div>
                        <div className="space-y-4">
                            {[
                                { val: '15–20M', label: 'New LDA consumers added in India every year (IWSR / UN)' },
                                { val: '75–100M', label: 'New LDA consumers by 2030 — equivalent to all of Germany' },
                                { val: '1.4–1.6M', label: 'New LDA consumers entering market every single month' },
                                { val: '950M+', label: 'Current legal drinking age population, still growing' },
                            ].map(s => (
                                <div key={s.label} className="flex gap-4 items-start">
                                    <div className="text-xl font-black text-[#38DEBB] w-24 flex-shrink-0">{s.val}</div>
                                    <p className="text-xs text-[#8B90A0] leading-relaxed pt-1">{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-[#041329] rounded-2xl p-8 border border-[#ADC6FF]/10">
                        <div className="text-xs uppercase tracking-widest text-[#8B90A0] mb-4">Why Disruption Is Accelerating</div>
                        <div className="space-y-3">
                            {[
                                { icon: 'biotech', label: 'Technology', desc: 'Lab-grown/accelerated aging quantifies innovation velocity against traditional methods' },
                                { icon: 'gavel', label: 'Regulatory Volatility', desc: 'Liquor is a state subject in India — single policy change can wipe out a brand\'s asset value overnight' },
                                { icon: 'group', label: 'Demographic Rotation', desc: 'Gen Z moving away from high-volume, low-quality spirits toward premiumization and moderation' },
                            ].map(r => (
                                <div key={r.label} className="flex gap-3">
                                    <div className="w-8 h-8 bg-[#ADC6FF]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <span className="material-symbols-outlined text-[#ADC6FF] text-sm">{r.icon}</span>
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-[#D6E3FF]">{r.label}</div>
                                        <p className="text-xs text-[#8B90A0] mt-0.5 leading-relaxed">{r.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function ConclusionSection() {
    return (
        <section className="py-24 px-6 bg-[#041329]" id="conclusion">
            <div className="max-w-5xl mx-auto">
                <div className="bg-[#0D1C32] p-12 md:p-16 rounded-2xl border border-[#ADC6FF]/15 relative overflow-hidden">
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#ADC6FF]/8 rounded-full blur-[120px]" />
                    <div className="relative z-10 space-y-10">
                        <div>
                            <span className="text-xs font-medium tracking-widest text-[#38DEBB] uppercase">Phase 05 · Final Analysis</span>
                            <h2 className="text-4xl font-bold mt-2 text-[#D6E3FF]">Institutional Conclusions</h2>
                        </div>
                        <div className="grid md:grid-cols-2 gap-8">
                            {[
                                'Volume growth is decelerating in the lower segments while value growth is accelerating in premium tiers.',
                                'The "Middle Class" segment is fracturing into high-end consumers and utilitarian consumers.',
                                'Tech maturity in India\'s logistics is ready for D2C spirits, pending final regulatory greenlight.',
                                'Brand loyalty is being replaced by "Experience Loyalty" among consumers under 35.',
                                'RTD and No/Low-ABV are the two fastest‑growing categories — both driven by Gen Z.',
                                'Counterfeiting at ₹20,000–25,000 Cr/yr represents systemic trust failure that tech solutions (blockchain, QR) can solve.',
                            ].map((point, i) => (
                                <div key={i} className="flex gap-4">
                                    <span className="material-symbols-outlined text-[#ADC6FF] mt-0.5 flex-shrink-0">arrow_forward</span>
                                    <p className="text-sm font-medium leading-relaxed text-[#C1C6D7]">{point}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function TeamSection() {
    return (
        <section className="py-20 px-6 bg-[#010E24] border-t border-[#ADC6FF]/10" id="team">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
                <div className="space-y-6">
                    <div>
                        <span className="text-xs font-medium tracking-widest text-[#ADC6FF] uppercase">Research Execution Team</span>
                        <h3 className="text-2xl font-black text-[#D6E3FF] mt-2">The Team</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        {teamMembers.map(name => (
                            <div key={name} className="bg-[#0D1C32] rounded-xl p-4 border border-[#ADC6FF]/10 hover:border-[#ADC6FF]/30 transition-all group">
                                <div className="w-8 h-8 bg-[#ADC6FF]/10 rounded-full flex items-center justify-center mb-3">
                                    <span className="material-symbols-outlined text-[#ADC6FF] text-sm">person</span>
                                </div>
                                <div className="text-sm font-bold text-[#D6E3FF] group-hover:text-[#ADC6FF] transition-colors">{name}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="space-y-6">
                    <div>
                        <span className="text-xs font-medium tracking-widest text-[#38DEBB] uppercase">Strategic Mentorship</span>
                        <h3 className="text-2xl font-black text-[#D6E3FF] mt-2">Mentors</h3>
                    </div>
                    <div className="space-y-4">
                        {mentors.map(name => (
                            <div key={name} className="bg-[#0D1C32] rounded-xl p-6 border border-[#38DEBB]/20 hover:border-[#38DEBB]/50 transition-all group">
                                <div className="w-10 h-10 bg-[#38DEBB]/10 rounded-full flex items-center justify-center mb-3">
                                    <span className="material-symbols-outlined text-[#38DEBB]">school</span>
                                </div>
                                <div className="text-xl font-black text-[#D6E3FF] group-hover:text-[#38DEBB] transition-colors">{name}</div>
                                <div className="text-xs text-[#8B90A0] mt-1">Strategic Mentor · ISTE NITK</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export function Footer() {
    return (
        <footer className="w-full py-10 px-6 bg-[#041329] border-t border-[#ADC6FF]/10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                    <div className="text-[#ADC6FF] font-black text-sm">ISTE NITK Student Chapter</div>
                    <div className="text-[10px] text-[#ADC6FF]/30 mt-1 uppercase tracking-widest">Industry Disruption Analysis — Primer Report</div>
                </div>
                <div className="flex flex-wrap justify-center gap-6">
                    {['Overview', 'Market', 'QDI', 'Disruptions', 'Risks', 'Policy'].map(link => (
                        <a key={link} href={`#${link.toLowerCase()}`} className="text-[10px] tracking-widest uppercase text-[#ADC6FF]/40 hover:text-[#ADC6FF] underline underline-offset-4 transition-colors">
                            {link}
                        </a>
                    ))}
                </div>
                <div className="text-[10px] tracking-widest uppercase text-[#ADC6FF]/30">©2026 ISTE Global Analysis</div>
            </div>
        </footer>
    );
}
