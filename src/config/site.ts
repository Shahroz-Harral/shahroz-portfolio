export interface ServiceOption {
  slug: string;
  label: string;
}

export const SERVICE_OPTIONS: ServiceOption[] = [
  { slug: 'ai-assistants-chatbots', label: 'AI Assistants & Chatbots' },
  { slug: 'meta-messaging-bots', label: 'Meta Messaging Bots (WhatsApp / IG / FB)' },
  { slug: 'ai-voice-agents', label: 'AI Phone & Voice Agents' },
  { slug: 'workflow-automation', label: 'Workflow Automation' },
  { slug: 'finance-automation', label: 'Automated Invoicing & Finance Ops' },
  { slug: 'dashboards-insights', label: 'Business Dashboards & Data Insights' },
  { slug: 'websites-custom-software', label: 'Websites & Custom Software' },
  { slug: 'general-strategy', label: 'AI Strategy & Architecture Consultation' },
];

export const SITE_CONFIG = {
  brandName: 'MetricDevs',
  domain: 'metricdevs.com',
  baseUrl: 'https://metricdevs.com',
  email: 'hello@metricdevs.com',
  tagline: 'BUILD • AUTOMATE • SCALE',
  calendlyUrl: import.meta.env.VITE_CALENDLY_URL || '',
  contactFormEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '',
  web3FormsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
} as const;
