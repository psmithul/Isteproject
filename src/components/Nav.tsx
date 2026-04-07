
import React, { useState } from 'react';

const navLinks = [
    { href: '#overview', label: 'Overview' },
    { href: '#market', label: 'Market' },
    { href: '#qdi', label: 'QDI' },
    { href: '#disruptions', label: 'Disruptions' },
    { href: '#risks', label: 'Risks' },
    { href: '#policy', label: 'Policy' },
    { href: '#team', label: 'Team' },
];

const sideItems = [
    { icon: 'analytics', label: 'Market Dynamics', href: '#market' },
    { icon: 'bar_chart', label: 'QDI Index', href: '#qdi' },
    { icon: 'change_circle', label: 'Disruptions', href: '#disruptions' },
    { icon: 'gavel', label: 'Policy Impact', href: '#policy' },
    { icon: 'warning', label: 'Risk Matrix', href: '#risks' },
    { icon: 'people', label: 'Team', href: '#team' },
];

export function TopNav() {
    const [active, setActive] = useState('#overview');
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full z-50 bg-[#041329]/80 backdrop-blur-2xl border-b border-[#ADC6FF]/15 flex justify-between items-center px-6 h-16 shadow-2xl shadow-black/30">
            <div className="flex items-center gap-3">
                <img alt="ISTE NITK Logo" className="h-8 w-auto object-contain" src="https://iste.nitk.ac.in/static/media/logo.9d5fe76d.png" />
                <span className="text-base font-black tracking-tighter text-[#ADC6FF] uppercase hidden sm:block">ISTE NITK</span>
            </div>

            <div className="hidden lg:flex space-x-6 items-center">
                {navLinks.map(link => (
                    <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setActive(link.href)}
                        className={`font-medium text-sm transition-all duration-200 pb-0.5 ${active === link.href ? 'text-[#4B8EFF] border-b-2 border-[#4B8EFF]' : 'text-[#ADC6FF]/60 hover:text-[#ADC6FF]'}`}
                    >
                        {link.label}
                    </a>
                ))}
            </div>

            <div className="flex items-center gap-3">
                <a href="#disruptions" className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#ADC6FF]/10 text-[#ADC6FF] text-xs font-bold rounded-lg border border-[#ADC6FF]/20 hover:bg-[#ADC6FF]/20 transition-all">
                    <span className="material-symbols-outlined text-sm">analytics</span>
                    View QDI
                </a>
                <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden text-[#ADC6FF]">
                    <span className="material-symbols-outlined">{menuOpen ? 'close' : 'menu'}</span>
                </button>
            </div>

            {menuOpen && (
                <div className="absolute top-16 left-0 right-0 bg-[#041329]/95 backdrop-blur-2xl border-b border-[#ADC6FF]/15 p-4 flex flex-col gap-3 lg:hidden">
                    {navLinks.map(link => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => { setActive(link.href); setMenuOpen(false); }}
                            className="text-[#ADC6FF]/70 hover:text-[#ADC6FF] py-2 text-sm font-medium"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
}

export function SideNav() {
    const [active, setActive] = useState('#market');
    return (
        <aside className="hidden xl:flex fixed left-0 top-16 h-[calc(100vh-64px)] w-60 bg-[#041329]/60 backdrop-blur-3xl flex-col p-5 space-y-6 z-40 border-r border-[#ADC6FF]/10">
            <div>
                <div className="text-[#ADC6FF] text-xs uppercase tracking-widest opacity-50 mb-1">Navigation</div>
                <div className="text-[#ADC6FF] font-mono text-[10px] opacity-30">IDA_SYSTEM_v2.0</div>
            </div>
            <div className="flex flex-col gap-1">
                {sideItems.map(item => (
                    <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setActive(item.href)}
                        className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 text-xs font-medium uppercase tracking-wide ${active === item.href ? 'bg-[#ADC6FF]/10 text-[#4B8EFF] border-l-2 border-[#4B8EFF]' : 'text-[#ADC6FF]/40 hover:bg-[#ADC6FF]/5 hover:text-[#ADC6FF]/80'}`}
                    >
                        <span className="material-symbols-outlined text-base">{item.icon}</span>
                        {item.label}
                    </a>
                ))}
            </div>
            <div className="mt-auto pt-4 border-t border-[#ADC6FF]/10">
                <div className="text-[10px] text-[#ADC6FF]/30 uppercase tracking-widest">ISTE Institutional Research</div>
                <div className="text-[10px] text-[#ADC6FF]/20 mt-1">© 2026 — Primer Report</div>
            </div>
        </aside>
    );
}
