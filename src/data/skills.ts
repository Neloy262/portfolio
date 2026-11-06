import type { PillarId } from './profile';

export interface Skill {
  name: string;
  /** Concrete work that backs this skill, with the project it comes from. */
  evidence: { text: string; project: string }[];
}

export interface SkillGroup {
  id: string;
  title: string;
  pillar?: PillarId;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai',
    title: 'AI & LLM Systems',
    pillar: 'ai',
    skills: [
      {
        name: 'MCP tool servers',
        evidence: [{ text: 'Tool servers giving an agent access to RAN performance and alarm data', project: 'genai-ran-ops-agent' }],
      },
      {
        name: 'LLM agents',
        evidence: [
          { text: 'RAN operations agent with root-cause analysis, scheduled work and extensible skills', project: 'genai-ran-ops-agent' },
          { text: 'Voice AI agent inside PTT channels, with conversational memory', project: 'sentra-ai-ptt' },
        ],
      },
      {
        name: 'Root-cause analysis',
        evidence: [{ text: 'Agent that explains the likely cause of network problems from performance and alarm data', project: 'genai-ran-ops-agent' }],
      },
      {
        name: 'Answer verification',
        evidence: [{ text: 'A second model that checks agent answers before users see them', project: 'genai-ran-ops-agent' }],
      },
      {
        name: 'RAG',
        evidence: [
          { text: 'Knowledge base that grounds the RAN agent’s answers', project: 'genai-ran-ops-agent' },
          { text: 'Retrieval over user-uploaded documents, running on a local GPU', project: 'sentra-ai-ptt' },
        ],
      },
      {
        name: 'Multimodal models',
        evidence: [{ text: 'Questions that combine a photo and text', project: 'sentra-ai-ptt' }],
      },
      {
        name: 'On-prem GPU inference',
        evidence: [
          { text: 'Full voice + LLM pipeline on a local GPU with no internet dependency', project: 'sentra-ai-ptt' },
          { text: 'MWC 2025 demos on edge GPU hardware', project: 'sentra-ai-ptt' },
        ],
      },
      {
        name: 'Speech AI (STT / TTS)',
        evidence: [{ text: 'Offline speech pipeline with improved voice quality', project: 'sentra-ai-ptt' }],
      },
    ],
  },
  {
    id: 'telecom',
    title: 'Telecom & OSS',
    pillar: 'telecom',
    skills: [
      {
        name: 'TR-069 / CWMP',
        evidence: [
          { text: 'Wrote the TR-069 protocol layer for Hermes NMS', project: 'hermes-nms' },
          { text: 'TR-069 auto-configuration server and firmware upgrades', project: 'nexus-insight-nms' },
        ],
      },
      {
        name: 'SNMPv3',
        evidence: [{ text: 'SNMPv3 fault traps for northbound systems, validated on real radios', project: 'nexus-insight-nms' }],
      },
      {
        name: 'FM / PM / CM',
        evidence: [{ text: 'Fault, performance and configuration management with scheduled exports and reports', project: 'nexus-insight-nms' }],
      },
      {
        name: 'Zero-touch provisioning',
        evidence: [{ text: 'End-to-end ZTP with model-safe configuration', project: 'hermes-nms' }],
      },
      {
        name: 'Fleet configuration',
        evidence: [
          { text: 'Bulk configuration for groups of sites', project: 'nexus-insight-nms' },
          { text: 'Parallel pushes, bulk rollback and task reports', project: 'hermes-nms' },
        ],
      },
      {
        name: 'RAN KPIs & alarms',
        evidence: [
          { text: 'Performance and alarm data made queryable by an LLM agent', project: 'genai-ran-ops-agent' },
          { text: 'Alarm synchronization and device health alarms', project: 'nexus-insight-nms' },
        ],
      },
      {
        name: 'Push-to-talk',
        evidence: [{ text: 'User, group, channel and access management for a PTT server', project: 'sentra-ai-ptt' }],
      },
    ],
  },
  {
    id: 'platform',
    title: 'Kubernetes & Platform',
    pillar: 'platform',
    skills: [
      {
        name: 'Kubernetes',
        evidence: [
          { text: 'Production deployments and cluster-build documentation for an NMS', project: 'nexus-insight-nms' },
          { text: 'Kubernetes setup for Sentra V2', project: 'sentra-ai-ptt' },
          { text: 'First containerization and Kubernetes move for Sentra', project: 'sentra-platform-foundations' },
        ],
      },
      {
        name: 'Kubernetes networking',
        evidence: [{ text: 'Multi-network pods and cluster DNS for operator environments', project: 'nexus-insight-nms' }],
      },
      {
        name: 'Ingress & TLS',
        evidence: [
          { text: 'TLS-terminated web portal behind a reverse proxy', project: 'nexus-insight-nms' },
          { text: 'Reliable delivery of long-running agent tasks', project: 'genai-ran-ops-agent' },
        ],
      },
      {
        name: 'Observability',
        evidence: [{ text: 'Device monitoring with Prometheus; Grafana/Loki log dashboards (in progress)', project: 'nexus-insight-nms' }],
      },
      {
        name: 'Docker',
        evidence: [
          { text: 'Containerized services and tooling', project: 'nexus-insight-nms' },
          { text: 'Containerized PTT server with multiple instances', project: 'sentra-platform-foundations' },
        ],
      },
      {
        name: 'Operator networks',
        evidence: [{ text: 'Deployments and troubleshooting inside operator networks', project: 'nexus-insight-nms' }],
      },
      {
        name: 'Load testing & simulation',
        evidence: [{ text: 'Base-station traffic simulator; server load testing (in progress)', project: 'nexus-insight-nms' }],
      },
    ],
  },
  {
    id: 'data',
    title: 'Backend & Data',
    skills: [
      {
        name: 'Python (asyncio)',
        evidence: [
          { text: 'Async network-management services', project: 'nexus-insight-nms' },
          { text: 'TR-069 protocol implementation', project: 'hermes-nms' },
        ],
      },
      {
        name: 'InfluxDB',
        evidence: [
          { text: 'Time-series store for RAN performance data', project: 'genai-ran-ops-agent' },
          { text: 'Performance data storage', project: 'nexus-insight-nms' },
        ],
      },
      {
        name: 'ClickHouse',
        evidence: [{ text: 'Analytical store for alarm data', project: 'genai-ran-ops-agent' }],
      },
      {
        name: 'PostgreSQL',
        evidence: [
          { text: 'Configuration and task data', project: 'hermes-nms' },
          { text: 'Migration to purpose-built stores', project: 'genai-ran-ops-agent' },
        ],
      },
      {
        name: 'MongoDB',
        evidence: [{ text: 'Scaled device and fault data storage', project: 'nexus-insight-nms' }],
      },
      {
        name: 'RabbitMQ & Redis',
        evidence: [{ text: 'Resilient messaging and task handling', project: 'nexus-insight-nms' }],
      },
      {
        name: 'File pipelines',
        evidence: [{ text: 'Scaled file transfer and northbound data delivery', project: 'nexus-insight-nms' }],
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      {
        name: 'React',
        evidence: [{ text: 'Production agent UI with sign-in and transparent answers', project: 'genai-ran-ops-agent' }],
      },
      {
        name: 'Operations UIs',
        evidence: [
          { text: 'Task status, KPI dashboard and device views', project: 'hermes-nms' },
          { text: 'Network map and management portal', project: 'nexus-insight-nms' },
        ],
      },
    ],
  },
];
