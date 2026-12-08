import { useState } from 'react';
import Navbar, { type WorkspaceTab } from './components/Navbar';
import HeroSection from './components/HeroSection';
import WorkspaceSection from './components/WorkspaceSection';
import Footer from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('experience');

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <Navbar activeTab={activeTab} onSelectTab={setActiveTab} />

      <main id="main-content" tabIndex={-1}>
        <HeroSection onNavigateTab={setActiveTab} />
        <WorkspaceSection activeTab={activeTab} onSelectTab={setActiveTab} />
      </main>

      <Footer />
    </div>
  );
}
