import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Award, Download, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import AmbientOrbitCanvas from './AmbientOrbitCanvas';
import { GithubIcon, InstagramIcon, LinkedinIcon } from './SocialIcons';
import type { WorkspaceTab } from './Navbar';

interface HeroSectionProps {
  onNavigateTab: (tab: WorkspaceTab) => void;
}

export default function HeroSection({ onNavigateTab }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const jumpTo = (tab: WorkspaceTab) => {
    onNavigateTab(tab);
    document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-0 items-center overflow-hidden bg-[var(--bg-page)] py-8 sm:py-12 md:min-h-[calc(100svh-4rem)]"
    >
      {/* Ambient orbit canvas on tablet/desktop only so mobile stays clean */}
      <div className="hidden md:block" aria-hidden="true">
        <AmbientOrbitCanvas isInView={isInView} />
      </div>

      <div
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background:
            'linear-gradient(to right, var(--bg-page), var(--hero-scrim-via), var(--hero-scrim-to))',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Left: Identity & CTAs */}
          <div className="lg:col-span-7">
            <p className="font-mono-tech mb-2.5 text-[11px] font-medium tracking-[0.18em] text-[var(--accent-cyan)] sm:mb-3 sm:text-xs">
              SAP TECHNICAL CONSULTANT • 6+ YEARS
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, var(--hero-grad-from), var(--hero-grad-via), var(--hero-grad-to))',
                }}
              >
                {PROFILE.heroHeading}
              </span>
            </h1>

            <p className="mt-2.5 text-base font-semibold text-[var(--accent-hover)] sm:mt-3 sm:text-xl">
              {PROFILE.heroSubtitle}
            </p>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:mt-4 sm:text-base">
              {PROFILE.heroDescription}
            </p>

            {/* Primary CTAs */}
            <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <button
                type="button"
                onClick={() => jumpTo('experience')}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0070F2] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#00A6FF] sm:w-auto"
              >
                Explore Experience
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3">
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)] sm:px-5"
                >
                  <Download className="h-4 w-4 text-[var(--accent-hover)]" aria-hidden="true" />
                  Resume
                </a>

                <button
                  type="button"
                  onClick={() => jumpTo('contact')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-cyan)] transition-colors hover:border-[var(--accent-cyan)] sm:border-transparent sm:bg-transparent sm:hover:underline"
                >
                  Contact
                </button>
              </div>
            </div>

            {/* Mobile Minimal Strip: Certification Pill + Social Icons */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4 lg:hidden">
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)]">
                <Award className="h-3.5 w-3.5 shrink-0 text-[var(--accent-cyan)]" aria-hidden="true" />
                <span>SAP Certified Fiori Developer</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
                >
                  <LinkedinIcon size={15} aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
                >
                  <GithubIcon size={15} aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
                >
                  <InstagramIcon size={15} aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.socials.email}
                  aria-label="Email Sandeep"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
                >
                  <Mail size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Desktop Profile Snapshot */}
          <div className="hidden space-y-3.5 lg:col-span-5 lg:block">
            <div className="glass-card rounded-2xl p-4">
              <div className="flex items-center gap-1.5 font-mono-tech text-[10px] tracking-widest text-[var(--accent-cyan)]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                SAP CERTIFIED
              </div>
              <div className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                {PROFILE.certification.name}
              </div>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{PROFILE.certification.date}</p>
            </div>

            <div className="glass-card rounded-2xl p-4">
              <div className="font-mono-tech mb-2.5 text-[10px] tracking-widest text-[var(--text-muted)]">
                CORE STACK
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PROFILE.coreStack.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[var(--border-card)] bg-[var(--bg-chip)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-primary)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-card flex items-center justify-between gap-3 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-hover)]" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
                >
                  <LinkedinIcon size={15} aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
                >
                  <GithubIcon size={15} aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
                >
                  <InstagramIcon size={15} aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.socials.email}
                  aria-label="Email Sandeep"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
                >
                  <Mail size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
