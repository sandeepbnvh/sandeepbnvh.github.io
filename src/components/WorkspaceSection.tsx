import { useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCES,
  FORMSPREE_FORM_ID,
  PROFILE,
  SKILL_GROUPS,
} from '../data/portfolioData';
import type { WorkspaceTab } from './Navbar';

interface WorkspaceSectionProps {
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
}

const TABS: { id: WorkspaceTab; label: string }[] = [
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FieldName = keyof FormState;

export default function WorkspaceSection({ activeTab, onSelectTab }: WorkspaceSectionProps) {
  // On mobile (< md), only one experience card is expanded at a time (default PwC India)
  const [expandedExpId, setExpandedExpId] = useState<string>('pwc');

  const [formState, setFormState] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const validateField = (field: FieldName, value: string): string => {
    const trimmed = value.trim();
    if (field === 'name' && !trimmed) return 'Please enter your name.';
    if (field === 'email') {
      if (!trimmed) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return 'Please enter a valid email address.';
      }
    }
    if (field === 'subject' && !trimmed) return 'Please enter a subject.';
    if (field === 'message' && !trimmed) return 'Please enter your message.';
    return '';
  };

  const handleChange = (field: FieldName, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      const msg = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: msg || undefined }));
    }
  };

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const msg = validateField(field, formState[field]);
    setErrors((prev) => ({ ...prev, [field]: msg || undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const newErrors: Partial<Record<FieldName, string>> = {};
    (['name', 'email', 'subject', 'message'] as FieldName[]).forEach((field) => {
      const msg = validateField(field, formState[field]);
      if (msg) newErrors[field] = msg;
    });

    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      if (newErrors.name) nameRef.current?.focus();
      else if (newErrors.email) emailRef.current?.focus();
      else if (newErrors.subject) subjectRef.current?.focus();
      else if (newErrors.message) messageRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formState.name.trim(),
          email: formState.email.trim(),
          subject: formState.subject.trim(),
          message: formState.message.trim(),
        }),
      });
      if (response.ok) {
        setSubmitSuccess(true);
        setFormState({ name: '', email: '', subject: '', message: '' });
        setTouched({});
        setErrors({});
      } else {
        setSubmitError('Unable to send message right now. Please email sandeep.bnvh@gmail.com.');
      }
    } catch {
      setSubmitError('Network error while sending message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="workspace"
      style={{ backgroundColor: 'var(--bg-section-alt)', borderColor: 'var(--border-subtle)' }}
      className="flex min-h-0 flex-col justify-start border-t py-8 sm:py-12 md:min-h-[calc(100svh-8.5rem)] md:justify-center"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:mb-7 sm:flex-row sm:items-center sm:gap-4">
          <h2 className="text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
            Background &amp; Contact
          </h2>

          {/* Full-width 3-segment switcher on mobile, compact inline on tablet/desktop */}
          <div
            role="tablist"
            aria-label="Portfolio sections"
            className="grid grid-cols-3 gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] p-1 sm:inline-flex"
          >
            {TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`workspace-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`workspace-panel-${tab.id}`}
                  onClick={() => onSelectTab(tab.id)}
                  className={`min-h-[42px] cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:min-h-[38px] sm:px-4 ${
                    selected
                      ? 'bg-[#0070F2] text-white'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Experience (Accordion on mobile, 2x2 grid on desktop) */}
        {activeTab === 'experience' && (
          <div
            id="workspace-panel-experience"
            role="tabpanel"
            aria-labelledby="workspace-tab-experience"
            className="grid gap-3 md:grid-cols-2 md:gap-4"
          >
            {EXPERIENCES.map((exp) => {
              const isMobileExpanded = expandedExpId === exp.id;
              return (
                <article
                  key={exp.id}
                  className="glass-card flex flex-col justify-between rounded-2xl p-4 sm:p-5"
                >
                  <div>
                    {/* Mobile accordion header button */}
                    <button
                      type="button"
                      onClick={() => setExpandedExpId(isMobileExpanded ? '' : exp.id)}
                      aria-expanded={isMobileExpanded}
                      className="flex w-full cursor-pointer items-start justify-between gap-2 text-left md:hidden"
                    >
                      <div className="min-w-0">
                        <span className="font-mono-tech text-[11px] font-medium text-[var(--accent-cyan)]">
                          {exp.duration}
                        </span>
                        <h3 className="mt-0.5 text-sm font-bold text-[var(--text-primary)]">
                          {exp.role} — {exp.company}
                        </h3>
                        <p className="text-xs text-[var(--text-muted)]">
                          {exp.client} • {exp.location}
                        </p>
                      </div>
                      <span className="mt-1 shrink-0 text-[var(--text-muted)]">
                        {isMobileExpanded ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {/* Desktop static header */}
                    <div className="hidden md:block">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono-tech text-[11px] font-medium text-[var(--accent-cyan)]">
                          {exp.duration}
                        </span>
                        <span className="text-[11px] text-[var(--text-muted)]">{exp.location}</span>
                      </div>
                      <h3 className="mt-2 text-base font-bold text-[var(--text-primary)]">
                        {exp.role}
                      </h3>
                      <p className="text-xs font-semibold text-[var(--accent-hover)]">
                        {exp.company} • {exp.client}
                      </p>
                    </div>

                    {/* Details: collapsible on mobile, always open on md+ */}
                    <div className={isMobileExpanded ? 'block' : 'hidden md:block'}>
                      <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--text-muted)] sm:mt-3.5 sm:space-y-2">
                        {exp.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-hover)]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-3 sm:mt-4">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text-primary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Tab 2: Skills & Education */}
        {activeTab === 'skills' && (
          <div
            id="workspace-panel-skills"
            role="tabpanel"
            aria-labelledby="workspace-tab-skills"
            className="space-y-3 sm:space-y-4"
          >
            <div className="grid gap-3 md:grid-cols-3 md:gap-4">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id} className="glass-card rounded-2xl p-4 sm:p-5">
                  <h3 className="mb-2.5 text-sm font-bold text-[var(--accent-cyan)]">
                    {group.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-3 md:grid-cols-4 md:gap-4">
              <div className="glass-card rounded-2xl border-[var(--accent-cyan)]/35 p-4">
                <div className="mb-1 flex items-center gap-1.5 font-mono-tech text-[10px] text-[var(--accent-cyan)]">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  CERTIFICATION
                </div>
                <p className="text-xs font-bold text-[var(--text-primary)]">
                  {PROFILE.certification.name}
                </p>
                <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                  {PROFILE.certification.date}
                </p>
              </div>

              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="glass-card rounded-2xl p-4">
                  <div className="mb-1 flex items-center justify-between text-[10px] text-[var(--text-muted)]">
                    <GraduationCap
                      className="h-3.5 w-3.5 text-[var(--accent-hover)]"
                      aria-hidden="true"
                    />
                    <span className="font-mono-tech">{edu.date}</span>
                  </div>
                  <p className="text-xs font-bold text-[var(--text-primary)]">{edu.degree}</p>
                  <p className="mt-0.5 text-[11px] text-[var(--accent-cyan)]">{edu.institution}</p>
                  <p className="text-[11px] text-[var(--text-muted)]">{edu.location}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Contact */}
        {activeTab === 'contact' && (
          <div
            id="workspace-panel-contact"
            role="tabpanel"
            aria-labelledby="workspace-tab-contact"
            className="grid gap-4 lg:grid-cols-12 lg:gap-6"
          >
            <div className="glass-card space-y-3 rounded-2xl p-4 sm:p-6 lg:col-span-5">
              <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                Let&apos;s Connect
              </h3>
              <p className="text-xs text-[var(--text-muted)] sm:text-sm">
                Reach out directly or send a quick message below.
              </p>
              <div className="space-y-2.5 pt-1 text-sm">
                <a
                  href={PROFILE.socials.email}
                  className="flex min-h-[36px] items-center gap-3 text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent-hover)]" aria-hidden="true" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="flex min-h-[36px] items-center gap-3 text-[var(--text-muted)] hover:text-[var(--accent-cyan)]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[var(--accent-hover)]" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </a>
                <div className="flex min-h-[36px] items-center gap-3 text-[var(--text-muted)]">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-hover)]" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-4 sm:p-6 lg:col-span-7">
              <div role="status" aria-live="polite" className="sr-only">
                {submitSuccess ? 'Your message was sent successfully.' : submitError ?? ''}
              </div>

              {submitSuccess ? (
                <div className="py-8 text-center">
                  <CheckCircle2
                    className="mx-auto mb-3 h-9 w-9 text-[var(--accent-cyan)]"
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">Message Sent</h3>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    Thank you! Sandeep will get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitSuccess(false)}
                    className="mt-4 min-h-[44px] cursor-pointer rounded-lg border border-[var(--border-subtle)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-cyan)]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  action={`https://formspree.io/f/${FORMSPREE_FORM_ID}`}
                  method="POST"
                  noValidate
                  aria-label="Contact form"
                  className="space-y-3"
                >
                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-2 text-xs text-red-500"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1 block text-xs font-semibold text-[var(--text-primary)]"
                      >
                        Name <span aria-hidden="true" className="text-[var(--accent-cyan)]">*</span>
                      </label>
                      <input
                        ref={nameRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        enterKeyHint="next"
                        value={formState.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        aria-invalid={Boolean(touched.name && errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-2 text-base text-[var(--text-primary)] focus:border-[var(--accent-cyan)] focus:outline-none sm:text-sm"
                      />
                      {touched.name && errors.name && (
                        <p id="contact-name-error" className="mt-1 text-xs text-red-500">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1 block text-xs font-semibold text-[var(--text-primary)]"
                      >
                        Email <span aria-hidden="true" className="text-[var(--accent-cyan)]">*</span>
                      </label>
                      <input
                        ref={emailRef}
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        value={formState.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        aria-invalid={Boolean(touched.email && errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className="min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-2 text-base text-[var(--text-primary)] focus:border-[var(--accent-cyan)] focus:outline-none sm:text-sm"
                      />
                      {touched.email && errors.email && (
                        <p id="contact-email-error" className="mt-1 text-xs text-red-500">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1 block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      Subject <span aria-hidden="true" className="text-[var(--accent-cyan)]">*</span>
                    </label>
                    <input
                      ref={subjectRef}
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      enterKeyHint="next"
                      value={formState.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      onBlur={() => handleBlur('subject')}
                      aria-invalid={Boolean(touched.subject && errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      className="min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-2 text-base text-[var(--text-primary)] focus:border-[var(--accent-cyan)] focus:outline-none sm:text-sm"
                    />
                    {touched.subject && errors.subject && (
                      <p id="contact-subject-error" className="mt-1 text-xs text-red-500">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1 block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      Message <span aria-hidden="true" className="text-[var(--accent-cyan)]">*</span>
                    </label>
                    <textarea
                      ref={messageRef}
                      id="contact-message"
                      name="message"
                      rows={3}
                      required
                      value={formState.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      onBlur={() => handleBlur('message')}
                      aria-invalid={Boolean(touched.message && errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-2 text-base text-[var(--text-primary)] focus:border-[var(--accent-cyan)] focus:outline-none sm:text-sm"
                    />
                    {touched.message && errors.message && (
                      <p id="contact-message-error" className="mt-1 text-xs text-red-500">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0070F2] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#00A6FF] disabled:opacity-60 sm:w-auto sm:text-xs"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    {submitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
