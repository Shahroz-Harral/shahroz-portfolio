import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import {
  Mail,
  Calendar,
  Copy,
  Check,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  MessageSquare,
  MessageCircle,
} from 'lucide-react';
import { SiteHeader } from '../shared/SiteHeader';
import { SiteFooter } from '../shared/SiteFooter';
import { CalendlyWidget } from '../shared/CalendlyWidget';
import { SERVICE_OPTIONS, SITE_CONFIG, buildWhatsAppUrl } from '../../config/site';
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
    if (!EMAIL_PATTERN.test(trimmed)) {
      return 'Please enter a valid email address (e.g. alex@company.com).';
    }
  }
  if (field === 'message') {
    if (!trimmed) return 'Please briefly describe what you want to build or automate.';
    if (trimmed.length < 10) {
      return 'Please include at least 10 characters so we can scope your request.';
    }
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
  const [submitState, setSubmitState] = useState<
    'idle' | 'submitting' | 'success' | 'fallback' | 'error'
  >('idle');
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
    const subject = encodeURIComponent(
      `[MetricDevs Inquiry] ${values.service} — ${values.name || 'New Project'}`
    );
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\nCompany: ${values.company || 'N/A'}\nService Interest: ${values.service}\n\nProject Details:\n${values.message}`
    );
    return `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const buildInquiryWhatsAppHref = () => {
    const details = [
      `Hi MetricDevs! I'd like to discuss ${values.service}.`,
      values.name ? `Name: ${values.name}` : '',
      values.email ? `Email: ${values.email}` : '',
      values.company ? `Company: ${values.company}` : '',
      values.message ? `Details: ${values.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return buildWhatsAppUrl(details);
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
      const isWeb3Forms = !SITE_CONFIG.contactFormEndpoint && Boolean(SITE_CONFIG.web3FormsAccessKey);
      const payload: Record<string, string> = {
        name: values.name.trim(),
        email: values.email.trim(),
        company: values.company.trim() || 'Not provided',
        service: values.service,
        message: values.message.trim(),
        subject: `MetricDevs Inquiry: ${values.service}`,
      };
      if (isWeb3Forms) {
        payload.access_key = SITE_CONFIG.web3FormsAccessKey;
        payload.from_name = 'MetricDevs Website';
        payload.replyto = values.email.trim();
        payload.botcheck = '';
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || (isWeb3Forms && data && data.success === false)) {
        throw new Error(
          typeof data?.message === 'string' && data.message
            ? data.message
            : `HTTP ${res.status}`
        );
      }

      setSubmitState('success');
      setSubmitMessage(
        `Thank you! Your inquiry has been sent to ${SITE_CONFIG.email}. We respond within 1 business day.`
      );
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

  const inputClassName =
    'w-full min-h-[48px] text-base px-4 py-3 rounded-xl bg-[var(--surface)] border border-[var(--line-strong)] text-[var(--heading)] placeholder:text-[var(--muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF3F] focus:border-[var(--heading)] transition-colors';

  return (
    <div className="bg-[var(--bg)] text-[var(--text)] font-sans antialiased selection:bg-[#D4FF3F] selection:text-[#111111] relative overflow-x-clip min-h-screen flex flex-col justify-between transition-colors duration-200">
      <div className="site-scroll-progress" aria-hidden="true" />

      <SiteHeader
        activePage="contact"
        onOpenBookCall={() => setCalendlyModalOpen(true)}
        onOpenAria={() => setAriaOpen(true)}
      />

      <main className="relative z-10 flex-1">
        {/* Framed Dot-Grid Page Banner matching Services & Blog */}
        <header className="pt-[88px] sm:pt-[96px] px-2 sm:px-4">
          <div className="max-w-[1440px] mx-auto rounded-[24px] sm:rounded-[28px] bg-[var(--surface)] automara-dot-grid border border-[var(--line)] px-5 sm:px-10 pt-10 sm:pt-14 pb-16 sm:pb-20 text-center">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--card)] border border-[var(--line-strong)] text-xs font-semibold">
                <li>
                  <a
                    href="/"
                    className="text-[var(--heading)] hover:text-[var(--hl-text)] transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li aria-hidden="true" className="opacity-40">
                  /
                </li>
                <li className="text-[var(--muted)]">Contact</li>
              </ol>
            </nav>

            <div className="mb-4">
              <span className="eyebrow eyebrow--center">CONTACT METRICDEVS</span>
            </div>

            <h1 className="h1-automara text-[var(--heading)] max-w-[820px] mx-auto mb-5 [text-wrap:balance]">
              Let&apos;s scope your next{' '}
              <span className="text-[var(--hl-text)]">AI system.</span>
            </h1>

            <p className="max-w-[600px] mx-auto text-base sm:text-[18px] text-[var(--text)] leading-relaxed">
              Send us your workflow requirements or book a 30-minute strategy call directly via Calendly.
            </p>
          </div>
        </header>

        {/* Direct Email, WhatsApp & Scheduling Summary Strip overlapping banner */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-10 pb-20 sm:pb-28 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-8 sm:mb-10">
            <div className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 flex items-center justify-between gap-4 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-[#D4FF3F] text-[#111111] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
                    Direct Agency Email
                  </div>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-sm sm:text-base font-bold text-[var(--heading)] hover:text-[var(--hl-text)] transition-colors truncate block"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-mono font-bold bg-[var(--card-2)] border border-[var(--line-strong)] text-[var(--heading)] hover:bg-[#D4FF3F] hover:text-[#111111] hover:border-[#111111]/20 transition-colors shrink-0 cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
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

            <div className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 flex items-center justify-between gap-4 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-[#25D366]/15 text-[#15803D] dark:text-[#25D366] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
                    WhatsApp Direct
                  </div>
                  <a
                    href={buildWhatsAppUrl("Hi MetricDevs! I'd like to discuss an AI project.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base font-bold text-[var(--heading)] hover:text-[#15803D] dark:hover:text-[#25D366] transition-colors truncate block"
                  >
                    {SITE_CONFIG.whatsappDisplay}
                  </a>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl("Hi MetricDevs! I'd like to discuss an AI project.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-mono font-bold bg-[#25D366] text-[#0A1A0F] hover:opacity-90 transition-opacity shrink-0"
              >
                <span>Chat</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-[20px] bg-[#111111] dark:bg-[#191C17] border border-[#111111] dark:border-[#D4FF3F]/25 text-white p-6 flex items-center justify-between gap-4 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#D4FF3F] text-[#111111] flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#D4FF3F]">
                    Instant Scheduling
                  </div>
                  <div className="text-sm sm:text-base font-bold text-white">
                    30-Min Discovery Call
                  </div>
                </div>
              </div>

              <a
                href="#book"
                className="btn-x btn-x--lime !py-1.5 !pl-4 !pr-1.5 !gap-2 text-xs shrink-0"
              >
                <span>Pick a Time</span>
                <span className="btn-x__icon !w-8 !h-8" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>
          </div>

          {/* Two-Column Contact Form + Calendly Inline Widget */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Left Column: Accessible Project Inquiry Form */}
            <section className="reveal lg:col-span-6 rounded-[24px] bg-[var(--card)] border border-[var(--line)] p-6 sm:p-8 shadow-[var(--shadow-card)]">
              <h2
                id="contact-form-title"
                className="font-display text-2xl font-bold tracking-tight text-[var(--heading)] mb-2"
              >
                Send a Project Inquiry
              </h2>
              <p className="text-sm text-[var(--text)] mb-6">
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
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-semibold text-[var(--heading)]"
                  >
                    Full Name{' '}
                    <span className="text-[var(--hl-text)]" aria-hidden="true">
                      *
                    </span>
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
                    aria-describedby={
                      touched.name && errors.name ? 'contact-name-error' : undefined
                    }
                    placeholder="Alex Morgan"
                    className={inputClassName}
                  />
                  {touched.name && errors.name && (
                    <p
                      id="contact-name-error"
                      className="flex items-center gap-1.5 text-xs text-[var(--danger)]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Work Email */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-semibold text-[var(--heading)]"
                  >
                    Work Email{' '}
                    <span className="text-[var(--hl-text)]" aria-hidden="true">
                      *
                    </span>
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
                    aria-describedby={
                      touched.email && errors.email ? 'contact-email-error' : undefined
                    }
                    placeholder="alex@company.com"
                    className={inputClassName}
                  />
                  {touched.email && errors.email && (
                    <p
                      id="contact-email-error"
                      className="flex items-center gap-1.5 text-xs text-[var(--danger)]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Company */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-company"
                    className="text-sm font-semibold text-[var(--heading)]"
                  >
                    Company / Organization{' '}
                    <span className="text-xs font-normal text-[var(--muted)]">
                      (Optional)
                    </span>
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
                    className={inputClassName}
                  />
                </div>

                {/* Service Interest */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-service"
                    className="text-sm font-semibold text-[var(--heading)]"
                  >
                    Service Interest
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={values.service}
                    onChange={(e) => handleFieldChange('service', e.target.value)}
                    className={inputClassName}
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
                  <label
                    htmlFor="contact-message"
                    className="text-sm font-semibold text-[var(--heading)]"
                  >
                    Project Details{' '}
                    <span className="text-[var(--hl-text)]" aria-hidden="true">
                      *
                    </span>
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
                    aria-describedby={
                      touched.message && errors.message
                        ? 'contact-message-error'
                        : 'contact-message-help'
                    }
                    placeholder="Briefly describe your workflow, tools you currently use, and target timeline..."
                    className="w-full text-base px-4 py-3 rounded-xl bg-[var(--surface)] border border-[var(--line-strong)] text-[var(--heading)] placeholder:text-[var(--muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF3F] focus:border-[var(--heading)] transition-colors resize-y"
                  />
                  <span id="contact-message-help" className="text-xs text-[var(--muted)]">
                    At least 10 characters. Avoid sharing sensitive credentials or API keys.
                  </span>
                  {touched.message && errors.message && (
                    <p
                      id="contact-message-error"
                      className="flex items-center gap-1.5 text-xs text-[var(--danger)]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="btn-x btn-x--accent w-full justify-between disabled:opacity-60"
                >
                  <span>
                    {submitState === 'submitting' ? 'Sending Inquiry…' : 'Send Inquiry'}
                  </span>
                  <span className="btn-x__icon" aria-hidden="true">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>

                <div className="flex items-center justify-center pt-1">
                  <a
                    href={buildInquiryWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[#15803D] dark:hover:text-[#25D366] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Prefer WhatsApp? Send this message directly →</span>
                  </a>
                </div>

                {/* Status Announcement Region */}
                {submitState !== 'idle' && submitState !== 'submitting' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`rounded-xl p-4 text-xs leading-relaxed border ${
                      submitState === 'success'
                        ? 'bg-[#D4FF3F]/15 border-[var(--hl-text)]/40 text-[var(--heading)]'
                        : 'bg-[var(--surface)] border-[var(--line-strong)] text-[var(--heading)]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {submitState === 'success' ? (
                        <CheckCircle2
                          className="w-4 h-4 text-[var(--success)] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertCircle
                          className="w-4 h-4 text-[var(--hl-text)] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <div className="space-y-2.5">
                        <p>{submitMessage}</p>
                        {(submitState === 'fallback' || submitState === 'error') && (
                          <div className="flex flex-wrap gap-2">
                            <a
                              href={buildInquiryWhatsAppHref()}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#25D366] text-[#0A1A0F] font-semibold"
                            >
                              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Send on WhatsApp</span>
                            </a>
                            <a
                              href={buildMailtoHref()}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-white dark:text-[#111111] font-semibold"
                            >
                              Send via Email App →
                            </a>
                            <button
                              type="button"
                              onClick={() => setCalendlyModalOpen(true)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--card)] border border-[var(--line-strong)] text-[var(--heading)] font-semibold cursor-pointer"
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
              className="reveal d-1 lg:col-span-6 rounded-[24px] bg-[var(--card)] border border-[var(--line)] p-6 sm:p-8 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--heading)] mb-1">
                    Schedule via Calendly
                  </h2>
                  <p className="text-sm text-[var(--text)]">
                    Book a 30-minute discovery &amp; architecture session directly on our calendar.
                  </p>
                </div>
                {SITE_CONFIG.calendlyUrl && (
                  <a
                    href={SITE_CONFIG.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono font-bold text-[var(--hl-text)] hover:underline shrink-0"
                  >
                    Open Tab ↗
                  </a>
                )}
              </div>

              <CalendlyWidget active={calendlyInView} minHeight={640} />
            </section>
          </div>
        </section>
      </main>

      <SiteFooter onOpenBookCall={() => setCalendlyModalOpen(true)} />

      {/* Floating MetrikAI Advisor Trigger matching Home, Services, and Blog */}
      <aside className="fixed bottom-6 right-6 z-40" id="floating-aria">
        <button
          type="button"
          onClick={() => setAriaOpen(true)}
          aria-label="Open MetrikAI Architecture Advisor"
          className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] shadow-xl hover:scale-105 transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D4FF3F]/60 cursor-pointer"
        >
          <MessageSquare className="w-6 h-6" aria-hidden="true" />
          <span className="absolute right-16 px-3 py-1.5 rounded-lg bg-[#111111] text-white text-[11px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg border border-white/10">
            Ask MetrikAI Advisor
          </span>
        </button>
      </aside>

      {calendlyModalOpen && (
        <Suspense fallback={null}>
          <CalendlyModal
            isOpen={calendlyModalOpen}
            onClose={() => setCalendlyModalOpen(false)}
          />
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
