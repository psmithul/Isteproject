
import React from 'react';
import { marketStats, segments, majorPlayers, valueChain } from '../data';

export function HeroSection() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-6" id="overview">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#ADC6FF]/8 rounded-full blur-[150px]" />
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#38DEBB]/8 rounded-full blur-[120px]" />
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #adc6ff 1px, transparent 0)', backgroundSize: '40px 40px' }} />
            </div>

            <div className="relative z-10 max-w-5xl text-center space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#112036] border border-[#ADC6FF]/20">
                    <span className="w-2 h-2 rounded-full bg-[#38DEBB] animate-pulse" />
                    <span className="text-xs font-medium tracking-widest text-[#ADC6FF] uppercase">ISTE NITK Institutional Research · Primer Report</span>
                </div>

                <h1 className="text-5xl md:text-7xl xl:text-8xl font-black tracking-tighter leading-[0.9] text-[#D6E3FF]">
                    <span className="block">Industry</span>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ADC6FF] via-[#4B8EFF] to-[#38DEBB]">Disruption</span>
                    <span className="block text-4xl md:text-5xl xl:text-6xl font-light text-[#ADC6FF]/60 mt-2">Analysis — Liquor</span>
                </h1>

                <p className="text-lg text-[#C1C6D7] max-w-2xl mx-auto font-light leading-relaxed">
                    A multi-layered Quantitative Disruption Index (QDI) analysis of market shifts, behavioural evolution, and regulatory volatility within the Indian alcoholic beverage landscape.
                </p>

                {/* Live KPI Strip */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 max-w-3xl mx-auto">
                    {[
                        { val: marketStats.indiaMarket, label: 'India Market Size' },
                        { val: marketStats.cagr, label: 'CAGR (2024–2030)' },
                        { val: marketStats.newDrinkersPerYear, label: 'New Drinkers/Year' },
                        { val: '7 Trends', label: 'QDI Metrics Analysed' },
                    ].map(kpi => (
                        <div key={kpi.label} className="bg-[#112036]/80 border border-[#ADC6FF]/15 rounded-xl p-4">
                            <div className="text-2xl font-black text-[#ADC6FF]">{kpi.val}</div>
                            <div className="text-[10px] text-[#8B90A0] uppercase tracking-widest mt-1">{kpi.label}</div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center gap-4 pt-4">
                    <a href="#disruptions" className="px-8 py-4 bg-gradient-to-r from-[#ADC6FF] to-[#4B8EFF] text-[#002E69] font-bold rounded-xl hover:scale-[1.02] transition-transform text-sm">
                        Explore Disruptions
                    </a>
                    <a href="#qdi" className="px-8 py-4 bg-[#ADC6FF]/10 border border-[#ADC6FF]/20 text-[#ADC6FF] font-bold rounded-xl hover:bg-[#ADC6FF]/15 transition-colors text-sm">
                        View QDI Scores
                    </a>
                </div>
            </div>
        </section>
    );
}

export function MarketSection() {
    return (
        <section className="py-24 px-6 bg-[#041329] relative overflow-hidden" id="market">
            <div className="absolute right-0 top-0 w-1/3 h-full" style={{ background: 'linear-gradient(180deg, rgba(75,142,255,0.06) 0%, transparent 100%)' }} />
            <div className="max-w-7xl mx-auto">
                <div className="mb-16">
                    <span className="text-xs font-medium tracking-widest text-[#ADC6FF] uppercase">Phase 01 · Market Intelligence</span>
                    <h2 className="text-4xl font-bold mt-2 text-[#D6E3FF]">Indian Liquor Market Overview</h2>
                    <p className="text-[#C1C6D7] mt-3 max-w-2xl">Three-tier system: Producer → Distributor → Retailer. Heavily regulated — excise, licensing, age laws.</p>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
                    {[
                        { val: '$1.17T', label: 'Global Spirits Market (2023)', color: '#ADC6FF' },
                        { val: '$56B', label: 'India Market Size', color: '#38DEBB' },
                        { val: '7.8%', label: 'India CAGR', color: '#BDF4FF' },
                        { val: '6B L', label: 'Annual Consumption (India)', color: '#ADC6FF' },
                    ].map(s => (
                        <div key={s.label} className="bg-[#112036] rounded-xl p-6 border border-[#ADC6FF]/10">
                            <div className="text-3xl font-black" style={{ color: s.color }}>{s.val}</div>
                            <div className="text-[10px] text-[#8B90A0] uppercase tracking-widest mt-2">{s.label}</div>
                        </div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Segment Allocation */}
                    <div className="bg-[#112036] p-8 rounded-xl border border-[#ADC6FF]/10 space-y-6">
                        <h4 className="font-bold text-[#8B90A0] uppercase text-xs tracking-widest">Segment Allocation</h4>
                        <div className="space-y-5">
                            {segments.map((seg) => (
                                <div key={seg.name} className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[#D6E3FF]">{seg.name}</span>
                                        <span className="font-bold text-[#ADC6FF]">{seg.share}%</span>
                                    </div>
                                    <div className="text-[10px] text-[#8B90A0]">{seg.size} · CAGR {seg.cagr}</div>
                                    <div className="w-full h-2 bg-[#27354C] rounded-full overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-[#ADC6FF] to-[#4B8EFF] rounded-full transition-all duration-700" style={{ width: `${seg.share}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Volume Projections */}
                    <div className="lg:col-span-2 bg-[#112036] p-8 rounded-xl border border-[#ADC6FF]/10">
                        <div className="flex justify-between mb-6">
                            <div>
                                <h4 className="font-bold text-[#8B90A0] uppercase text-xs tracking-widest">Volume Projections</h4>
                                <p className="text-[10px] text-[#8B90A0] mt-1">Vodka: 7M → 10M cases by 2028 · RTD: $75M → $200M+ by 2030</p>
                            </div>
                            <div className="flex gap-4">
                                <span className="flex items-center gap-1 text-[10px] text-[#8B90A0]"><span className="w-2 h-2 bg-[#ADC6FF] rounded-full" /> IMFL</span>
                                <span className="flex items-center gap-1 text-[10px] text-[#8B90A0]"><span className="w-2 h-2 bg-[#38DEBB] rounded-full" /> RTD</span>
                            </div>
                        </div>
                        {/* Fixed-height container so percentage bar heights resolve correctly */}
                        <div className="relative" style={{ height: '192px' }}>
                            <div className="absolute inset-0 flex items-end gap-3">
                                {[
                                    { imfl: 35, rtd: 8, year: 2025 },
                                    { imfl: 42, rtd: 14, year: 2026 },
                                    { imfl: 52, rtd: 24, year: 2027 },
                                    { imfl: 65, rtd: 40, year: 2028 },
                                    { imfl: 78, rtd: 60, year: 2029 },
                                    { imfl: 92, rtd: 80, year: 2030 },
                                ].map((d) => (
                                    <div key={d.year} className="flex-1 flex items-end gap-1" style={{ height: '100%' }}>
                                        <div
                                            className="flex-1 rounded-t-sm"
                                            style={{
                                                height: `${d.imfl}%`,
                                                background: 'linear-gradient(to top, rgba(173,198,255,0.85), #4B8EFF)',
                                            }}
                                            title={`IMFL ${d.year}`}
                                        />
                                        <div
                                            className="flex-1 rounded-t-sm"
                                            style={{
                                                height: `${d.rtd}%`,
                                                background: 'linear-gradient(to top, rgba(56,222,187,0.7), #38DEBB)',
                                            }}
                                            title={`RTD ${d.year}`}
                                        />
                                    </div>
                                ))}
                            </div>
                            {/* Year labels below */}
                            <div className="absolute bottom-0 left-0 right-0 flex gap-3" style={{ transform: 'translateY(20px)' }}>
                                {[2025, 2026, 2027, 2028, 2029, 2030].map((yr) => (
                                    <div key={yr} className="flex-1 text-center text-[9px] text-[#8B90A0]">{yr}</div>
                                ))}
                            </div>
                        </div>
                        <div style={{ height: '24px' }} />
                    </div>
                </div>

                {/* Major Players */}
                <div className="mt-12">
                    <h4 className="font-bold text-[#8B90A0] uppercase text-xs tracking-widest mb-6">Major Players — India</h4>
                    <div className="grid md:grid-cols-3 gap-4">
                        {majorPlayers.map((p, i) => (
                            <div key={p.company} className="bg-[#0D1C32] rounded-xl p-6 border border-[#ADC6FF]/10 hover:border-[#ADC6FF]/30 transition-all group">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="text-2xl font-black text-[#ADC6FF]">#{i + 1}</div>
                                    <div className="px-3 py-1 bg-[#ADC6FF]/10 rounded-full text-[10px] text-[#ADC6FF] font-bold">{p.share}</div>
                                </div>
                                <h5 className="font-bold text-[#D6E3FF] mb-1 group-hover:text-[#ADC6FF] transition-colors">{p.company}</h5>
                                <div className="text-xl font-black text-[#38DEBB] mb-2">{p.revenue}</div>
                                <p className="text-xs text-[#8B90A0]">{p.brands}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Value Chain */}
                <div className="mt-12">
                    <h4 className="font-bold text-[#8B90A0] uppercase text-xs tracking-widest mb-6">Value Chain Margins</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
                        {valueChain.map((vc, i) => (
                            <div key={vc.stage} className="bg-[#0D1C32] rounded-xl p-4 border border-[#ADC6FF]/10 text-center hover:border-[#ADC6FF]/30 transition-all">
                                <div className="text-xs font-bold text-[#ADC6FF] mb-1">{vc.stage}</div>
                                {vc.margin && <div className="text-lg font-black text-[#38DEBB]">{vc.margin}</div>}
                                <p className="text-[9px] text-[#8B90A0] mt-2 leading-relaxed">{vc.details}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
