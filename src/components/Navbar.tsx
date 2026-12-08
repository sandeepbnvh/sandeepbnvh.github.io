import { useState } from 'react';
import { FileDown, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import ThemeToggle from './ThemeToggle';

export type WorkspaceTab = 'experience' | 'skills' | 'contact';

interface NavbarProps {
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
}

const TAB_LINKS: { id: WorkspaceTab; label: string }[] = [
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills & Edu' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeTab, onSelectTab }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const goHome = () => {
    setMobileOpen(false);
    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
  };

  const goTab = (tab: WorkspaceTab) => {
    setMobileOpen(false);
    onSelectTab(tab);
    document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      style={{ backgroundColor: 'var(--bg-header)', borderColor: 'var(--border-subtle)' }}
      className="sticky top-0 z-50 border-b backdrop-blur-md"
    >
      <a
        href="#main-content"
        className="visually-hidden fixed left-4 top-4 z-[60] rounded-lg bg-[#0070F2] px-4 py-2 text-sm font-semibold text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            goHome();
          }}
          className="text-base font-bold tracking-tight text-[var(--text-primary)]"
        >
          Sandeep <span className="text-[var(--accent-hover)]">A N</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-1">
            <li>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  goHome();
                }}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
              >
                Overview
              </a>
            </li>
            {TAB_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#workspace-${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    goTab(item.id);
                  }}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    activeTab === item.id
                      ? 'text-[var(--accent-cyan)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="hidden items-center gap-1.5 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)] sm:inline-flex"
          >
            <FileDown className="h-3.5 w-3.5 text-[var(--accent-hover)]" aria-hidden="true" />
            Resume
          </a>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile"
          style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
          className="border-t px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            <li>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  goHome();
                }}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                Overview
              </a>
            </li>
            {TAB_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#workspace-${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    goTab(item.id);
                  }}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium ${
                    activeTab === item.id
                      ? 'bg-[var(--bg-section-alt)] text-[var(--accent-cyan)]'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] text-sm font-semibold text-[var(--text-primary)]"
              >
                <FileDown className="h-4 w-4 text-[var(--accent-hover)]" aria-hidden="true" />
                Download Resume
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
