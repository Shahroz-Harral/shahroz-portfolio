export interface ServiceOption {
  slug: string;
  label: string;
}

export const SERVICE_OPTIONS: ServiceOption[] = [
  { slug: 'custom-ai-agents', label: 'Custom AI Agents' },
  { slug: 'workflow-automation', label: 'Workflow Automation' },
  { slug: 'ai-chatbots', label: 'AI Chatbots (Website / WhatsApp / IG / FB)' },
  { slug: 'ai-voice-agents', label: 'AI Voice Agents' },
  { slug: 'crm-sales-automation', label: 'CRM & Sales Automation' },
  { slug: 'marketing-automation', label: 'Marketing Automation' },
  { slug: 'document-processing', label: 'Document Processing & Invoicing' },
  { slug: 'ai-analytics-reporting', label: 'AI Analytics & Reporting' },
  { slug: 'custom-ai-development', label: 'Custom AI Development' },
  { slug: 'general-strategy', label: 'AI Strategy & Architecture Consultation' },
];

export const SITE_CONFIG = {
  brandName: 'MetricDevs',
  domain: 'metricdevs.com',
  baseUrl: 'https://metricdevs.com',
  email: 'hello@metricdevs.com',
  tagline: 'BUILD • AUTOMATE • SCALE',
  calendlyUrl:
    import.meta.env.VITE_CALENDLY_URL ||
    'https://calendly.com/metricdevs/ai-strategy-architecture-call',
  contactFormEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '',
  web3FormsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
} as const;
