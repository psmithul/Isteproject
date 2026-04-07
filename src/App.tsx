
import React from 'react';
import { TopNav, SideNav } from './components/Nav';
import { HeroSection, MarketSection } from './components/Sections';
import { QDISection, DisruptionsSection } from './components/QDI';
import { RisksSection, PolicySection, ConclusionSection, TeamSection, Footer } from './components/Other';

export default function App() {
  return (
    <div className="font-body bg-background text-on-background min-h-screen">
      <TopNav />
      <SideNav />
      <main className="xl:ml-60 pt-16">
        <HeroSection />
        <MarketSection />
        <QDISection />
        <DisruptionsSection />
        <RisksSection />
        <PolicySection />
        <ConclusionSection />
        <TeamSection />
        <Footer />
      </main>
    </div>
  );
}
