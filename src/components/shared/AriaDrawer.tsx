import React, { useState, useEffect } from 'react';
import { SITE_CONFIG } from '../../config/site';

interface AriaDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBookCall?: () => void;
}

interface Message {
  sender: 'user' | 'aria';
  text: string;
}

const INITIAL_MESSAGE: Message = {
  sender: 'aria',
  text: "Hello! I'm Aria, the MetricDevs AI Architecture Advisor. How can we help you scope an AI assistant, RAG workflow, voice agent, or custom software system today?",
};

function generateAriaReply(userText: string): string {
  const lower = userText.toLowerCase();

  if (lower.includes('hallucination') || lower.includes('rag')) {
    return 'For enterprise RAG systems, MetricDevs implements hybrid BM25 + dense vector retrieval, contextual reranking, and automated DeepEval guardrails to keep hallucination rates strictly controlled.';
  }
  if (lower.includes('appointment') || lower.includes('booking') || lower.includes('calendar') || lower.includes('slot')) {
    return 'Our AI Assistants & Chatbots connect directly with Google Calendar, Outlook, and Calendly. After-hours prospects are qualified automatically and booked into real-time availability.';
  }
  if (lower.includes('voice') || lower.includes('phone') || lower.includes('call') || lower.includes('receptionist')) {
    return 'AI Phone Call Engines answer incoming business calls 24/7 with natural tone—screening callers, capturing lead details, and syncing summaries directly to your CRM.';
  }
  if (lower.includes('invoice') || lower.includes('finance') || lower.includes('accounting') || lower.includes('ledger')) {
    return 'Our Finance Automation captures invoices, reconciles ledger discrepancies, and syncs line items with your accounting software without manual bookkeeping errors.';
  }
  if (lower.includes('self-hosted') || lower.includes('aws') || lower.includes('gcp') || lower.includes('private')) {
    return 'For strict privacy or compliance requirements, we deploy quantized open-weights models (e.g., Llama, Mistral, Qwen) on your private AWS/GCP GPU instances behind air-gapped VPCs.';
  }
  if (lower.includes('price') || lower.includes('cost') || lower.includes('turnaround') || lower.includes('timeline') || lower.includes('mvp')) {
    return 'Focused MVPs and custom automation workflows typically launch in 1–3 weeks, with full production hardening, CI/CD, and team handoff training included.';
  }

  return `Great question! Our engineering team designs practical, production-ready AI systems around your existing workflows. Book a 30-minute discovery call via Calendly or email us at ${SITE_CONFIG.email} to map out your architecture.`;
}

export const AriaDrawer: React.FC<AriaDrawerProps> = ({ isOpen, onClose, onOpenBookCall }) => {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [inputVal, setInputVal] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSend = (userText: string) => {
    const trimmed = userText.trim();
    if (!trimmed) return;

    setMessages((prev) => [...prev, { sender: 'user', text: trimmed }]);
    setInputVal('');

    setTimeout(() => {
      const reply = generateAriaReply(trimmed);
      setMessages((prev) => [...prev, { sender: 'aria', text: reply }]);
    }, 300);
  };

  const quickPrompts = [
    'How do chatbots book appointments?',
    'How do you prevent RAG hallucinations?',
    'Can voice agents handle phone calls?',
    'How long does implementation take?',
  ];

  if (!isOpen) return null;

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
        aria-label="Aria AI Architecture Advisor"
        className="fixed top-0 right-0 h-full w-full max-w-md bg-white/95 dark:bg-[#0E1411]/95 backdrop-blur-2xl border-l border-black/[0.08] dark:border-white/10 shadow-2xl z-50 flex flex-col justify-between drawer-slide-in"
      >
        {/* Header */}
        <div className="p-5 border-b border-black/[0.06] dark:border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#111916] dark:bg-[#141B17] text-white font-bold flex items-center justify-center text-xs shadow-xs border border-transparent dark:border-white/20">
              A
            </div>
            <div>
              <div className="font-bold text-sm text-[#111916] dark:text-[#F3F5F4]">
                Aria — Architecture Advisor
              </div>
              <div className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                MetricDevs Architecture Intelligence
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
            aria-label="Close Aria Advisor"
          >
            ✕
          </button>
        </div>

        {/* Message Container */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 text-xs" aria-live="polite">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'justify-end' : ''}`}
            >
              {msg.sender === 'aria' && (
                <div className="w-6 h-6 rounded-full bg-emerald-700 dark:bg-[#1F2923] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  A
                </div>
              )}
              <div
                className={`p-3 rounded-2xl leading-relaxed max-w-[85%] ${
                  msg.sender === 'user'
                    ? 'bg-[#111916] dark:bg-emerald-700 text-white rounded-tr-xs'
                    : 'bg-[#E5F8EE] dark:bg-[#16201A] border border-emerald-500/15 dark:border-white/10 rounded-tl-xs text-[#111916] dark:text-[#F3F5F4]'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Prompts */}
        <div className="px-5 py-2.5 border-t border-black/[0.04] dark:border-white/10 bg-[#FAFCFA] dark:bg-[#0E1411]">
          <div className="text-[10px] font-mono text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wider">
            Quick Prompts:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {quickPrompts.map((prompt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSend(prompt)}
                className="text-[11px] py-1 px-2.5 rounded-full bg-white dark:bg-[#16201A] border border-black/[0.08] dark:border-white/10 hover:border-emerald-500 text-gray-700 dark:text-gray-200 hover:text-black dark:hover:text-white transition-all cursor-pointer text-left"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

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
              Ask a technical architecture question
            </label>
            <input
              id="aria-chat-input"
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.nativeEvent.isComposing) {
                  e.preventDefault();
                }
              }}
              placeholder="Ask about AI chatbots, voice agents, workflows..."
              className="flex-1 bg-black/[0.03] dark:bg-[#121815] border border-black/[0.12] dark:border-white/15 rounded-full px-4 py-2 text-xs text-[#111916] dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-8 h-8 rounded-full bg-[#111916] dark:bg-[#10B981] text-white dark:text-[#0A0E0C] flex items-center justify-center shrink-0 hover:bg-emerald-900 dark:hover:bg-[#34D399] transition-colors text-xs font-bold cursor-pointer"
            >
              ↑
            </button>
          </form>
          <div className="mt-2.5 flex items-center justify-center gap-3 text-[11px] text-[#60645E] dark:text-[#9BA3A0]">
            {onOpenBookCall ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenBookCall();
                }}
                className="text-emerald-800 dark:text-emerald-400 underline font-medium cursor-pointer"
              >
                Book via Calendly
              </button>
            ) : (
              <a href="/contact#book" className="text-emerald-800 dark:text-emerald-400 underline font-medium">
                Book via Calendly
              </a>
            )}
            <span aria-hidden="true">·</span>
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-emerald-800 dark:text-emerald-400 underline font-medium">
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      </aside>
    </>
  );
};
