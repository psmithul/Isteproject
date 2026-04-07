
import React, { useState } from 'react';
import { qdiFormula, qdiScoring, disruptionMetrics } from '../data';

export function QDISection() {
    const [hoveredMetric, setHoveredMetric] = useState<string | null>(null);

    const overallQDI = (disruptionMetrics.reduce((s, m) => s + m.qdi, 0) / disruptionMetrics.length / 100).toFixed(2);

    return (
        <section className="py-24 px-6 bg-[#0D1C32]" id="qdi">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16 text-center">
                    <span className="text-xs font-medium tracking-widest text-[#38DEBB] uppercase">Proprietary Metric · Primer Report</span>
                    <h2 className="text-4xl font-bold mt-2 text-[#D6E3FF]">Quantitative Disruption Index</h2>
                    <p className="text-[#C1C6D7] mt-3 max-w-2xl mx-auto">A scored index (0 to 1) measuring how intensely a trend is disrupting an industry across 5 standardized parameters.</p>
                </div>

                {/* Formula */}
                <div className="bg-[#041329] border border-[#ADC6FF]/15 rounded-2xl p-8 mb-12 text-center">
                    <div className="text-xs text-[#8B90A0] uppercase tracking-widest mb-3">QDI Formula</div>
                    <div className="font-mono text-sm md:text-base text-[#ADC6FF] leading-relaxed">{qdiFormula}</div>
                    <p className="text-xs text-[#8B90A0] mt-3">Based on Christensen's Innovator's Dilemma (1997) + IWSR Disruption Scoring Framework (2022) + Deloitte Disruption Index Methodology</p>
                </div>

                {/* Parameters */}
                <div className="grid md:grid-cols-5 gap-4 mb-12">
                    {[
                        { param: 'Market Growth Rate', weight: '25%', desc: 'Primary signal — fastest proof of disruption', icon: 'trending_up' },
                        { param: 'Incumbent Share Loss', weight: '25%', desc: 'Direct evidence — disruption confirmed only when big players lose', icon: 'arrow_downward' },
                        { param: 'Consumer Adoption Speed', weight: '20%', desc: 'Measures irreversibility — fast = hard to reverse', icon: 'speed' },
                        { param: 'Regulatory Barrier Ease', weight: '15%', desc: 'Secondary — enables spread but not cause', icon: 'gavel' },
                        { param: 'New Entrant Count', weight: '15%', desc: 'Proxy for intensity — but entrants can fail', icon: 'add_business' },
                    ].map(p => (
                        <div key={p.param} className="bg-[#112036] rounded-xl p-5 border border-[#ADC6FF]/10 hover:border-[#ADC6FF]/30 transition-all group">
                            <span className="material-symbols-outlined text-[#ADC6FF] text-xl mb-3 block">{p.icon}</span>
                            <div className="text-xl font-black text-[#38DEBB] mb-1">{p.weight}</div>
                            <div className="text-sm font-bold text-[#D6E3FF] mb-2">{p.param}</div>
                            <p className="text-[10px] text-[#8B90A0]">{p.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Score Legend */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                    {qdiScoring.map(q => (
                        <div key={q.level} className="bg-[#041329] rounded-xl p-4 border border-[#ADC6FF]/10">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: q.color }} />
                                <span className="text-sm font-bold text-[#D6E3FF]">{q.level}</span>
                            </div>
                            <div className="text-lg font-black" style={{ color: q.color }}>{q.label}</div>
                            <p className="text-[10px] text-[#8B90A0] mt-1">{q.desc}</p>
                        </div>
                    ))}
                </div>

                {/* QDI Radar — All Metrics */}
                <div className="bg-[#041329] rounded-2xl p-8 border border-[#ADC6FF]/10">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                        <div>
                            <h3 className="text-xl font-bold text-[#D6E3FF]">Disruption Metrics Summary</h3>
                            <p className="text-[#8B90A0] text-xs mt-1">Hover a metric to highlight it</p>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-black text-[#ADC6FF]">{overallQDI}</div>
                            <div className="text-[10px] text-[#8B90A0] uppercase tracking-widest">Portfolio Avg QDI</div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {disruptionMetrics.map(m => (
                            <div
                                key={m.id}
                                className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-200 cursor-pointer ${hoveredMetric === m.id ? 'bg-[#112036]' : 'hover:bg-[#112036]/50'}`}
                                onMouseEnter={() => setHoveredMetric(m.id)}
                                onMouseLeave={() => setHoveredMetric(null)}
                            >
                                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${m.color}20` }}>
                                    <span className="material-symbols-outlined text-sm" style={{ color: m.color }}>{m.icon}</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-center mb-1.5">
                                        <span className="text-sm font-medium text-[#D6E3FF] truncate">{m.name}</span>
                                        <span className="text-sm font-black ml-2 flex-shrink-0" style={{ color: m.color }}>{m.qdi} / 100</span>
                                    </div>
                                    <div className="w-full h-2 bg-[#27354C] rounded-full overflow-hidden">
                                        <div
                                            className="h-full rounded-full transition-all duration-700"
                                            style={{ width: `${m.qdi}%`, backgroundColor: m.color }}
                                        />
                                    </div>
                                </div>
                                <div className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded flex-shrink-0 ${m.qdi >= 80 ? 'bg-red-500/20 text-red-400' : 'bg-orange-500/20 text-orange-400'}`}>
                                    {m.qdi >= 80 ? 'Very High' : 'High'}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export function DisruptionsSection() {
    const [selected, setSelected] = useState(disruptionMetrics[0].id);
    const metric = disruptionMetrics.find(m => m.id === selected)!;

    return (
        <section className="py-24 px-6" id="disruptions">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12">
                    <span className="text-xs font-medium tracking-widest text-[#ADC6FF] uppercase">Phase 02 · Disruption Catalysts</span>
                    <h2 className="text-4xl font-bold mt-2 text-[#D6E3FF]">Key Disruption Trends</h2>
                    <p className="text-[#C1C6D7] mt-3 max-w-2xl">Click any trend to explore its definition, data points, and QDI breakdown.</p>
                </div>

                {/* Selector Pills */}
                <div className="flex flex-wrap gap-2 mb-8">
                    {disruptionMetrics.map(m => (
                        <button
                            key={m.id}
                            onClick={() => setSelected(m.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all border ${selected === m.id ? 'text-[#041329] border-transparent' : 'bg-transparent border-[#ADC6FF]/20 text-[#ADC6FF]/60 hover:border-[#ADC6FF]/40 hover:text-[#ADC6FF]'}`}
                            style={selected === m.id ? { backgroundColor: m.color, borderColor: m.color } : {}}
                        >
                            <span className="material-symbols-outlined text-sm">{m.icon}</span>
                            {m.name}
                        </button>
                    ))}
                </div>

                {/* Detail Card */}
                <div className="grid lg:grid-cols-5 gap-8">
                    {/* Left: Info */}
                    <div className="lg:col-span-3 space-y-6">
                        <div className="bg-[#0D1C32] rounded-2xl p-8 border" style={{ borderColor: `${metric.color}30` }}>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${metric.color}20` }}>
                                    <span className="material-symbols-outlined text-2xl" style={{ color: metric.color }}>{metric.icon}</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-[#D6E3FF]">{metric.name}</h3>
                                    <div className="flex items-center gap-2 mt-0.5">
                                        <div className="text-sm font-black" style={{ color: metric.color }}>QDI: {metric.qdi} / 100</div>
                                        <span className="text-[10px] px-2 py-0.5 rounded font-bold" style={{ backgroundColor: `${metric.color}20`, color: metric.color }}>
                                            {metric.qdi >= 80 ? 'Very High Disruption' : 'High Disruption'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <div className="text-xs uppercase tracking-widest text-[#8B90A0] mb-1">Definition</div>
                                    <p className="text-sm text-[#C1C6D7] leading-relaxed">{metric.definition}</p>
                                </div>
                                <div>
                                    <div className="text-xs uppercase tracking-widest text-[#8B90A0] mb-1">Why Disruptive</div>
                                    <p className="text-sm text-[#C1C6D7] leading-relaxed">{metric.whyDisruptive}</p>
                                </div>
                            </div>
                        </div>

                        {/* Data Points */}
                        <div className="bg-[#0D1C32] rounded-2xl p-8 border border-[#ADC6FF]/10">
                            <div className="text-xs uppercase tracking-widest text-[#8B90A0] mb-4">Key Data Points</div>
                            <ul className="space-y-3">
                                {metric.dataPoints.map((dp, i) => (
                                    <li key={i} className="flex gap-3 text-sm text-[#C1C6D7]">
                                        <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold" style={{ backgroundColor: `${metric.color}20`, color: metric.color }}>
                                            {i + 1}
                                        </span>
                                        {dp}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right: QDI Breakdown */}
                    <div className="lg:col-span-2 bg-[#0D1C32] rounded-2xl p-8 border border-[#ADC6FF]/10">
                        <div className="text-xs uppercase tracking-widest text-[#8B90A0] mb-6">QDI Calculation Breakdown</div>
                        <div className="text-5xl font-black text-center mb-6" style={{ color: metric.color }}>
                            {metric.total}
                        </div>
                        <div className="text-center text-xs text-[#8B90A0] uppercase tracking-widest mb-8">Total Score / 100</div>

                        <div className="space-y-5">
                            {metric.qdiBreakdown.map((b, i) => (
                                <div key={i} className="space-y-1.5">
                                    <div className="flex justify-between text-xs">
                                        <span className="text-[#C1C6D7]">{b.param}</span>
                                        <span className="font-bold text-[#ADC6FF]">{b.weighted.toFixed(2)}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="text-[10px] text-[#8B90A0] w-8">{b.weight}%</div>
                                        <div className="flex-1 h-1.5 bg-[#27354C] rounded-full overflow-hidden">
                                            <div className="h-full rounded-full" style={{ width: `${b.score * 10}%`, backgroundColor: metric.color }} />
                                        </div>
                                        <div className="text-[10px] font-bold w-6" style={{ color: metric.color }}>{b.score}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 pt-6 border-t border-[#ADC6FF]/10">
                            <div className="flex justify-between items-center">
                                <span className="text-xs uppercase tracking-widest text-[#8B90A0]">QDI Score</span>
                                <span className="text-xl font-black" style={{ color: metric.color }}>{metric.total} / 100</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Grid summary of all 7 */}
                <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {disruptionMetrics.map(m => (
                        <button
                            key={m.id}
                            onClick={() => setSelected(m.id)}
                            className={`bg-[#0D1C32] p-6 rounded-xl border text-left hover:scale-[1.01] transition-all ${selected === m.id ? 'scale-[1.01]' : ''}`}
                            style={{ borderColor: selected === m.id ? m.color : 'rgba(173,198,255,0.1)' }}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <span className="material-symbols-outlined text-xl" style={{ color: m.color }}>{m.icon}</span>
                                <span className="text-xs font-black px-2 py-0.5 rounded" style={{ backgroundColor: `${m.color}20`, color: m.color }}>
                                    {m.qdi}
                                </span>
                            </div>
                            <h5 className="text-sm font-bold text-[#D6E3FF] mb-2">{m.name}</h5>
                            <div className="w-full h-1 bg-[#27354C] rounded-full">
                                <div className="h-full rounded-full" style={{ width: `${m.qdi}%`, backgroundColor: m.color }} />
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
