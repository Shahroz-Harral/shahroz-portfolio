export interface ServicePreviewLogItem {
  label: string;
  time: string;
  status: 'done' | 'active';
}

export interface ServiceDetailStep {
  num: string;
  title: string;
  desc: string;
}

export interface ServiceMetricCard {
  stat: string;
  label: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export type ServiceIconKey =
  | 'agents'
  | 'workflow'
  | 'chatbots'
  | 'voice'
  | 'crm'
  | 'marketing'
  | 'documents'
  | 'analytics'
  | 'development';

export interface ServiceDefinition {
  id: number;
  num: string;
  slug: string;
  name: string;
  shortName: string;
  shortDesc: string;
  navTag: string;
  iconKey: ServiceIconKey;
  pills: [string, string];
  seoTitle: string;
  metaDescription: string;
  heroWord: string;
  h1Before: string;
  h1Accent: string;
  lead: string;
  previewSummary: string;
  previewLog: [ServicePreviewLogItem, ServicePreviewLogItem, ServicePreviewLogItem];
  previewHighlightStat: string;
  previewHighlightLabel: string;
  previewTags: [string, string, string];
  heroPipeline: {
    triggerTitle: string;
    triggerTime: string;
    aiActionTitle: string;
    aiTime: string;
    outputs: [string, string, string];
    statusLabel: string;
  };
  diagram: {
    inputs: [string, string, string];
    outputs: [string, string, string];
  };
  overview: {
    title: string;
    body: string;
  };
  automates: [string, string, string, string, string, string];
  steps: [
    ServiceDetailStep,
    ServiceDetailStep,
    ServiceDetailStep,
    ServiceDetailStep,
  ];
  benefits: [
    ServiceMetricCard,
    ServiceMetricCard,
    ServiceMetricCard,
    ServiceMetricCard,
  ];
  tools: [string, string, string, string, string, string];
  results: [
    ServiceMetricCard,
    ServiceMetricCard,
    ServiceMetricCard,
  ];
  faqs: [
    ServiceFaqItem,
    ServiceFaqItem,
    ServiceFaqItem,
    ServiceFaqItem,
  ];
  relatedSlugs: [string, string, string];
  ctaBanner: {
    watermark: string;
    heading: string;
  };
}

export const SERVICES_LIST: ServiceDefinition[] = [
  {
    id: 1,
    num: '01',
    slug: 'custom-ai-agents',
    name: 'Custom AI Agents',
    shortName: 'AI Agents',
    shortDesc: 'Agents that read, decide and act inside your tools.',
    navTag: 'Agents that act inside your tools',
    iconKey: 'agents',
    pills: ['Sales', 'Ops'],
    seoTitle: 'Custom AI Agents for Sales & Operations | MetricDevs',
    metaDescription:
      'Purpose-built AI agents that research leads, reply to customers, schedule calls, and update your business tools 24/7 with human guardrails.',
    heroWord: 'AGENTS',
    h1Before: 'Custom AI ',
    h1Accent: 'Agents',
    lead: 'Digital teammates that research, reply, schedule, and take action inside your tools around the clock.',
    previewSummary:
      'Autonomous assistants trained on your rules, scoped with strict permissions and human approval gates.',
    previewLog: [
      { label: 'Lead qualified & scored', time: '2s', status: 'done' },
      { label: 'Discovery slot booked', time: '1s', status: 'done' },
      { label: 'CRM note & owner synced', time: 'now', status: 'active' },
    ],
    previewHighlightStat: '2–4 wks',
    previewHighlightLabel: 'Typical launch with full code ownership',
    previewTags: ['Sales agent', 'Ops agent', 'Research agent'],
    heroPipeline: {
      triggerTitle: 'New lead submits a form',
      triggerTime: '0.0s',
      aiActionTitle: 'Reads, scores & replies',
      aiTime: '0.8s',
      outputs: ['Lead scored', 'Meeting booked', 'CRM updated'],
      statusLabel: 'Schema-checked · Human gates ready',
    },
    diagram: {
      inputs: ['New lead', 'Email received', 'Chat message'],
      outputs: ['Call booked', 'CRM updated', 'Rep notified'],
    },
    overview: {
      title: 'Give repetitive tasks to an agent that never clocks out',
      body: 'Our custom AI agents connect directly to your company docs and operational tools. They follow exact business boundaries, automate routine decisions cleanly, and pass edge cases straight to a person on your team.',
    },
    automates: [
      'Lead research and qualification',
      'Inbox triage and reply drafting',
      'Appointment and call scheduling',
      'Order and support handling',
      'Cross-app data updates',
      'Daily team status summaries',
    ],
    steps: [
      {
        num: 'STEP 01',
        title: 'Pick the job',
        desc: 'Scope exact goals, rules, and escalation boundaries.',
      },
      {
        num: 'STEP 02',
        title: 'Ground on your docs',
        desc: 'Index approved playbooks, policies, and product facts.',
      },
      {
        num: 'STEP 03',
        title: 'Connect your tools',
        desc: 'Bind CRM, email, and calendar APIs with schema validation.',
      },
      {
        num: 'STEP 04',
        title: 'Launch & tune',
        desc: 'Deploy under your account with ongoing monitoring.',
      },
    ],
    benefits: [
      { stat: '24/7', label: 'Always-on response across time zones' },
      { stat: '< 5s', label: 'Target initial triage & reply speed' },
      { stat: '100%', label: 'Codebase & prompts owned by you' },
      { stat: '30-Day', label: 'Full money-back guarantee' },
    ],
    tools: ['CRM', 'Email', 'Calendar', 'Chat', 'Database', 'REST API'],
    results: [
      { stat: '2–4 wks', label: 'Sprint launch from audit to production' },
      { stat: 'Zero', label: 'Unchecked database or billing writes' },
      { stat: '24/7', label: 'Global coverage across Canada & worldwide' },
    ],
    faqs: [
      {
        question: 'What can a custom AI agent actually do?',
        answer:
          'Any multi-step task with clear operational rules: researching incoming leads, qualifying enquiries, checking calendars, booking meetings, updating CRM records, and posting clean summaries for your team.',
      },
      {
        question: 'How do you keep the agent from making mistakes?',
        answer:
          'Every tool call is verified by strict schema rules before anything updates your live data, and uncertain or high-stakes actions pause for one-click human approval.',
      },
      {
        question: 'How long does it take to build?',
        answer:
          'Most custom AI agents go from strategy session to production launch in 2 to 4 weeks.',
      },
      {
        question: 'Do I need technical staff to run it?',
        answer:
          'No. MetricDevs designs, deploys, and documents everything in your own accounts so your team just uses it.',
      },
    ],
    relatedSlugs: ['ai-chatbots', 'ai-voice-agents', 'crm-sales-automation'],
    ctaBanner: {
      watermark: 'AGENTS',
      heading: 'Ready to deploy your first AI agent?',
    },
  },
  {
    id: 2,
    num: '02',
    slug: 'workflow-automation',
    name: 'Workflow Automation',
    shortName: 'Workflows',
    shortDesc: 'Connect your apps and remove manual copy-paste.',
    navTag: 'Connect apps, remove copy-paste',
    iconKey: 'workflow',
    pills: ['Approvals', 'Sync'],
    seoTitle: 'Workflow & Office Process Automation | MetricDevs',
    metaDescription:
      'Connect your inbox, CRM, billing, and internal tools so repetitive multi-step workflows run reliably without manual data entry.',
    heroWord: 'WORKFLOWS',
    h1Before: 'Workflow ',
    h1Accent: 'Automation',
    lead: 'Connect your apps and let everyday operations run themselves—with clean validation and zero manual copy-paste.',
    previewSummary:
      'Reliable background pipelines linking your forms, inbox, CRM, and billing systems automatically.',
    previewLog: [
      { label: 'Form & email intake verified', time: '0.2s', status: 'done' },
      { label: 'CRM & project board synced', time: '1s', status: 'done' },
      { label: 'Client onboarding triggered', time: 'now', status: 'active' },
    ],
    previewHighlightStat: '2–4 wks',
    previewHighlightLabel: 'From process map to automated pipeline',
    previewTags: ['Approvals', 'Routing', 'App sync'],
    heroPipeline: {
      triggerTitle: 'Inbound email or form arrives',
      triggerTime: '0.0s',
      aiActionTitle: 'Classifies, checks & routes',
      aiTime: '1.1s',
      outputs: ['CRM synced', 'Draft saved', 'Team notified'],
      statusLabel: 'Deterministic flow · Full audit log',
    },
    diagram: {
      inputs: ['New lead', 'Inbox thread', 'Form submitted'],
      outputs: ['CRM updated', 'Team notified', 'Report created'],
    },
    overview: {
      title: 'Stop losing hours to copy-paste between apps',
      body: 'Your team should not spend every afternoon copying form fields into spreadsheets, forwarding attachments, or drafting repetitive updates. We connect your tools directly with clear logic, retries, and clean error alerts.',
    },
    automates: [
      'Lead intake and CRM record creation',
      'Email triage and Gmail/Outlook draft prep',
      'Team chat alerts and approval requests',
      'Client onboarding folders and kickoff invites',
      'Scheduled weekly summary reports',
      'Clean two-way syncing between tools',
    ],
    steps: [
      {
        num: 'STEP 01',
        title: 'Map the workflow',
        desc: 'Audit every click, spreadsheet, and handoff step.',
      },
      {
        num: 'STEP 02',
        title: 'Design the flow',
        desc: 'Define exact triggers, retries, and fallback rules.',
      },
      {
        num: 'STEP 03',
        title: 'Build & test',
        desc: 'Validate edge cases safely before touching production.',
      },
      {
        num: 'STEP 04',
        title: 'Monitor 24/7',
        desc: 'Hand over documentation with live error tracking.',
      },
    ],
    benefits: [
      { stat: '24/7', label: 'Instant event triggers without delays' },
      { stat: 'Zero', label: 'Duplicate contacts with format checks' },
      { stat: 'Human+', label: 'Optional approval before external sends' },
      { stat: '30-Day', label: 'Full money-back guarantee' },
    ],
    tools: ['CRM', 'Email', 'Database', 'Cloud', 'Webhooks', 'Calendar'],
    results: [
      { stat: '1–3 wks', label: 'Typical build time for core workflows' },
      { stat: '100%', label: 'Deployed inside your own accounts' },
      { stat: '99.9%', label: 'Monitored pipeline reliability target' },
    ],
    faqs: [
      {
        question: 'Which apps and tools can you connect?',
        answer:
          'We integrate modern CRMs, Gmail, Microsoft Outlook, calendars, project boards, accounting software, and any custom system with webhooks or a REST API.',
      },
      {
        question: 'Will automation overwrite existing records or break workflows?',
        answer:
          'No. We test against staging or sample payloads first, normalize formats, check for existing IDs to avoid duplicates, and keep rollback safety logs.',
      },
      {
        question: 'Can AI draft emails without sending them automatically?',
        answer:
          'Yes. We routinely stage ready-to-review draft replies inside your Gmail or Outlook inbox so a staff member clicks Send on sensitive messages.',
      },
      {
        question: 'Can we expand or change steps later?',
        answer:
          'Yes. You own the entire setup with clear documentation, and our team can extend workflows as your business grows.',
      },
    ],
    relatedSlugs: ['custom-ai-agents', 'document-processing', 'ai-analytics-reporting'],
    ctaBanner: {
      watermark: 'FLOW',
      heading: 'Ready to connect your business apps?',
    },
  },
  {
    id: 3,
    num: '03',
    slug: 'ai-chatbots',
    name: 'AI Chatbots',
    shortName: 'Chatbots',
    shortDesc: 'Answer visitors and Meta DMs instantly 24/7.',
    navTag: 'Website, WhatsApp, IG & Messenger',
    iconKey: 'chatbots',
    pills: ['Website', 'Meta DMs'],
    seoTitle: 'AI Chatbots for Website, WhatsApp & Instagram | MetricDevs',
    metaDescription:
      'RAG-grounded AI chatbots across your website, WhatsApp Business API, Instagram DMs, and Facebook Messenger to qualify leads and book calls 24/7.',
    heroWord: 'CHATBOTS',
    h1Before: 'AI ',
    h1Accent: 'Chatbots',
    lead: 'Website and Meta messaging assistants across WhatsApp, Instagram DMs, and Messenger that qualify leads around the clock.',
    previewSummary:
      'Unified chat grounded in your verified services—turning late-night questions into booked calls.',
    previewLog: [
      { label: 'WhatsApp DM answered', time: '0.8s', status: 'done' },
      { label: 'Service & budget qualified', time: '1s', status: 'done' },
      { label: 'Calendar link & CRM deal synced', time: 'now', status: 'active' },
    ],
    previewHighlightStat: '< 10s',
    previewHighlightLabel: 'Instant answers across Web, WhatsApp & IG',
    previewTags: ['Website chat', 'WhatsApp & IG', 'Lead capture'],
    heroPipeline: {
      triggerTitle: 'Visitor messages on Web or WhatsApp',
      triggerTime: '0.0s',
      aiActionTitle: 'Checks approved docs & replies',
      aiTime: '0.9s',
      outputs: ['Question answered', 'Lead qualified', 'CRM synced'],
      statusLabel: 'Official Meta API · RAG grounded',
    },
    diagram: {
      inputs: ['Website chat', 'WhatsApp / IG', 'Messenger'],
      outputs: ['Accurate answer', 'Lead captured', 'Human takeover'],
    },
    overview: {
      title: 'Reply in seconds across web chat and every Meta inbox',
      body: 'Modern buyers do not wait two days for contact-form replies. Our assistants connect your website widget, WhatsApp Business API, Instagram DMs, and Messenger to one vetted knowledge base—answering accurately and booking qualified calls.',
    },
    automates: [
      'Service, turnaround & FAQ replies',
      'WhatsApp & Instagram DM lead intake',
      'Website chat qualification & booking',
      'Multilingual customer support',
      'Clean CRM contact & deal sync',
      'Instant one-click human takeover',
    ],
    steps: [
      {
        num: 'STEP 01',
        title: 'Curate your knowledge',
        desc: 'Organize service guides, FAQs, and approved pricing rules.',
      },
      {
        num: 'STEP 02',
        title: 'Ground with RAG',
        desc: 'Restrict replies strictly to your vetted company facts.',
      },
      {
        num: 'STEP 03',
        title: 'Connect channels',
        desc: 'Link Website chat and official Meta Cloud APIs.',
      },
      {
        num: 'STEP 04',
        title: 'Go live globally',
        desc: 'Serve prospects in Canada and worldwide with live oversight.',
      },
    ],
    benefits: [
      { stat: '24/7', label: 'Instant response on Web & Social DMs' },
      { stat: '4-in-1', label: 'Website, WhatsApp, IG & Messenger synced' },
      { stat: 'Official', label: 'Meta Cloud API compliant integration' },
      { stat: '30-Day', label: 'Full money-back guarantee' },
    ],
    tools: ['Website', 'WhatsApp', 'Instagram', 'Messenger', 'CRM', 'Calendar'],
    results: [
      { stat: '< 10s', label: 'Typical response latency across channels' },
      { stat: 'Zero', label: 'Hallucinated pricing outside approved docs' },
      { stat: '1-Click', label: 'Smooth human takeover in shared inbox' },
    ],
    faqs: [
      {
        question: 'Can one AI assistant handle Website, WhatsApp, and Instagram DMs?',
        answer:
          'Yes. All channels connect to one shared knowledge base and qualification workflow so answers stay accurate everywhere.',
      },
      {
        question: 'Is it safe for our WhatsApp Business and Instagram accounts?',
        answer:
          'Yes. We build strictly on the official Meta Business Cloud API and respect messaging windows and opt-in template rules.',
      },
      {
        question: 'How do you stop the chatbot from guessing wrong details?',
        answer:
          'We ground responses with Retrieval-Augmented Generation (RAG) over your vetted docs and route unclear requests to a human.',
      },
      {
        question: 'Do you set this up for teams outside North America too?',
        answer:
          'Yes. We serve businesses in Canada and all over the world, supporting multi-language chat flows.',
      },
    ],
    relatedSlugs: ['ai-voice-agents', 'custom-ai-agents', 'crm-sales-automation'],
    ctaBanner: {
      watermark: 'CHAT',
      heading: 'Ready to convert visitors and DMs 24/7?',
    },
  },
  {
    id: 4,
    num: '04',
    slug: 'ai-voice-agents',
    name: 'AI Voice Agents',
    shortName: 'Voice',
    shortDesc: 'Natural phone receptionists for calls and bookings.',
    navTag: 'Phone calls, bookings, support',
    iconKey: 'voice',
    pills: ['Calls', 'Bookings'],
    seoTitle: 'AI Voice Agents & 24/7 Phone Receptionists | MetricDevs',
    metaDescription:
      'Low-latency AI phone call engines that answer on the first ring, qualify callers, book Google or Outlook calendar slots, and transfer urgent calls cleanly.',
    heroWord: 'VOICE',
    h1Before: 'AI Voice ',
    h1Accent: 'Agents',
    lead: 'Natural-sounding phone receptionists that pick up on the first ring, book appointments, and log summaries 24/7.',
    previewSummary:
      'Stop losing callers to voicemail. Check live calendar openings and confirm appointments right on the call.',
    previewLog: [
      { label: 'Answered on first ring', time: '< 1s', status: 'done' },
      { label: 'Calendar slot checked & booked', time: '0:42', status: 'done' },
      { label: 'Call summary sent to CRM', time: 'now', status: 'active' },
    ],
    previewHighlightStat: '24/7',
    previewHighlightLabel: 'Every inbound call answered—zero hold music',
    previewTags: ['Inbound calls', 'Bookings', 'Warm transfers'],
    heroPipeline: {
      triggerTitle: 'Customer calls your business line',
      triggerTime: '0.0s',
      aiActionTitle: 'Talks, checks slots & books',
      aiTime: '0.6s',
      outputs: ['Call answered', 'Calendar booked', 'Summary logged'],
      statusLabel: 'Barge-in ready · Warm transfer supported',
    },
    diagram: {
      inputs: ['Incoming call', 'After-hours ring', 'Overflow queue'],
      outputs: ['Appointment set', 'Calendar invite', 'Warm transfer'],
    },
    overview: {
      title: 'Never miss another high-intent phone call',
      body: 'Callers who hit voicemail almost never leave a message—they dial your competitor next. Our voice agents handle multiple calls at once, chat naturally with interruption support, and book straight onto Google or Microsoft Outlook calendars.',
    },
    automates: [
      '24/7 inbound call answering',
      'Live Google & Outlook appointment booking',
      'Caller intent & service qualification',
      'Warm SIP transfer for VIP or urgent calls',
      'Appointment confirmation emails & SMS',
      'Structured call transcripts inside your CRM',
    ],
    steps: [
      {
        num: 'STEP 01',
        title: 'Map call paths',
        desc: 'Define greetings, booking rules, and escalation triggers.',
      },
      {
        num: 'STEP 02',
        title: 'Tune voice & rules',
        desc: 'Select voice tone and lock pricing/policy guardrails.',
      },
      {
        num: 'STEP 03',
        title: 'Bind calendar & CRM',
        desc: 'Connect live availability and structured CRM logging.',
      },
      {
        num: 'STEP 04',
        title: 'Launch on your line',
        desc: 'Forward calls or connect a dedicated business number.',
      },
    ],
    benefits: [
      { stat: '0', label: 'Voicemail drop-offs after business hours' },
      { stat: 'Multi', label: 'Handles concurrent campaign call spikes' },
      { stat: 'Live', label: 'Real-time Google & Outlook slot checks' },
      { stat: '30-Day', label: 'Full money-back guarantee' },
    ],
    tools: ['Telephony', 'Calendar', 'SMS', 'CRM', 'Voice AI', 'Webhooks'],
    results: [
      { stat: '< 1s', label: 'Turn-taking voice responsiveness' },
      { stat: '24/7', label: 'Consistent phone coverage globally' },
      { stat: '100%', label: 'Call summaries saved cleanly to CRM' },
    ],
    faqs: [
      {
        question: 'Does the voice agent sound robotic or pause awkwardly?',
        answer:
          'No. We use low-latency streaming voice models with natural pacing and interruption handling so callers can speak normally.',
      },
      {
        question: 'Can it transfer calls to a live person when needed?',
        answer:
          'Yes. VIP callers, emergencies, or requests for a real person trigger an immediate warm transfer with context attached.',
      },
      {
        question: 'Does it work with Google Calendar and Microsoft Outlook?',
        answer:
          'Yes. It reads real-time free/busy slots, respects buffer times, and sends invites while still on the line.',
      },
      {
        question: 'Can we keep our existing business phone number?',
        answer:
          'Yes. You can forward missed/after-hours calls to the agent or route all inbound calls directly without changing numbers.',
      },
    ],
    relatedSlugs: ['ai-chatbots', 'custom-ai-agents', 'crm-sales-automation'],
    ctaBanner: {
      watermark: 'CALLS',
      heading: 'Ready to answer every inbound call?',
    },
  },
  {
    id: 5,
    num: '05',
    slug: 'crm-sales-automation',
    name: 'CRM & Sales Automation',
    shortName: 'CRM & Sales',
    shortDesc: 'Score leads, follow up and keep pipelines clean.',
    navTag: 'Score leads and follow up',
    iconKey: 'crm',
    pills: ['Leads', 'Pipeline'],
    seoTitle: 'CRM & Sales Pipeline Automation | MetricDevs',
    metaDescription:
      'Connect web forms, emails, and messaging channels to score leads automatically, eliminate duplicate CRM records, and schedule timely follow-ups.',
    heroWord: 'PIPELINE',
    h1Before: 'CRM & Sales ',
    h1Accent: 'Automation',
    lead: 'Score inbound leads, trigger fast follow-ups, and keep deal stages clean without making reps do data entry.',
    previewSummary:
      'Turn scattered inquiries across forms, DMs, and email threads into structured, deduplicated CRM deals.',
    previewLog: [
      { label: 'Inbound lead enriched & scored', time: '1s', status: 'done' },
      { label: 'Owner assigned & slot sent', time: '1s', status: 'done' },
      { label: 'Deal stage & notes updated', time: 'now', status: 'active' },
    ],
    previewHighlightStat: 'Zero',
    previewHighlightLabel: 'Duplicate records or forgotten follow-ups',
    previewTags: ['Lead scoring', 'Follow-ups', 'Pipeline hygiene'],
    heroPipeline: {
      triggerTitle: 'New prospect enters pipeline',
      triggerTime: '0.0s',
      aiActionTitle: 'Deduplicates, scores & routes',
      aiTime: '0.9s',
      outputs: ['Deal scored', 'Rep assigned', 'Follow-up queued'],
      statusLabel: 'Strict enum validation · Clean CRM data',
    },
    diagram: {
      inputs: ['New enquiry', 'Reply received', 'Meeting held'],
      outputs: ['Rep assigned', 'Stage updated', 'Next task set'],
    },
    overview: {
      title: 'A sales pipeline that updates itself',
      body: 'Sales reps lose hours each week logging call notes, formatting phone numbers, and chasing stale deals. We wire your CRM directly to your inbox, calendar, and lead forms so every record stays structured and timely.',
    },
    automates: [
      'Automatic lead scoring and owner routing',
      'Meeting-note-to-CRM deal summaries',
      'Staged personalized follow-up drafts',
      'Contact deduplication & field normalization',
      'Stalled-deal reminders in Slack or email',
      'Automated closed-won onboarding handoffs',
    ],
    steps: [
      {
        num: 'STEP 01',
        title: 'Audit pipeline hygiene',
        desc: 'Standardize stages, required fields, and lead criteria.',
      },
      {
        num: 'STEP 02',
        title: 'Build scoring logic',
        desc: 'Combine firmographic clues with inquiry intent.',
      },
      {
        num: 'STEP 03',
        title: 'Connect intake & inbox',
        desc: 'Link web forms, social DMs, calls, and email threads.',
      },
      {
        num: 'STEP 04',
        title: 'Launch & verify',
        desc: 'Monitor clean record creation and team speed.',
      },
    ],
    benefits: [
      { stat: '100%', label: 'Inbound inquiries logged systematically' },
      { stat: 'Zero', label: 'Duplicate contacts created by automation' },
      { stat: 'Fast', label: 'Sub-minute routing to the right rep' },
      { stat: '30-Day', label: 'Full money-back guarantee' },
    ],
    tools: ['CRM', 'Email', 'Calendar', 'Forms', 'Chat', 'Analytics'],
    results: [
      { stat: '2–4 wks', label: 'To automate core lead-to-deal workflows' },
      { stat: 'Human+', label: 'Reps approve outbound deal sequences' },
      { stat: 'Clean', label: 'Normalized records ready for forecasting' },
    ],
    faqs: [
      {
        question: 'Which CRMs do you integrate with?',
        answer:
          'We support HubSpot, Pipedrive, Salesforce, Airtable, GoHighLevel, and custom relational CRMs via official APIs.',
      },
      {
        question: 'Will reps lose visibility or control?',
        answer:
          'Never. Automated follow-ups can stage drafts for approval, and reps keep full pause/override controls.',
      },
      {
        question: 'How do you stop messy duplicate contacts?',
        answer:
          'Every write normalizes emails, domains, and phone numbers first, checking existing IDs before updating or creating records.',
      },
      {
        question: 'Can closing a deal trigger downstream tasks automatically?',
        answer:
          'Yes. Moving a deal to Closed-Won can create onboarding folders, kickoff emails, and initial billing drafts cleanly.',
      },
    ],
    relatedSlugs: ['custom-ai-agents', 'marketing-automation', 'ai-analytics-reporting'],
    ctaBanner: {
      watermark: 'DEALS',
      heading: 'Ready for a pipeline that stays clean?',
    },
  },
  {
    id: 6,
    num: '06',
    slug: 'marketing-automation',
    name: 'Marketing Automation',
    shortName: 'Marketing',
    shortDesc: 'Campaigns, follow-ups and content built for your voice.',
    navTag: 'Content, emails and campaigns',
    iconKey: 'marketing',
    pills: ['Content', 'Email'],
    seoTitle: 'AI Marketing & Lifecycle Campaign Automation | MetricDevs',
    metaDescription:
      'Automate audience segmentation, brand-consistent content drafts, nurture sequences, and campaign performance digests with human editorial approval.',
    heroWord: 'CAMPAIGNS',
    h1Before: 'Marketing ',
    h1Accent: 'Automation',
    lead: 'Targeted campaigns, lifecycle follow-ups, and brand-aligned drafts that run consistently without burying your team.',
    previewSummary:
      'Automate segmentation, campaign drafting, and performance summaries while keeping brand approval in your hands.',
    previewLog: [
      { label: 'Audience segment synced', time: '1s', status: 'done' },
      { label: 'Campaign sequence drafted', time: '3s', status: 'done' },
      { label: 'Weekly digest sent to team', time: 'now', status: 'active' },
    ],
    previewHighlightStat: 'On-Brand',
    previewHighlightLabel: 'Trained on your tone with human sign-off',
    previewTags: ['Lifecycle email', 'Content ops', 'Campaign reports'],
    heroPipeline: {
      triggerTitle: 'Lead downloads guide or signs up',
      triggerTime: '0.0s',
      aiActionTitle: 'Segments & prepares tailored copy',
      aiTime: '1.4s',
      outputs: ['Segment tagged', 'Draft staged', 'Metrics tracked'],
      statusLabel: 'Editorial review gates · Global schedules',
    },
    diagram: {
      inputs: ['New subscriber', 'Lead inquiry', 'Site milestone'],
      outputs: ['Email queued', 'Post drafted', 'Report sent'],
    },
    overview: {
      title: 'Consistent campaigns without manual busywork',
      body: 'Marketing teams spend too much time wrangling CSV lists and pulling weekly campaign stats instead of strategy. We automate segmentation, first-draft copy grounded in your brand guide, and automated performance briefs.',
    },
    automates: [
      'Smart audience tagging & segmentation',
      'Personalized post-inquiry nurture sequences',
      'SEO blog & social first-draft workflows',
      'Re-engagement follow-ups for dormant leads',
      'Approval-gated content publishing queues',
      'Weekly multi-channel campaign digests',
    ],
    steps: [
      {
        num: 'STEP 01',
        title: 'Audit your funnel',
        desc: 'Identify drop-off points between capture and call booking.',
      },
      {
        num: 'STEP 02',
        title: 'Codify brand voice',
        desc: 'Supply approved examples, claims rules, and positioning.',
      },
      {
        num: 'STEP 03',
        title: 'Build automations',
        desc: 'Connect forms, email platforms, and CRM segments.',
      },
      {
        num: 'STEP 04',
        title: 'Review & scale',
        desc: 'Publish with clean attribution and weekly insights.',
      },
    ],
    benefits: [
      { stat: 'Cohesive', label: 'Every draft follows your approved tone' },
      { stat: 'Global', label: 'Time-zone aware scheduling worldwide' },
      { stat: 'Human+', label: 'Nothing publishes without your sign-off' },
      { stat: '30-Day', label: 'Full money-back guarantee' },
    ],
    tools: ['Email', 'Social', 'Website', 'CRM', 'CMS', 'Analytics'],
    results: [
      { stat: 'Unified', label: 'Forms, CRM, and email stay aligned' },
      { stat: 'Zero', label: 'Manual CSV list exports before sends' },
      { stat: 'Weekly', label: 'Clear plain-English campaign digests' },
    ],
    faqs: [
      {
        question: 'Will AI-drafted campaigns sound generic or robotic?',
        answer:
          'No. We ground generation strictly against your existing messaging, case studies, and style constraints—and keep human review upfront.',
      },
      {
        question: 'Do we keep approval control before anything goes out?',
        answer:
          'Yes. Content and campaign sends wait in clean approval queues inside your workspace until approved.',
      },
      {
        question: 'Which email and CRM platforms do you connect?',
        answer:
          'We connect modern email tools, webhooks, headless CMS setups, and CRMs cleanly through official APIs.',
      },
      {
        question: 'Can you help boost organic visibility alongside automation?',
        answer:
          'Yes. We structure playbooks and landing assets with schema markup and clean SEO/AI-search readiness.',
      },
    ],
    relatedSlugs: ['ai-analytics-reporting', 'crm-sales-automation', 'ai-chatbots'],
    ctaBanner: {
      watermark: 'GROW',
      heading: 'Ready to scale your outreach cleanly?',
    },
  },
  {
    id: 7,
    num: '07',
    slug: 'document-processing',
    name: 'Document Processing',
    shortName: 'Documents',
    shortDesc: 'Extract invoices, receipts, POs and PDFs cleanly.',
    navTag: 'Invoices, forms and PDFs',
    iconKey: 'documents',
    pills: ['Invoices', 'PDFs'],
    seoTitle: 'Automated Document & Invoice Processing | MetricDevs',
    metaDescription:
      'Turn PDF invoices, receipts, contracts, and forms into structured, math-verified ledger and database entries with human approval gates.',
    heroWord: 'DOCUMENTS',
    h1Before: 'Document ',
    h1Accent: 'Processing',
    lead: 'Turn invoices, receipts, contracts, and messy PDFs into clean, checksum-verified data in seconds instead of manual typing.',
    previewSummary:
      'Layout-agnostic extraction paired with strict line-item math checks and human sign-off on anomalies.',
    previewLog: [
      { label: 'PDF invoice ingested & parsed', time: '2.1s', status: 'done' },
      { label: 'Line-item sum & PO verified', time: '0.4s', status: 'done' },
      { label: 'Approved entry synced to ledger', time: 'now', status: 'active' },
    ],
    previewHighlightStat: 'Checksum',
    previewHighlightLabel: 'Mathematical validation on every total',
    previewTags: ['Invoices', 'PO matching', 'Contracts'],
    heroPipeline: {
      triggerTitle: 'Vendor PDF invoice arrives',
      triggerTime: '0.0s',
      aiActionTitle: 'Extracts fields & checks math',
      aiTime: '1.9s',
      outputs: ['Fields extracted', 'Totals verified', 'Ledger staged'],
      statusLabel: 'Strict math validation · Audit trail saved',
    },
    diagram: {
      inputs: ['PDF invoice', 'Email attachment', 'Scanned form'],
      outputs: ['Fields parsed', 'Math checked', 'Human approved'],
    },
    overview: {
      title: 'Eliminate manual PDF re-keying and month-end crunch',
      body: 'Template scanners break whenever a vendor updates their PDF layout. Our multimodal pipelines read invoices, bills, receipts, and contracts semantically—then verify every line-item sum and tax total in deterministic code before staging ledger updates.',
    },
    automates: [
      'Vendor invoice & receipt line-item capture',
      'Mathematical subtotal & tax verification',
      'Purchase order & contract rate matching',
      'Duplicate invoice ID & bank-change checks',
      'One-click Slack or email approval routing',
      'Structured accounting & ERP ledger syncs',
    ],
    steps: [
      {
        num: 'STEP 01',
        title: 'Collect sample docs',
        desc: 'Review real PDFs, scans, and accounting categories.',
      },
      {
        num: 'STEP 02',
        title: 'Configure extractors',
        desc: 'Define strict typed fields independent of layout.',
      },
      {
        num: 'STEP 03',
        title: 'Add code checks',
        desc: 'Enforce line math, PO tolerance, and duplicate alerts.',
      },
      {
        num: 'STEP 04',
        title: 'Connect ledger & audit',
        desc: 'Stage entries linked back to each source PDF.',
      },
    ],
    benefits: [
      { stat: 'Zero', label: 'Manual PDF re-keying for routine bills' },
      { stat: '100%', label: 'Deterministic math check on every invoice' },
      { stat: 'Human+', label: 'Anomalies & bank edits pause for review' },
      { stat: '30-Day', label: 'Full money-back guarantee' },
    ],
    tools: ['PDF / OCR', 'Email', 'Accounting', 'ERP', 'Storage', 'REST API'],
    results: [
      { stat: 'Audit', label: 'Every synced entry links to its source file' },
      { stat: 'Private', label: 'Zero training on your financial records' },
      { stat: '2–4 wks', label: 'From sample bills to live automation' },
    ],
    faqs: [
      {
        question: 'Which document types can you process automatically?',
        answer:
          'Vendor bills, client invoices, scanned receipts, purchase orders, onboarding forms, and multi-page contracts.',
      },
      {
        question: 'How do you stop AI from misreading invoice amounts?',
        answer:
          'Every extracted bill runs through deterministic validation in code—recomputing line-item sums against tax and totals and pausing discrepancies for review.',
      },
      {
        question: 'Can this connect to our existing accounting platform?',
        answer:
          'Yes. Modern cloud accounting platforms expose REST APIs for staging vendor bills, client invoices, and payment statuses cleanly.',
      },
      {
        question: 'What happens if a vendor changes PDF layout or bank details?',
        answer:
          'Layout-agnostic extraction adapts cleanly to format changes, while any unexpected vendor bank detail change automatically triggers a mandatory human approval gate.',
      },
    ],
    relatedSlugs: ['workflow-automation', 'ai-analytics-reporting', 'custom-ai-agents'],
    ctaBanner: {
      watermark: 'INVOICES',
      heading: 'Ready to clear manual document backlog?',
    },
  },
  {
    id: 8,
    num: '08',
    slug: 'ai-analytics-reporting',
    name: 'AI Analytics & Reporting',
    shortName: 'Analytics',
    shortDesc: 'Dashboards and plain-English insights on autopilot.',
    navTag: 'Dashboards and plain-English KPIs',
    iconKey: 'analytics',
    pills: ['Dashboards', 'KPIs'],
    seoTitle: 'Custom Business Dashboards & AI Analytics | MetricDevs',
    metaDescription:
      'Unify CRM, billing, and operational data into fast mobile-friendly dashboards with governed plain-English Q&A and automated weekly variance reports.',
    heroWord: 'INSIGHTS',
    h1Before: 'AI Analytics & ',
    h1Accent: 'Reporting',
    lead: 'Live business dashboards and plain-English reporting that stay accurate, eliminate messy spreadsheets, and flag what shifted.',
    previewSummary:
      'Consolidate sales, margins, and cash flow into one fast interface with governed plain-English Q&A.',
    previewLog: [
      { label: 'Sales & billing pipelines synced', time: '2s', status: 'done' },
      { label: 'KPI definitions reconciled', time: '0.5s', status: 'done' },
      { label: 'Monday summary ready', time: 'now', status: 'active' },
    ],
    previewHighlightStat: 'Governed',
    previewHighlightLabel: 'Locked formulas—zero hallucinated math',
    previewTags: ['KPI dashboards', 'Plain-English Q&A', 'Alerts'],
    heroPipeline: {
      triggerTitle: 'Executive asks a KPI question',
      triggerTime: '0.0s',
      aiActionTitle: 'Queries locked metric layer',
      aiTime: '1.2s',
      outputs: ['Dashboard updated', 'Margin checked', 'Summary sent'],
      statusLabel: 'Verified formulas · Zero CSV exports',
    },
    diagram: {
      inputs: ['CRM pipeline', 'Billing data', 'Operations DB'],
      outputs: ['Live dashboard', 'Plain-English Q&A', 'Weekly brief'],
    },
    overview: {
      title: 'Stop wrestling weekly spreadsheets for basic answers',
      body: 'Connecting raw LLMs straight to production SQL tables risks wrong joins and bad numbers. We enforce a clean semantic layer where Gross Margin, CAC, and cash flow formulas live in verified code—so your plain-English questions always return auditable facts.',
    },
    automates: [
      'Real-time executive & team KPI dashboards',
      'Plain-English conversational metric Q&A',
      'Conformed formulas across sales & finance',
      'Automated Monday variance & cash-flow briefs',
      'Early anomaly & churn risk notifications',
      'Mobile-first fast views for founders',
    ],
    steps: [
      {
        num: 'STEP 01',
        title: 'Connect data sources',
        desc: 'Sync CRM, payment processors, ledgers, and databases.',
      },
      {
        num: 'STEP 02',
        title: 'Lock metric definitions',
        desc: 'Define revenue, margin, and cohort formulas in code.',
      },
      {
        num: 'STEP 03',
        title: 'Build fast UI',
        desc: 'Design focused views around the 6–8 KPIs you actually use.',
      },
      {
        num: 'STEP 04',
        title: 'Add Q&A & digests',
        desc: 'Schedule weekly briefs and verified natural-language lookup.',
      },
    ],
    benefits: [
      { stat: '1 View', label: 'Unified truth across sales, ops & billing' },
      { stat: 'Zero', label: 'Guessed SQL or made-up KPI numbers' },
      { stat: 'Mobile', label: 'Readable live metrics on any device' },
      { stat: '30-Day', label: 'Full money-back guarantee' },
    ],
    tools: ['Databases', 'BI', 'CRM', 'Payments', 'Accounting', 'Email'],
    results: [
      { stat: 'Verified', label: 'Every plain-English answer cites real logic' },
      { stat: '15 min', label: 'Focused leadership reviews without CSV prep' },
      { stat: '2–4 wks', label: 'To launch custom operational dashboards' },
    ],
    faqs: [
      {
        question: 'How do you keep an AI data assistant from inventing numbers?',
        answer:
          'The model never performs mental math or guesses arbitrary SQL. It calls locked, pre-tested metric endpoints where every formula is explicitly defined in code.',
      },
      {
        question: 'Which tools and databases can feed our dashboard?',
        answer:
          'We unify CRMs, payment platforms, accounting tools, PostgreSQL/MySQL databases, analytics feeds, and spreadsheets.',
      },
      {
        question: 'Do we need an internal data engineering team?',
        answer:
          'No. MetricDevs builds the sync pipelines, semantic metric layer, and dashboard UI inside your own cloud accounts.',
      },
      {
        question: 'Can we check margins and ask questions from mobile?',
        answer:
          'Yes. Every dashboard is responsive and fast on phones as well as desktop monitors.',
      },
    ],
    relatedSlugs: ['crm-sales-automation', 'document-processing', 'custom-ai-development'],
    ctaBanner: {
      watermark: 'DATA',
      heading: 'Ready for dashboards without spreadsheet chaos?',
    },
  },
  {
    id: 9,
    num: '09',
    slug: 'custom-ai-development',
    name: 'Custom AI Development',
    shortName: 'Custom Dev',
    shortDesc: 'Websites, portals & private AI tools built to own.',
    navTag: 'Websites, portals & AI tools',
    iconKey: 'development',
    pills: ['Custom', 'Private'],
    seoTitle: 'Custom AI Software, Portals & Websites | MetricDevs',
    metaDescription:
      'High-performance business websites, custom client portals, internal AI copilots, and private VPC deployments engineered with 100% source-code ownership.',
    heroWord: 'BUILD',
    h1Before: 'Custom AI ',
    h1Accent: 'Development',
    lead: 'High-speed business websites, custom client portals, and private AI tools engineered around your exact workflow—100% owned by you.',
    previewSummary:
      'When off-the-shelf templates fall short, we engineer production software deployed directly under your company accounts.',
    previewLog: [
      { label: 'Architecture & schema verified', time: 'Wk 1', status: 'done' },
      { label: 'Fast UI & API deployed', time: 'Wk 2', status: 'done' },
      { label: 'Full repo transferred to client', time: 'now', status: 'active' },
    ],
    previewHighlightStat: '100%',
    previewHighlightLabel: 'Source code, IP & cloud ownership from day one',
    previewTags: ['Websites & SEO', 'Client portals', 'Private AI'],
    heroPipeline: {
      triggerTitle: 'Your workflow brief or web goal',
      triggerTime: 'Week 1',
      aiActionTitle: 'Architected, tested & hardened',
      aiTime: 'Weeks 2–3',
      outputs: ['Web app live', 'Schemas guarded', 'Repo owned'],
      statusLabel: 'Zero lock-in · Production observability',
    },
    diagram: {
      inputs: ['Your brief', 'Existing APIs', 'Strict rules'],
      outputs: ['Fast web app', 'Secure backend', 'Full codebase'],
    },
    overview: {
      title: 'Production web & AI software engineered for full ownership',
      body: 'No-code wrappers break under real traffic and trap your team on rented tools. We engineer fast TypeScript/React web platforms, custom portals, and private AI integrations with strict input validation, SEO/AI readiness, and clean repos you own outright.',
    },
    automates: [
      'High-converting business websites & SEO architecture',
      'Custom client portals & internal AI copilots',
      'Private VPC & zero-retention model endpoints',
      'Legacy system API wrappers & sync engines',
      'Role-based permissions & secret isolation',
      'Structured telemetry & health monitoring',
    ],
    steps: [
      {
        num: 'STEP 01',
        title: 'Architecture audit',
        desc: 'Map bottlenecks, user journeys, and security constraints.',
      },
      {
        num: 'STEP 02',
        title: 'Working prototype',
        desc: 'Ship interactive core screens and schemas early.',
      },
      {
        num: 'STEP 03',
        title: 'Full integration',
        desc: 'Connect databases, auth, AI guards, and payment APIs.',
      },
      {
        num: 'STEP 04',
        title: 'Handoff & support',
        desc: 'Deploy under your accounts with docs and support.',
      },
    ],
    benefits: [
      { stat: '100%', label: 'Source code & GitHub ownership' },
      { stat: 'Private', label: 'Zero training & optional private VPC hosting' },
      { stat: '2–4 wks', label: 'Focused sprint delivery cadence' },
      { stat: '30-Day', label: 'Full money-back guarantee' },
    ],
    tools: ['TypeScript', 'React', 'Python', 'Cloud', 'Postgres', 'Security'],
    results: [
      { stat: 'Fast', label: 'Built for sub-second load speed & SEO' },
      { stat: 'Zero', label: 'Proprietary vendor lock-in or black boxes' },
      { stat: 'Global', label: 'Serving Canada and teams worldwide' },
    ],
    faqs: [
      {
        question: 'Who owns the source code and accounts?',
        answer:
          'You do. Every line of code, prompt configuration, and cloud setup lives in your own GitHub and cloud accounts.',
      },
      {
        question: 'Do you build marketing websites as well as AI backends?',
        answer:
          'Yes. We build fast, SEO- and AI-discoverable custom business websites alongside portals, dashboards, and AI agent backends.',
      },
      {
        question: 'How is customer and company data protected?',
        answer:
          'We enforce zero-retention endpoints, isolate secrets outside prompts, and validate tool parameters with strict schemas.',
      },
      {
        question: 'How is custom software scoped and priced?',
        answer:
          'After a free 30-minute strategy call, we propose fixed-scope milestones with clear deliverables—plus our 30-day money-back guarantee.',
      },
    ],
    relatedSlugs: ['custom-ai-agents', 'ai-analytics-reporting', 'workflow-automation'],
    ctaBanner: {
      watermark: 'BUILD',
      heading: 'Have a custom software or AI build in mind?',
    },
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES_LIST.find((s) => s.slug === slug);
}
