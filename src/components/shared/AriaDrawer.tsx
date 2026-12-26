import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport, type UIMessage } from 'ai';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Mail,
  MessageCircle,
  RotateCcw,
  Square,
  AlertCircle,
} from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../../config/site';

interface AriaDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBookCall?: () => void;
}

const MAX_INPUT_CHARS = 1000;
const STORAGE_KEY = 'metricdevs_metrikai_chat_v1';
const MAX_PERSISTED_MESSAGES = 24;

const INITIAL_MESSAGES: UIMessage[] = [
  {
    id: 'metrikai-welcome',
    role: 'assistant',
    parts: [
      {
        type: 'text',
        text: "Hello! I'm MetrikAI, the MetricDevs AI Architecture Advisor. Ask me about our 9 AI services, share your project goal so I can pass it to our team, or reach us directly on WhatsApp or Calendly.",
      },
    ],
  },
];

function loadPersistedMessages(): UIMessage[] {
  if (typeof window === 'undefined') return INITIAL_MESSAGES;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_MESSAGES;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return INITIAL_MESSAGES;
    const valid = parsed.filter(
      (m): m is UIMessage =>
        Boolean(m) &&
        typeof m === 'object' &&
        typeof (m as UIMessage).id === 'string' &&
        ((m as UIMessage).role === 'user' || (m as UIMessage).role === 'assistant') &&
        Array.isArray((m as UIMessage).parts)
    );
    return valid.length > 0 ? valid.slice(-MAX_PERSISTED_MESSAGES) : INITIAL_MESSAGES;
  } catch {
    return INITIAL_MESSAGES;
  }
}

function savePersistedMessages(msgs: UIMessage[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(msgs.slice(-MAX_PERSISTED_MESSAGES))
    );
  } catch {
    // Ignore storage quota / private browsing errors
  }
}

function clearPersistedMessages(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

const QUICK_PROMPTS = [
  'Which AI services do you offer?',
  'I want to book a consultation call',
  'How do chatbots book appointments?',
  'Tell me about AI voice agents',
];

function isSafeHref(href: string): boolean {
  if (href.startsWith('/')) return true;
  if (href.startsWith('mailto:')) return true;
  try {
    const parsed = new URL(href);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  // Supports **bold**, `code`, and [label](url) safely without innerHTML
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenRegex);
  return parts.map((segment, i) => {
    if (segment.startsWith('**') && segment.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold">
          {segment.slice(2, -2)}
        </strong>
      );
    }
    if (segment.startsWith('`') && segment.endsWith('`')) {
      return (
        <code
          key={i}
          className="px-1 py-0.5 rounded bg-black/[0.06] dark:bg-white/10 font-mono text-[11px]"
        >
          {segment.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = segment.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, rawHref] = linkMatch;
      if (isSafeHref(rawHref)) {
        const isExternal = !rawHref.startsWith('/');
        return (
          <a
            key={i}
            href={rawHref}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            className="underline font-medium text-emerald-800 dark:text-[#D4FF3F] hover:opacity-80"
          >
            {label}
          </a>
        );
      }
      return <span key={i}>{label}</span>;
    }
    return <React.Fragment key={i}>{segment}</React.Fragment>;
  });
}

function FormattedMessageText({ text }: { text: string }) {
  const lines = text.split('\n');
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul key={`${keyPrefix}-ul`} className="list-disc pl-4 space-y-1 my-1.5">
        {listItems.map((item, idx) => (
          <li key={idx}>{renderInlineFormatting(item)}</li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();
    if (/^[-*•]\s+/.test(trimmed)) {
      listItems.push(trimmed.replace(/^[-*•]\s+/, ''));
      return;
    }
    flushList(`line-${idx}`);
    if (!trimmed) return;
    blocks.push(
      <p key={`p-${idx}`} className={blocks.length > 0 ? 'mt-1.5' : ''}>
        {renderInlineFormatting(trimmed)}
      </p>
    );
  });
  flushList('end');

  return <div className="leading-relaxed">{blocks}</div>;
}

interface ServiceToolOutput {
  found?: boolean;
  slug?: string;
  name?: string;
  shortDesc?: string;
  url?: string;
  results?: Array<{ stat: string; label: string }>;
}

interface ContactToolOutput {
  reason?: string;
  recommendedService?: string | null;
  whatsappNumber?: string;
  whatsappUrl?: string;
  calendlyUrl?: string;
  contactUrl?: string;
}

interface LeadToolOutput {
  status?: 'sent' | 'fallback';
  message?: string;
  name?: string;
  service?: string;
  whatsappUrl?: string;
  whatsappNumber?: string;
  mailtoUrl?: string;
  calendlyUrl?: string;
}

export const AriaDrawer: React.FC<AriaDrawerProps> = ({ isOpen, onClose, onOpenBookCall }) => {
  const [inputVal, setInputVal] = useState('');
  const endOfMessagesRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: '/api/chat',
      }),
    []
  );

  const initialMessages = useMemo(() => loadPersistedMessages(), []);

  const { messages, sendMessage, status, error, stop, setMessages, clearError } = useChat({
    id: 'metricdevs-metrikai',
    messages: initialMessages,
    transport,
  });

  useEffect(() => {
    if (status === 'ready' && messages.length > 0) {
      savePersistedMessages(messages);
    }
  }, [messages, status]);

  const isBusy = status === 'submitted' || status === 'streaming';

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, status, error, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 120);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleSend = (userText: string) => {
    const trimmed = userText.trim();
    if (!trimmed || isBusy || trimmed.length > MAX_INPUT_CHARS) return;
    if (error) clearError();
    setInputVal('');
    void sendMessage({ text: trimmed });
  };

  const handleReset = () => {
    if (isBusy) stop();
    if (error) clearError();
    clearPersistedMessages();
    setMessages(INITIAL_MESSAGES);
    setInputVal('');
  };

  const openBookCall = () => {
    if (onOpenBookCall) {
      onClose();
      onOpenBookCall();
    } else {
      window.location.href = '/contact#book';
    }
  };

  const defaultWhatsAppUrl = buildWhatsAppUrl(
    "Hi MetricDevs! I'd like to learn about your AI services and book a consultation."
  );

  if (!isOpen) return null;

  const renderToolPart = (part: Record<string, unknown>, key: string) => {
    const type = String(part.type || '');
    const state = String(part.state || '');

    if (state === 'input-streaming' || state === 'input-available') {
      const label =
        type === 'tool-submitProjectLead'
          ? 'Sending your project inquiry…'
          : type === 'tool-getServiceDetails'
          ? 'Looking up service details…'
          : 'Preparing contact options…';
      return (
        <div
          key={key}
          className="mt-2 px-3 py-2 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.08] dark:border-white/10 text-[11px] font-mono text-gray-600 dark:text-gray-300"
        >
          {label}
        </div>
      );
    }

    if (state !== 'output-available') return null;

    if (type === 'tool-getServiceDetails') {
      const out = (part.output ?? {}) as ServiceToolOutput;
      if (!out.found || !out.url || !isSafeHref(out.url)) return null;
      return (
        <div
          key={key}
          className="mt-2.5 p-3 rounded-xl bg-white dark:bg-[#0E1411] border border-emerald-600/20 dark:border-[#D4FF3F]/25 space-y-2"
        >
          <div className="font-semibold text-[12px] text-[#111916] dark:text-[#F3F5F4]">
            {out.name}
          </div>
          {out.shortDesc && (
            <p className="text-[11px] text-gray-600 dark:text-gray-300 leading-snug">
              {out.shortDesc}
            </p>
          )}
          {Array.isArray(out.results) && out.results.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {out.results.slice(0, 2).map((r, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded-full bg-emerald-500/10 dark:bg-[#D4FF3F]/10 text-emerald-800 dark:text-[#D4FF3F] text-[10px] font-mono"
                >
                  {r.stat} {r.label}
                </span>
              ))}
            </div>
          )}
          <a
            href={out.url}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 dark:text-[#D4FF3F] hover:underline"
          >
            <span>Explore {out.name}</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      );
    }

    if (type === 'tool-offerContactOptions') {
      const out = (part.output ?? {}) as ContactToolOutput;
      const waHref = out.whatsappUrl && isSafeHref(out.whatsappUrl) ? out.whatsappUrl : defaultWhatsAppUrl;
      return (
        <div
          key={key}
          className="mt-2.5 p-3 rounded-xl bg-white dark:bg-[#0E1411] border border-emerald-600/20 dark:border-[#D4FF3F]/25 space-y-2.5"
        >
          <div className="text-[11px] font-semibold text-[#111916] dark:text-[#F3F5F4]">
            {out.reason || 'Choose how you would like to connect:'}
          </div>
          <div className="flex flex-col gap-1.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#25D366] text-[#0A1A0F] font-semibold text-[11px] hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Message on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={openBookCall}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#111916] dark:bg-[#D4FF3F] text-white dark:text-[#111111] font-semibold text-[11px] hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Book 30-Min Call (Calendly)</span>
            </button>
            <a
              href={out.contactUrl && isSafeHref(out.contactUrl) ? out.contactUrl : '/contact'}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-black/15 dark:border-white/15 text-[#111916] dark:text-[#F3F5F4] font-medium text-[11px] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Open Contact Form</span>
            </a>
          </div>
        </div>
      );
    }

    if (type === 'tool-submitProjectLead') {
      const out = (part.output ?? {}) as LeadToolOutput;
      const waHref = out.whatsappUrl && isSafeHref(out.whatsappUrl) ? out.whatsappUrl : defaultWhatsAppUrl;
      const isSent = out.status === 'sent';
      return (
        <div
          key={key}
          className={`mt-2.5 p-3 rounded-xl border space-y-2 ${
            isSent
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500/30'
              : 'bg-white dark:bg-[#0E1411] border-amber-500/30'
          }`}
        >
          <div className="flex items-start gap-2">
            {isSent ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-[#D4FF3F] shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <div className="space-y-0.5">
              <div className="text-[11px] font-semibold text-[#111916] dark:text-[#F3F5F4]">
                {isSent ? 'Project Inquiry Sent!' : 'Send Your Pre-Filled Brief'}
              </div>
              {out.message && (
                <p className="text-[11px] text-gray-700 dark:text-gray-300 leading-snug">
                  {out.message}
                </p>
              )}
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#25D366] text-[#0A1A0F] font-semibold text-[11px] hover:opacity-90"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            {out.mailtoUrl && isSafeHref(out.mailtoUrl) && (
              <a
                href={out.mailtoUrl}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-black/15 dark:border-white/20 text-[#111916] dark:text-[#F3F5F4] font-semibold text-[11px]"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Email App</span>
              </a>
            )}
            <button
              type="button"
              onClick={openBookCall}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#111916] dark:bg-[#D4FF3F] text-white dark:text-[#111111] font-semibold text-[11px] cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Book Call</span>
            </button>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="MetrikAI Architecture Advisor"
        data-lenis-prevent
        className="fixed top-0 right-0 h-full w-full max-w-md bg-white/95 dark:bg-[#0E1411]/95 backdrop-blur-2xl border-l border-black/[0.08] dark:border-white/10 shadow-2xl z-50 flex flex-col justify-between drawer-slide-in overscroll-contain"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-black/[0.06] dark:border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#111916] dark:bg-[#D4FF3F] text-white dark:text-[#111111] font-bold flex items-center justify-center text-xs shadow-xs">
              M
            </div>
            <div>
              <div className="font-bold text-sm text-[#111916] dark:text-[#F3F5F4]">
                MetrikAI — Architecture Advisor
              </div>
              <div className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {isBusy ? 'Thinking…' : 'MetricDevs AI Assistant'}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleReset}
              title="Start new conversation"
              aria-label="Start new conversation"
              className="w-8 h-8 rounded-full hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
              aria-label="Close MetrikAI Advisor"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Message Container */}
        <div
          data-lenis-prevent
          className="flex-1 min-h-0 p-4 sm:p-5 overflow-y-auto overscroll-contain space-y-4 text-xs"
          aria-live="polite"
        >
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-2.5 ${isUser ? 'justify-end' : ''}`}
              >
                {!isUser && (
                  <div className="w-6 h-6 rounded-full bg-emerald-700 dark:bg-[#1F2923] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    M
                  </div>
                )}
                <div
                  className={`p-3 rounded-2xl max-w-[85%] ${
                    isUser
                      ? 'bg-[#111916] dark:bg-emerald-700 text-white rounded-tr-xs leading-relaxed whitespace-pre-wrap'
                      : 'bg-[#E5F8EE] dark:bg-[#16201A] border border-emerald-500/15 dark:border-white/10 rounded-tl-xs text-[#111916] dark:text-[#F3F5F4]'
                  }`}
                >
                  {msg.parts.map((part, idx) => {
                    if (part.type === 'text') {
                      return isUser ? (
                        <span key={idx}>{part.text}</span>
                      ) : (
                        <FormattedMessageText key={idx} text={part.text} />
                      );
                    }
                    if (part.type.startsWith('tool-')) {
                      return renderToolPart(
                        part as unknown as Record<string, unknown>,
                        `${msg.id}-tool-${idx}`
                      );
                    }
                    return null;
                  })}
                </div>
              </div>
            );
          })}

          {status === 'submitted' && (
            <div className="flex items-start gap-2.5">
              <div className="w-6 h-6 rounded-full bg-emerald-700 dark:bg-[#1F2923] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                M
              </div>
              <div className="px-3.5 py-2.5 rounded-2xl rounded-tl-xs bg-[#E5F8EE] dark:bg-[#16201A] border border-emerald-500/15 dark:border-white/10 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-[#D4FF3F] animate-bounce [animation-delay:-0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-[#D4FF3F] animate-bounce [animation-delay:-0.1s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-[#D4FF3F] animate-bounce" />
              </div>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-500/30 text-[#111916] dark:text-[#F3F5F4] space-y-2.5"
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-[11px] leading-relaxed">
                  MetrikAI couldn&apos;t reach the live AI endpoint right now. You can reach our team instantly below:
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <a
                  href={defaultWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#25D366] text-[#0A1A0F] font-semibold text-[11px]"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={openBookCall}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#111916] dark:bg-[#D4FF3F] text-white dark:text-[#111111] font-semibold text-[11px] cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Calendly</span>
                </button>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-black/15 dark:border-white/20 text-[11px] font-semibold"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          )}

          <div ref={endOfMessagesRef} />
        </div>

        {/* Quick Prompts */}
        {messages.length <= 2 && (
          <div className="px-4 sm:px-5 py-2.5 border-t border-black/[0.04] dark:border-white/10 bg-[#FAFCFA] dark:bg-[#0E1411]">
            <div className="text-[10px] font-mono text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wider">
              Quick Prompts:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((prompt, i) => (
                <button
                  key={i}
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleSend(prompt)}
                  className="text-[11px] py-1 px-2.5 rounded-full bg-white dark:bg-[#16201A] border border-black/[0.08] dark:border-white/10 hover:border-emerald-500 text-gray-700 dark:text-gray-200 hover:text-black dark:hover:text-white transition-all cursor-pointer text-left disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Form */}
        <div className="p-4 border-t border-black/[0.06] dark:border-white/10 bg-white dark:bg-[#0E1411]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(inputVal);
            }}
            className="flex items-center gap-2"
          >
            <label htmlFor="aria-chat-input" className="sr-only">
              Ask a question about MetricDevs services or book a call
            </label>
            <input
              ref={inputRef}
              id="aria-chat-input"
              type="text"
              maxLength={MAX_INPUT_CHARS}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.nativeEvent.isComposing) {
                  e.preventDefault();
                }
              }}
              placeholder="Ask about services, share your project, or book..."
              className="flex-1 bg-black/[0.03] dark:bg-[#121815] border border-black/[0.12] dark:border-white/15 rounded-full px-4 py-2 text-xs text-[#111916] dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-emerald-500 transition-colors"
            />
            {isBusy ? (
              <button
                type="button"
                onClick={stop}
                aria-label="Stop generating"
                className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0 hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Square className="w-3 h-3 fill-current" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!inputVal.trim()}
                aria-label="Send message"
                className="w-8 h-8 rounded-full bg-[#111916] dark:bg-[#D4FF3F] text-white dark:text-[#111111] flex items-center justify-center shrink-0 hover:opacity-90 transition-opacity text-xs font-bold cursor-pointer disabled:opacity-40"
              >
                ↑
              </button>
            )}
          </form>

          {inputVal.length > MAX_INPUT_CHARS - 150 && (
            <div className="mt-1 text-right text-[10px] font-mono text-gray-500 dark:text-gray-400">
              {inputVal.length}/{MAX_INPUT_CHARS}
            </div>
          )}

          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] text-[#60645E] dark:text-[#9BA3A0]">
            <a
              href={defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#15803D] dark:text-[#25D366] underline font-medium"
            >
              <MessageCircle className="w-3 h-3" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={openBookCall}
              className="text-emerald-800 dark:text-emerald-400 underline font-medium cursor-pointer"
            >
              Book via Calendly
            </button>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-emerald-800 dark:text-emerald-400 underline font-medium"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      </aside>
    </>
  );
};
