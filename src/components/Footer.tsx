import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
      className="border-t py-5"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-6">
        <span>
          <strong className="font-semibold text-[var(--text-primary)]">{PROFILE.name}</strong> —{' '}
          {PROFILE.title}
        </span>
        <span>Designed &amp; Developed by Sandeep A N • &copy; {year}</span>
      </div>
    </footer>
  );
}
