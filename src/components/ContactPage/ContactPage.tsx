import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Mail, Calendar, Copy, Check, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { SiteHeader } from '../shared/SiteHeader';
import { SiteFooter } from '../shared/SiteFooter';
import { CalendlyWidget } from '../shared/CalendlyWidget';
import { SERVICE_OPTIONS, SITE_CONFIG } from '../../config/site';
import { useScrollReveal } from '../../utils/useScrollReveal';

const CalendlyModal = lazy(() =>
  import('../shared/CalendlyModal').then((m) => ({ default: m.CalendlyModal }))
);
const AriaDrawer = lazy(() =>
  import('../shared/AriaDrawer').then((m) => ({ default: m.AriaDrawer }))
);

interface FormValues {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
  botcheck: string;
}

type FieldName = 'name' | 'email' | 'message';
type FormErrors = Partial<Record<FieldName, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: FieldName, value: string): string | undefined {
  const trimmed = value.trim();
  if (field === 'name') {
    if (!trimmed) return 'Please enter your full name.';
    if (trimmed.length < 2) return 'Name must be at least 2 characters.';
  }
  if (field === 'email') {
    if (!trimmed) return 'Please enter your work or business email.';
    if (!EMAIL_PATTERN.test(trimmed)) return 'Please enter a valid email address (e.g. alex@company.com).';
  }
  if (field === 'message') {
    if (!trimmed) return 'Please briefly describe what you want to build or automate.';
    if (trimmed.length < 10) return 'Please include at least 10 characters so we can scope your request.';
  }
  return undefined;
}

export const ContactPage: React.FC = () => {
  const [calendlyModalOpen, setCalendlyModalOpen] = useState(false);
  const [ariaOpen, setAriaOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useScrollReveal();

  // Lazy-activate inline Calendly widget when section approaches viewport
  const calendlySectionRef = useRef<HTMLDivElement>(null);
  const [calendlyInView, setCalendlyInView] = useState(false);

  useEffect(() => {
    const target = calendlySectionRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCalendlyInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // Pre-select service from ?service=<slug>
  const [values, setValues] = useState<FormValues>(() => {
    let defaultService = SERVICE_OPTIONS[0].label;
    if (typeof window !== 'undefined') {
      const param = new URLSearchParams(window.location.search).get('service');
      const matched = SERVICE_OPTIONS.find((opt) => opt.slug === param);
      if (matched) defaultService = matched.label;
    }
    return {
      name: '',
      email: '',
      company: '',
      service: defaultService,
      message: '',
      botcheck: '',
    };
  });

  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'fallback' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  const handleFieldChange = (field: keyof FormValues, nextVal: string) => {
    setValues((prev) => ({ ...prev, [field]: nextVal }));
    if (field === 'name' || field === 'email' || field === 'message') {
      if (errors[field]) {
        const nextErr = validateField(field, nextVal);
        setErrors((prev) => ({ ...prev, [field]: nextErr }));
      }
    }
  };

  const handleFieldBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Clipboard fallback ignored; mailto link remains visible
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[MetricDevs Inquiry] ${values.service} — ${values.name || 'New Project'}`);
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\nCompany: ${values.company || 'N/A'}\nService Interest: ${values.service}\n\nProject Details:\n${values.message}`
    );
    return `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check
    if (values.botcheck) return;

    const nextErrors: FormErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      message: validateField('message', values.message),
    };
    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameInputRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailInputRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageInputRef.current?.focus();
      return;
    }

    // If no external form backend key/endpoint is configured yet, offer direct mailto launch cleanly
    const endpoint = SITE_CONFIG.contactFormEndpoint
      ? SITE_CONFIG.contactFormEndpoint
      : SITE_CONFIG.web3FormsAccessKey
      ? 'https://api.web3forms.com/submit'
      : '';

    if (!endpoint) {
      setSubmitState('fallback');
      setSubmitMessage(
        `Instant web submission is currently being finalized. Click "Send via Email App" below to email ${SITE_CONFIG.email} with your filled details, or book a discovery call.`
      );
      return;
    }

    setSubmitState('submitting');
    setSubmitMessage('');

    try {
      const payload: Record<string, string> = {
        name: values.name.trim(),
        email: values.email.trim(),
        company: values.company.trim() || 'Not provided',
        service: values.service,
        message: values.message.trim(),
        subject: `MetricDevs Inquiry: ${values.service}`,
      };
      if (SITE_CONFIG.web3FormsAccessKey) {
        payload.access_key = SITE_CONFIG.web3FormsAccessKey;
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      setSubmitState('success');
      setSubmitMessage(`Thank you! Your inquiry has been sent to ${SITE_CONFIG.email}. We respond within 1 business day.`);
      setValues((prev) => ({ ...prev, name: '', email: '', company: '', message: '' }));
      setTouched({});
      setErrors({});
    } catch {
      setSubmitState('error');
      setSubmitMessage(
        `We could not send your form automatically right now. Please email ${SITE_CONFIG.email} directly or book a slot on Calendly.`
      );
    }
  };

  return (
    <div className="bg-[#FCFCFB] dark:bg-[#0A0E0C] text-[#111310] dark:text-[#F3F5F4] font-sans antialiased selection:bg-emerald-600 selection:text-white relative overflow-x-hidden min-h-screen flex flex-col justify-between transition-colors duration-200">
      {/* Atmospheric Swiss Grid & Soft Glow */}
      <div
        className="fixed inset-0 pointer-events-none z-0 max-w-7xl mx-auto border-x border-black/[0.03] dark:border-white/[0.04] bg-swiss-grid"
        aria-hidden="true"
      />
      <div
        className="fixed -top-24 -left-48 w-[520px] h-[720px] rounded-full pointer-events-none z-0 bg-gradient-to-br from-[#E6EFE2]/50 via-[#F2F8EE]/30 to-transparent dark:from-emerald-950/25 dark:via-emerald-900/10 blur-3xl"
        aria-hidden="true"
      />

      <SiteHeader
        activePage="contact"
        onOpenBookCall={() => setCalendlyModalOpen(true)}
        onOpenAria={() => setAriaOpen(true)}
      />

      <main className="relative z-10 flex-1 pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Hero Header */}
          <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-500/15 dark:border-emerald-500/20 mb-5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-[#111310] dark:text-[#F3F5F4] font-mono">
                CONTACT METRICDEVS
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#111310] dark:text-[#F3F5F4] leading-[1.12] mb-4">
              Let&apos;s scope your next AI system.
            </h1>

            <p className="text-base sm:text-lg text-[#60645E] dark:text-[#9BA3A0] leading-relaxed">
              Send us your workflow requirements or book a 30-minute strategy call directly via Calendly.
            </p>
          </div>

          {/* Direct Email & Scheduling Summary Strip */}
          <div className="reveal grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
            <div className="rounded-2xl bg-white dark:bg-[#111714] border border-black/[0.08] dark:border-white/[0.08] p-6 flex items-center justify-between gap-4 shadow-xs">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-[#E5F8EE] dark:bg-[#122A1E] border border-emerald-500/20 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-emerald-700 dark:text-[#34D399]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#60645E] dark:text-[#9BA3A0]">
                    Direct Agency Email
                  </div>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-base sm:text-lg font-bold text-[#111310] dark:text-white hover:text-emerald-700 dark:hover:text-[#34D399] transition-colors truncate block"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono font-medium bg-[#F4F5F2] dark:bg-[#1A231E] border border-black/[0.08] dark:border-white/10 hover:border-emerald-500/40 transition-colors shrink-0 cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-[#34D399]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#111714] border border-black/[0.08] dark:border-white/[0.08] p-6 flex items-center justify-between gap-4 shadow-xs">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#E5F8EE] dark:bg-[#122A1E] border border-emerald-500/20 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 text-emerald-700 dark:text-[#34D399]" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#60645E] dark:text-[#9BA3A0]">
                    Instant Scheduling
                  </div>
                  <div className="text-base sm:text-lg font-bold text-[#111310] dark:text-white">
                    30-Min Discovery Call
                  </div>
                </div>
              </div>

              <a
                href="#book"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold bg-[#111916] dark:bg-[#10B981] text-white dark:text-[#0A0E0C] hover:bg-emerald-950 dark:hover:bg-[#34D399] transition-colors shrink-0"
              >
                <span>Pick a Time</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Two-Column Contact Form + Calendly Inline Widget */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Accessible Project Inquiry Form */}
            <section className="reveal lg:col-span-6 rounded-[24px] bg-white dark:bg-[#111714] border border-black/[0.08] dark:border-white/[0.08] p-6 sm:p-8 shadow-sm">
              <h2 id="contact-form-title" className="font-display text-2xl font-bold tracking-tight mb-2">
                Send a Project Inquiry
              </h2>
              <p className="text-sm text-[#60645E] dark:text-[#9BA3A0] mb-6">
                Tell us what slows your team down. Typical response within 1 business day.
              </p>

              <form
                method="POST"
                aria-labelledby="contact-form-title"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="botcheck"
                  value={values.botcheck}
                  onChange={(e) => handleFieldChange('botcheck', e.target.value)}
                  tabIndex={-1}
                  aria-hidden="true"
                  autoComplete="off"
                  className="hidden"
                />

                {/* Full Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="text-sm font-semibold text-[#111310] dark:text-[#F3F5F4]">
                    Full Name <span className="text-emerald-700 dark:text-[#34D399]" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    maxLength={100}
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    onBlur={() => handleFieldBlur('name')}
                    aria-invalid={Boolean(touched.name && errors.name)}
                    aria-describedby={touched.name && errors.name ? 'contact-name-error' : undefined}
                    placeholder="Alex Morgan"
                    className="w-full min-h-[48px] text-base px-4 py-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0E1411] border border-black/15 dark:border-white/15 text-[#111310] dark:text-white placeholder-[#737B77] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus:border-emerald-600 transition-colors"
                  />
                  {touched.name && errors.name && (
                    <p id="contact-name-error" className="flex items-center gap-1.5 text-xs text-red-700 dark:text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Work Email */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-email" className="text-sm font-semibold text-[#111310] dark:text-[#F3F5F4]">
                    Work Email <span className="text-emerald-700 dark:text-[#34D399]" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={emailInputRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="next"
                    maxLength={120}
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    onBlur={() => handleFieldBlur('email')}
                    aria-invalid={Boolean(touched.email && errors.email)}
                    aria-describedby={touched.email && errors.email ? 'contact-email-error' : undefined}
                    placeholder="alex@company.com"
                    className="w-full min-h-[48px] text-base px-4 py-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0E1411] border border-black/15 dark:border-white/15 text-[#111310] dark:text-white placeholder-[#737B77] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus:border-emerald-600 transition-colors"
                  />
                  {touched.email && errors.email && (
                    <p id="contact-email-error" className="flex items-center gap-1.5 text-xs text-red-700 dark:text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Company */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-company" className="text-sm font-semibold text-[#111310] dark:text-[#F3F5F4]">
                    Company / Organization <span className="text-xs font-normal text-[#60645E] dark:text-[#9BA3A0]">(Optional)</span>
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    enterKeyHint="next"
                    maxLength={100}
                    value={values.company}
                    onChange={(e) => handleFieldChange('company', e.target.value)}
                    placeholder="Acme Corp"
                    className="w-full min-h-[48px] text-base px-4 py-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0E1411] border border-black/15 dark:border-white/15 text-[#111310] dark:text-white placeholder-[#737B77] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus:border-emerald-600 transition-colors"
                  />
                </div>

                {/* Service Interest */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-service" className="text-sm font-semibold text-[#111310] dark:text-[#F3F5F4]">
                    Service Interest
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={values.service}
                    onChange={(e) => handleFieldChange('service', e.target.value)}
                    className="w-full min-h-[48px] text-base px-4 py-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0E1411] border border-black/15 dark:border-white/15 text-[#111310] dark:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus:border-emerald-600 transition-colors"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.slug} value={opt.label}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Project Details */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className="text-sm font-semibold text-[#111310] dark:text-[#F3F5F4]">
                    Project Details <span className="text-emerald-700 dark:text-[#34D399]" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    ref={messageInputRef}
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    maxLength={2000}
                    enterKeyHint="done"
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    onBlur={() => handleFieldBlur('message')}
                    aria-invalid={Boolean(touched.message && errors.message)}
                    aria-describedby={touched.message && errors.message ? 'contact-message-error' : 'contact-message-help'}
                    placeholder="Briefly describe your workflow, tools you currently use, and target timeline..."
                    className="w-full text-base px-4 py-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0E1411] border border-black/15 dark:border-white/15 text-[#111310] dark:text-white placeholder-[#737B77] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus:border-emerald-600 transition-colors resize-y"
                  />
                  <span id="contact-message-help" className="text-xs text-[#60645E] dark:text-[#9BA3A0]">
                    At least 10 characters. Avoid sharing sensitive credentials or API keys.
                  </span>
                  {touched.message && errors.message && (
                    <p id="contact-message-error" className="flex items-center gap-1.5 text-xs text-red-700 dark:text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#111916] dark:bg-[#10B981] text-white dark:text-[#0A0E0C] text-sm font-semibold hover:bg-emerald-950 dark:hover:bg-[#34D399] disabled:opacity-60 transition-all cursor-pointer"
                >
                  <span>{submitState === 'submitting' ? 'Sending Inquiry…' : 'Send Inquiry'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                {/* Status Announcement Region */}
                {submitState !== 'idle' && submitState !== 'submitting' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`rounded-xl p-4 text-xs leading-relaxed border ${
                      submitState === 'success'
                        ? 'bg-[#E5F8EE] dark:bg-[#122A1E] border-emerald-500/30 text-[#111916] dark:text-[#E8F8F0]'
                        : 'bg-amber-50 dark:bg-amber-950/30 border-amber-500/30 text-[#111916] dark:text-amber-100'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {submitState === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-[#34D399] shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <div className="space-y-2.5">
                        <p>{submitMessage}</p>
                        {(submitState === 'fallback' || submitState === 'error') && (
                          <div className="flex flex-wrap gap-2">
                            <a
                              href={buildMailtoHref()}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#111916] dark:bg-[#10B981] text-white dark:text-[#0A0E0C] font-semibold"
                            >
                              Send via Email App →
                            </a>
                            <button
                              type="button"
                              onClick={() => setCalendlyModalOpen(true)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#16201A] border border-black/10 dark:border-white/15 font-semibold cursor-pointer"
                            >
                              Book on Calendly
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </section>

            {/* Right Column: Inline Calendly Scheduling Widget */}
            <section
              id="book"
              ref={calendlySectionRef}
              className="reveal d-1 lg:col-span-6 rounded-[24px] bg-white dark:bg-[#111714] border border-black/[0.08] dark:border-white/[0.08] p-6 sm:p-8 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight mb-1">
                    Schedule via Calendly
                  </h2>
                  <p className="text-sm text-[#60645E] dark:text-[#9BA3A0]">
                    Book a 30-minute discovery &amp; architecture session directly on our calendar.
                  </p>
                </div>
                {SITE_CONFIG.calendlyUrl && (
                  <a
                    href={SITE_CONFIG.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono font-semibold text-emerald-800 dark:text-[#34D399] hover:underline shrink-0"
                  >
                    Open Tab ↗
                  </a>
                )}
              </div>

              <CalendlyWidget active={calendlyInView} minHeight={640} />
            </section>
          </div>
        </div>
      </main>

      <SiteFooter onOpenBookCall={() => setCalendlyModalOpen(true)} />

      {calendlyModalOpen && (
        <Suspense fallback={null}>
          <CalendlyModal isOpen={calendlyModalOpen} onClose={() => setCalendlyModalOpen(false)} />
        </Suspense>
      )}

      {ariaOpen && (
        <Suspense fallback={null}>
          <AriaDrawer
            isOpen={ariaOpen}
            onClose={() => setAriaOpen(false)}
            onOpenBookCall={() => setCalendlyModalOpen(true)}
          />
        </Suspense>
      )}
    </div>
  );
};
