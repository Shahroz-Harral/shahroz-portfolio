import React, { useState, useRef } from 'react';
import {
  PhoneCall,
  MessageSquare,
  FileCheck2,
  Play,
  RotateCcw,
  CalendarCheck,
  CheckCircle2,
  AlertTriangle,
  Send,
  Volume2,
  VolumeX,
} from 'lucide-react';

type DemoTabId = 'voice' | 'chat' | 'workflow';

interface VoiceTurn {
  speaker: 'caller' | 'ai';
  text: string;
}

interface VoiceScenario {
  id: string;
  label: string;
  vertical: string;
  calendarSlot: string;
  crmNote: string;
  turns: VoiceTurn[];
}

const VOICE_SCENARIOS: VoiceScenario[] = [
  {
    id: 'clinic',
    label: 'Clinic Intake',
    vertical: 'Healthcare & Therapy',
    calendarSlot: 'Thu, 10:30 AM · Initial Intake Session',
    crmNote: 'Non-diagnostic intake routed to Coordinator Calendar',
    turns: [
      {
        speaker: 'ai',
        text: 'Hello, thanks for calling BrightCare Intake Desk. This is Maya, our automated scheduling assistant. How can I help you today?',
      },
      {
        speaker: 'caller',
        text: 'Hi, I wanted to book an initial developmental assessment consultation for my son sometime this week.',
      },
      {
        speaker: 'ai',
        text: 'I can help schedule that intake call right away. Note that I handle scheduling and general questions rather than clinical advice. Do mornings or afternoons work better?',
      },
      {
        speaker: 'caller',
        text: 'Thursday morning around 10:30 would be ideal.',
      },
      {
        speaker: 'ai',
        text: 'Thursday at 10:30 AM is open with our intake coordinator. I have reserved that slot and sent a confirmation invite with our pre-visit form.',
      },
    ],
  },
  {
    id: 'home-services',
    label: 'Home Services Dispatch',
    vertical: 'HVAC & Plumbing',
    calendarSlot: 'Today, 2:00 PM · Priority Dispatch Window',
    crmNote: 'High-urgency job tagged & synced to Field Ops CRM',
    turns: [
      {
        speaker: 'ai',
        text: 'Thanks for calling Summit HVAC & Plumbing. I can book a technician or answer service questions 24/7. What is going on today?',
      },
      {
        speaker: 'caller',
        text: 'Our upstairs AC stopped cooling this morning and it is getting pretty warm.',
      },
      {
        speaker: 'ai',
        text: 'Let us get someone out today. Can you confirm your ZIP code so I can check our afternoon dispatch route?',
      },
      {
        speaker: 'caller',
        text: '78704.',
      },
      {
        speaker: 'ai',
        text: 'Great—a technician is near 78704 at 2:00 PM today. I have booked your priority window and texted you the confirmation link.',
      },
    ],
  },
  {
    id: 'agency',
    label: 'B2B Discovery Call',
    vertical: 'Consulting & Agencies',
    calendarSlot: 'Tue, 11:00 AM · 30-Min Architecture Audit',
    crmNote: 'Lead qualified (20+ staff, HubSpot + QuickBooks)',
    turns: [
      {
        speaker: 'ai',
        text: 'Thanks for calling MetricDevs. Are you looking to automate inbound enquiries, workflows, or custom software?',
      },
      {
        speaker: 'caller',
        text: 'We want an AI chatbot for WhatsApp and to stop manually entering invoices into QuickBooks.',
      },
      {
        speaker: 'ai',
        text: 'We build both. To route you to the right architect, roughly how many inbound enquiries or invoices do you process weekly?',
      },
      {
        speaker: 'caller',
        text: 'About 150 WhatsApp leads and 80 vendor invoices a week.',
      },
      {
        speaker: 'ai',
        text: 'Got it. I have booked a 30-minute Architecture Audit for Tuesday at 11:00 AM and shared your stack notes with our engineering lead.',
      },
    ],
  },
];

interface ChatMsg {
  sender: 'user' | 'bot';
  text: string;
}

interface CrmState {
  channel: string;
  intent: string;
  stack: string;
  qualification: 'Capturing' | 'Qualified';
  nextStep: string;
}

const INITIAL_CHAT: ChatMsg[] = [
  {
    sender: 'bot',
    text: 'Hi! Welcome to MetricDevs. Ask about WhatsApp/Instagram bots, AI voice receptionists, or invoice automation—or click a sample prompt below.',
  },
];

function evaluateChatReply(input: string, prevCrm: CrmState): { reply: string; crm: CrmState } {
  const q = input.toLowerCase();
  if (q.includes('whatsapp') || q.includes('instagram') || q.includes('meta') || q.includes('dm')) {
    return {
      reply:
        'Our Meta Business API bots reply in seconds on WhatsApp, Instagram, and Messenger using your verified service docs—qualifying budget/timeline and syncing straight to HubSpot or Pipedrive. Which CRM do you use?',
      crm: {
        channel: 'WhatsApp / Instagram DM',
        intent: 'Lead Qualification Bot',
        stack: prevCrm.stack === 'Pending' ? 'Meta Cloud API' : prevCrm.stack,
        qualification: 'Qualified',
        nextStep: 'Offer 30-min Demo Slot',
      },
    };
  }
  if (q.includes('hubspot') || q.includes('salesforce') || q.includes('quickbooks') || q.includes('xero') || q.includes('crm')) {
    return {
      reply:
        'We integrate natively via OAuth/REST APIs with HubSpot, Salesforce, Google Calendar, QuickBooks, and Xero—with strict schema validation and human-in-the-loop approval gates. Want to reserve a strategy call slot?',
      crm: {
        ...prevCrm,
        stack: q.includes('quickbooks') || q.includes('xero') ? 'QuickBooks / Xero + CRM' : 'HubSpot / Calendar API',
        qualification: 'Qualified',
        nextStep: 'Calendar Invite Ready',
      },
    };
  }
  if (q.includes('price') || q.includes('cost') || q.includes('week') || q.includes('long')) {
    return {
      reply:
        'Focused workflows and chatbots typically launch in 2–3 weeks with fixed-scope milestones and full code ownership. Book a 30-minute discovery call to get a clear architecture estimate.',
      crm: {
        ...prevCrm,
        intent: 'Timeline & Scope Inquiry',
        qualification: 'Qualified',
        nextStep: 'Route to Strategy Call',
      },
    };
  }
  return {
    reply:
      'Got it! We can connect your inbound enquiries to your calendar, CRM, and billing stack with human escalation whenever edge cases appear. Would you like to see a WhatsApp bot or CRM sync example?',
    crm: {
      channel: 'Website Chat Widget',
      intent: 'General Automation Discovery',
      stack: prevCrm.stack,
      qualification: 'Capturing',
      nextStep: 'Qualify Channel & Volume',
    },
  };
}

interface InteractiveDemoSectionProps {
  onOpenBookCall?: () => void;
}

export const InteractiveDemoSection: React.FC<InteractiveDemoSectionProps> = ({
  onOpenBookCall,
}) => {
  const [activeTab, setActiveTab] = useState<DemoTabId>('voice');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Tab 1: Voice simulator state
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [visibleTurns, setVisibleTurns] = useState(2);
  const [voiceAudioOn, setVoiceAudioOn] = useState(false);

  // Tab 2: Chat qualifier state
  const [chatMessages, setChatMessages] = useState<ChatMsg[]>(INITIAL_CHAT);
  const [chatInput, setChatInput] = useState('');
  const [crmState, setCrmState] = useState<CrmState>({
    channel: 'Website / WhatsApp',
    intent: 'Awaiting inquiry',
    stack: 'Pending',
    qualification: 'Capturing',
    nextStep: 'Identify use case',
  });

  // Tab 3: Invoice workflow state
  const [invoiceMode, setInvoiceMode] = useState<'clean' | 'anomaly'>('clean');
  const [workflowStep, setWorkflowStep] = useState<number>(1);
  const [anomalyApproved, setAnomalyApproved] = useState(false);

  const tabs: Array<{
    id: DemoTabId;
    label: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: 'voice',
      label: 'AI Voice Receptionist',
      subtitle: 'Live call script & booking',
      icon: PhoneCall,
    },
    {
      id: 'chat',
      label: 'WhatsApp & Web Qualifier',
      subtitle: 'Chat & CRM JSON payload',
      icon: MessageSquare,
    },
    {
      id: 'workflow',
      label: 'Invoice-to-Ledger Ops',
      subtitle: 'Approval gate & Xero/QB sync',
      icon: FileCheck2,
    },
  ];

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = tabs.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveTab(tabs[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const currentScenario = VOICE_SCENARIOS[scenarioIdx];
  const isCallComplete = visibleTurns >= currentScenario.turns.length;

  const speakTurn = (turn: VoiceTurn) => {
    if (!voiceAudioOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(turn.text);
    utter.rate = 1.03;
    utter.pitch = turn.speaker === 'ai' ? 1.08 : 0.95;
    window.speechSynthesis.speak(utter);
  };

  const advanceVoiceCall = () => {
    if (visibleTurns < currentScenario.turns.length) {
      const nextTurn = currentScenario.turns[visibleTurns];
      setVisibleTurns((v) => v + 1);
      speakTurn(nextTurn);
    }
  };

  const selectScenario = (idx: number) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setScenarioIdx(idx);
    setVisibleTurns(2);
  };

  const sendChatMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const { reply, crm } = evaluateChatReply(trimmed, crmState);
    setChatMessages((prev) => [
      ...prev,
      { sender: 'user', text: trimmed },
      { sender: 'bot', text: reply },
    ]);
    setCrmState(crm);
    setChatInput('');
  };

  const resetWorkflow = (mode: 'clean' | 'anomaly') => {
    setInvoiceMode(mode);
    setWorkflowStep(1);
    setAnomalyApproved(false);
  };

  const advanceWorkflow = () => {
    if (workflowStep < 4) {
      setWorkflowStep((s) => s + 1);
    }
  };

  return (
    <section
      id="live-demo"
      aria-labelledby="live-demo-heading"
      className="relative w-full py-20 sm:py-24 border-t border-black/[0.04] dark:border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dark-Emerald Feature Banner + 3 Interactive Selector Cards */}
        <div className="rounded-[28px] bg-gradient-to-br from-[#090C0A] via-[#0F1E17] to-[#0A130F] text-white border border-emerald-500/25 p-6 sm:p-8 lg:p-10 mb-6 shadow-xl relative overflow-hidden">
          <div
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" aria-hidden="true" />
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#A7F3D0]">
                  SEE AI IN ACTION
                </span>
              </div>
              <h2
                id="live-demo-heading"
                className="font-display text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-tight leading-[1.14] mb-3 text-white"
              >
                Test Our AI Systems
              </h2>
              <p className="text-xs sm:text-sm text-[#B4C5BD] leading-relaxed mb-5">
                Pick a live sandbox on the right to simulate inbound voice booking, WhatsApp/web lead qualification, or invoice approval workflows.
              </p>
              <a
                href="#demo-sandbox-panel"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#10B981] hover:bg-[#34D399] text-[#090C0A] text-xs font-bold transition-colors"
              >
                <span>Explore Live Demos</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>

            {/* Accessible Tablist Cards */}
            <div
              role="tablist"
              aria-label="Interactive AI demonstrations"
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3"
            >
              {tabs.map((tab, idx) => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`demo-tab-${tab.id}`}
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`group text-left p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#12261D] border-[#34D399] shadow-[0_0_24px_rgba(52,211,153,0.18)]'
                        : 'bg-white/[0.04] border-white/10 hover:bg-white/[0.08] hover:border-emerald-500/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-[#34D399]" aria-hidden="true" />
                      </div>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isSelected ? 'bg-[#34D399]' : 'bg-white/20'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-white leading-snug mb-1">
                        {tab.label}
                      </div>
                      <div className="text-[11px] font-mono text-[#9BB0A6]">
                        {tab.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div id="demo-sandbox-panel" className="scroll-mt-24">

        {/* ================================================================ */}
        {/* TAB PANEL 1: AI VOICE RECEPTIONIST SIMULATOR                     */}
        {/* ================================================================ */}
        <div
          role="tabpanel"
          aria-labelledby="demo-tab-voice"
          hidden={activeTab !== 'voice'}
        >
          <div className="rounded-[24px] bg-white dark:bg-[#111714] border border-black/[0.08] dark:border-white/[0.08] p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-black/[0.06] dark:border-white/10">
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Call scenario">
                {VOICE_SCENARIOS.map((sc, idx) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => selectScenario(idx)}
                    aria-pressed={scenarioIdx === idx}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold transition-all cursor-pointer ${
                      scenarioIdx === idx
                        ? 'bg-[#111916] dark:bg-[#10B981] text-white dark:text-[#0A0E0C]'
                        : 'bg-[#F4F5F2] dark:bg-[#18201B] text-[#60645E] dark:text-[#A3ABA8] hover:text-[#111310] dark:hover:text-white'
                    }`}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const next = !voiceAudioOn;
                    setVoiceAudioOn(next);
                    if (!next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                      window.speechSynthesis.cancel();
                    }
                  }}
                  aria-pressed={voiceAudioOn}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black/10 dark:border-white/10 text-xs font-mono text-[#60645E] dark:text-[#A3ABA8] hover:text-[#111310] dark:hover:text-white cursor-pointer"
                >
                  {voiceAudioOn ? (
                    <Volume2 className="w-3.5 h-3.5 text-emerald-600 dark:text-[#34D399]" aria-hidden="true" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{voiceAudioOn ? 'Voice On' : 'Voice Muted'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Live Call Transcript */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#60645E] dark:text-[#9BA3A0] mb-1">
                  <span>SIMULATED CALL · {currentScenario.vertical.toUpperCase()}</span>
                  <span className="text-emerald-700 dark:text-[#34D399]">
                    Turn {visibleTurns} / {currentScenario.turns.length}
                  </span>
                </div>

                <div className="space-y-3 min-h-[260px]">
                  {currentScenario.turns.slice(0, visibleTurns).map((turn, idx) => (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed border ${
                        turn.speaker === 'ai'
                          ? 'bg-[#F5FAF6] dark:bg-[#13221A] border-emerald-500/20 text-[#111310] dark:text-[#E2E8F0]'
                          : 'bg-[#FAFCFA] dark:bg-[#171E1A] border-black/[0.06] dark:border-white/10 text-[#454944] dark:text-[#B4BCB8]'
                      }`}
                    >
                      <span className="block text-[10px] font-mono font-semibold uppercase tracking-wider mb-1 text-emerald-700 dark:text-[#34D399]">
                        {turn.speaker === 'ai' ? 'AI Receptionist' : 'Inbound Caller'}
                      </span>
                      {turn.text}
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={advanceVoiceCall}
                    disabled={isCallComplete}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-all ${
                      isCallComplete
                        ? 'bg-emerald-600/20 text-emerald-700 dark:text-[#34D399] cursor-default'
                        : 'bg-[#111916] dark:bg-[#10B981] text-white dark:text-[#0A0E0C] hover:bg-emerald-950 dark:hover:bg-[#34D399] cursor-pointer'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isCallComplete ? 'Call Completed & Booked' : 'Next Conversation Turn'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => selectScenario(scenarioIdx)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-black/10 dark:border-white/10 text-xs font-mono text-[#60645E] dark:text-[#A3ABA8] hover:text-[#111310] dark:hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Replay</span>
                  </button>
                </div>
              </div>

              {/* Right: Live Calendar & CRM Sync State */}
              <div className="lg:col-span-5 rounded-2xl bg-[#FAFCFA] dark:bg-[#0D120F] border border-black/[0.06] dark:border-white/10 p-5 space-y-4">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#60645E] dark:text-[#9BA3A0]">
                  Real-Time Backend Actions
                </div>

                <div className="p-3.5 rounded-xl bg-white dark:bg-[#141B17] border border-black/[0.06] dark:border-white/10">
                  <div className="flex items-center gap-2 text-xs font-semibold mb-1">
                    <CalendarCheck
                      className={`w-4 h-4 ${
                        isCallComplete ? 'text-emerald-600 dark:text-[#34D399]' : 'text-[#60645E]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>Calendar Slot Status</span>
                  </div>
                  <p className="text-xs font-mono text-[#60645E] dark:text-[#9BA3A0]">
                    {isCallComplete
                      ? `CONFIRMED: ${currentScenario.calendarSlot}`
                      : 'Checking live availability during conversation...'}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-white dark:bg-[#141B17] border border-black/[0.06] dark:border-white/10">
                  <div className="text-xs font-semibold mb-1">CRM Record &amp; Oversight</div>
                  <p className="text-xs font-mono text-[#60645E] dark:text-[#9BA3A0]">
                    {isCallComplete
                      ? currentScenario.crmNote
                      : 'Capturing caller intent, urgency, and escalation flags...'}
                  </p>
                </div>

                {onOpenBookCall && (
                  <button
                    type="button"
                    onClick={onOpenBookCall}
                    className="w-full py-2.5 px-4 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Build This For Your Phone Line →
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* TAB PANEL 2: WHATSAPP & WEB LEAD QUALIFIER                       */}
        {/* ================================================================ */}
        <div
          role="tabpanel"
          aria-labelledby="demo-tab-chat"
          hidden={activeTab !== 'chat'}
        >
          <div className="rounded-[24px] bg-white dark:bg-[#111714] border border-black/[0.08] dark:border-white/[0.08] p-6 sm:p-8 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Chat Simulator */}
              <div className="lg:col-span-7 flex flex-col">
                <div className="space-y-3 min-h-[240px] max-h-[320px] overflow-y-auto pr-1 mb-4" aria-live="polite">
                  {chatMessages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                          msg.sender === 'user'
                            ? 'bg-[#111916] dark:bg-[#10B981] text-white dark:text-[#0A0E0C] font-medium'
                            : 'bg-[#F5FAF6] dark:bg-[#13221A] border border-emerald-500/20 text-[#111310] dark:text-[#E2E8F0]'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Preset Prompts */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {[
                    'Can you connect WhatsApp & Instagram DMs to HubSpot?',
                    'How fast can we automate QuickBooks invoicing?',
                    'What is the timeline and cost?',
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendChatMessage(prompt)}
                      className="text-[11px] font-mono px-3 py-1.5 rounded-full bg-[#F4F5F2] dark:bg-[#18201B] border border-black/[0.06] dark:border-white/10 hover:border-emerald-500/50 text-[#111310] dark:text-[#E2E8F0] transition-colors cursor-pointer text-left"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendChatMessage(chatInput);
                  }}
                  className="flex gap-2"
                >
                  <input
                    id="demo-chat-input"
                    name="demoPrompt"
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask as a prospect (e.g., WhatsApp, HubSpot, QuickBooks)..."
                    aria-label="Send a message to the live demo chatbot"
                    className="flex-1 px-4 py-2.5 rounded-full text-xs sm:text-sm bg-[#FAFCFA] dark:bg-[#0D120F] border border-black/10 dark:border-white/15 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  />
                  <button
                    type="submit"
                    aria-label="Send demo chat message"
                    className="px-4 py-2.5 rounded-full bg-[#111916] dark:bg-[#10B981] text-white dark:text-[#0A0E0C] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Send</span>
                  </button>
                </form>
              </div>

              {/* Structured CRM Output Preview */}
              <div className="lg:col-span-5 rounded-2xl bg-[#0D120F] text-[#E2E8F0] border border-white/10 p-5 font-mono text-xs">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[#34D399] mb-3">
                  <span>Live Extracted CRM Payload</span>
                  <span>{crmState.qualification}</span>
                </div>
                <pre className="whitespace-pre-wrap leading-relaxed text-[11.5px] text-emerald-100/90">
{JSON.stringify(crmState, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* TAB PANEL 3: INVOICE-TO-LEDGER WORKFLOW                          */}
        {/* ================================================================ */}
        <div
          role="tabpanel"
          aria-labelledby="demo-tab-workflow"
          hidden={activeTab !== 'workflow'}
        >
          <div className="rounded-[24px] bg-white dark:bg-[#111714] border border-black/[0.08] dark:border-white/[0.08] p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-black/[0.06] dark:border-white/10">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Invoice test mode">
                <button
                  type="button"
                  onClick={() => resetWorkflow('clean')}
                  aria-pressed={invoiceMode === 'clean'}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold cursor-pointer ${
                    invoiceMode === 'clean'
                      ? 'bg-[#111916] dark:bg-[#10B981] text-white dark:text-[#0A0E0C]'
                      : 'bg-[#F4F5F2] dark:bg-[#18201B] text-[#60645E] dark:text-[#A3ABA8]'
                  }`}
                >
                  Sample 1: Valid Vendor Bill ($1,240)
                </button>
                <button
                  type="button"
                  onClick={() => resetWorkflow('anomaly')}
                  aria-pressed={invoiceMode === 'anomaly'}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold cursor-pointer ${
                    invoiceMode === 'anomaly'
                      ? 'bg-[#111916] dark:bg-[#10B981] text-white dark:text-[#0A0E0C]'
                      : 'bg-[#F4F5F2] dark:bg-[#18201B] text-[#60645E] dark:text-[#A3ABA8]'
                  }`}
                >
                  Sample 2: Price Variance Flagged (+$180)
                </button>
              </div>

              <button
                type="button"
                onClick={advanceWorkflow}
                disabled={workflowStep >= 4 || (invoiceMode === 'anomaly' && workflowStep === 3 && !anomalyApproved)}
                className="px-5 py-2 rounded-full bg-[#111916] dark:bg-[#10B981] text-white dark:text-[#0A0E0C] text-xs font-semibold disabled:opacity-45 cursor-pointer"
              >
                {workflowStep >= 4 ? 'Synced to QuickBooks / Xero ✓' : 'Run Next Pipeline Step →'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                {
                  step: 1,
                  title: '1. PDF Extraction',
                  detail: 'Vendor, tax ID, currency, and 4 line items extracted to JSON.',
                },
                {
                  step: 2,
                  title: '2. Checksum & PO Match',
                  detail:
                    invoiceMode === 'clean'
                      ? 'Line totals match $1,240.00 PO #419 with 0% variance.'
                      : 'Alert: Invoice is $180.00 higher than approved PO #422.',
                },
                {
                  step: 3,
                  title: '3. Human Oversight Gate',
                  detail:
                    invoiceMode === 'clean'
                      ? 'Within auto-approval threshold (<$2,500 & 0% variance).'
                      : anomalyApproved
                        ? 'Approved by Finance Lead with audit note logged.'
                        : 'Paused for human approval before touching ledger.',
                },
                {
                  step: 4,
                  title: '4. QuickBooks / Xero Sync',
                  detail: 'GL codes mapped, draft bill posted, source PDF attached.',
                },
              ].map((item) => {
                const isDone = workflowStep >= item.step;
                const isPausedAnomaly =
                  invoiceMode === 'anomaly' && item.step === 3 && workflowStep === 3 && !anomalyApproved;
                return (
                  <div
                    key={item.step}
                    className={`p-4 rounded-2xl border transition-all ${
                      isPausedAnomaly
                        ? 'bg-amber-50/70 dark:bg-amber-950/25 border-amber-500/40'
                        : isDone
                          ? 'bg-[#F5FAF6] dark:bg-[#13221A] border-emerald-500/35'
                          : 'bg-[#FAFCFA] dark:bg-[#0D120F] border-black/[0.06] dark:border-white/10 opacity-60'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold mb-2">
                      {isPausedAnomaly ? (
                        <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
                      ) : (
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            isDone ? 'text-emerald-600 dark:text-[#34D399]' : 'text-[#60645E]'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.title}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#60645E] dark:text-[#9BA3A0]">
                      {item.detail}
                    </p>
                    {isPausedAnomaly && (
                      <button
                        type="button"
                        onClick={() => {
                          setAnomalyApproved(true);
                          setWorkflowStep(4);
                        }}
                        className="mt-3 w-full py-1.5 px-3 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-semibold cursor-pointer"
                      >
                        Approve Variance &amp; Sync →
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};
