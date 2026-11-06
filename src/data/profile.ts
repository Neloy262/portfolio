export type PillarId = 'ai' | 'telecom' | 'platform';

export interface Pillar {
  id: PillarId;
  label: string;
  short: string;
  blurb: string;
}

export const pillars: Pillar[] = [
  {
    id: 'ai',
    label: 'Applied AI & LLM Agents',
    short: 'AI',
    blurb:
      'RAN-ops agents with root-cause analysis and RAG knowledge bases, MCP tool servers, and fully offline voice AI on edge GPUs.',
  },
  {
    id: 'telecom',
    label: 'Telecom & Network Management',
    short: 'Telecom',
    blurb:
      'TR-069 ACS, SNMPv3, fault/performance/config management and zero-touch provisioning for small-cell RAN fleets.',
  },
  {
    id: 'platform',
    label: 'Kubernetes & Platform',
    short: 'Platform',
    blurb:
      'Production Kubernetes for operator deployments: networking, TLS ingress, monitoring and observability.',
  },
];

export const profile = {
  name: 'Mahmud Sarwar',
  headline: 'AI & Telecom Platform Engineer',
  org: 'Nybsys',
  location: '', // TODO: e.g. "Dhaka, Bangladesh"
  pitch:
    'Network management systems for 4G LTE small-cell fleets, LLM agents that reason over live RAN KPIs and alarms, and the Kubernetes platforms that carry both into operator networks.',
  bio: [
    'Since 2022 I have worked on Nybsys products end to end, from push-to-talk servers to network management systems. More recently I have been building generative-AI agents for network operations.',
    'My work sits where three areas meet. One is telecom protocols and OSS (TR-069, SNMP, FM/PM/CM). Another is applied AI (RAG, multimodal models, MCP tool servers, answer verification). The third is the Kubernetes platform work that ships both to operators such as GP.',
  ],
  /** Headline numbers for the hero. */
  facts: [
    { value: '4+', label: 'years shipping telecom & AI products' },
    { value: '5', label: 'products shipped, from PTT to RAN AI' },
    { value: '3', label: 'operator & partner deployments / demos' },
  ],
  /** Operators and partners the work was deployed or demoed with. */
  partners: [
    { logo: 'grameenphone', name: 'Grameenphone', note: 'NMS deployment', project: 'nexus-insight-nms' },
    { logo: 'intel', name: 'Intel', note: 'MWC 2025 demo', project: 'sentra-ai-ptt' },
    { logo: 'lanner', name: 'Lanner', note: 'MWC 2025 demo', project: 'sentra-ai-ptt' },
  ] as const,
  contact: {
    email: 'neloysarwar@gmail.com',
    github: '', // TODO: e.g. "https://github.com/your-handle"
    linkedin: 'https://www.linkedin.com/in/mahmud-sarwar-952aa8173',
    resumeUrl: '', // TODO: drop a PDF in /public and set e.g. "/resume.pdf"
  },
};
