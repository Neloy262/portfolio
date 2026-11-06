import type { PillarId } from './profile';

export interface HighlightGroup {
  title: string;
  items: string[];
}

export interface ArchitectureLane {
  title: string;
  nodes: string[];
}

export interface Architecture {
  lanes: ArchitectureLane[];
  /** Optional envelope the whole flow runs inside, e.g. "Kubernetes". */
  platform?: { label: string; detail?: string };
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  period: string;
  org: string;
  pillars: PillarId[];
  /** Short scope line for cards. */
  scope: string;
  /** Featured projects get a double-width bento card. */
  featured?: boolean;
  summary: string;
  highlights: HighlightGroup[];
  stack: string[];
  architecture: Architecture;
}

/**
 * Case studies, curated from work I delivered (as of Nov 2026).
 * Internal identifiers and links are intentionally omitted.
 */
export const projects: Project[] = [
  {
    slug: 'genai-ran-ops-agent',
    name: 'Gen-AI RAN Operations Agent',
    tagline: 'An LLM agent that answers engineers’ questions about live radio-network performance and alarms, finds root causes, and runs scheduled work.',
    period: 'Apr 2026 – Jul 2026',
    org: 'Nybsys',
    pillars: ['ai', 'telecom', 'platform'],
    scope: 'Root-cause analysis · RAG · MCP tools · UI',
    featured: true,
    summary:
      'An assistant for network engineers. They ask about RAN performance and alarms in plain language, and the agent investigates. It calls tools over the network’s time-series and analytics data, draws on a RAG knowledge base, and works out the likely root cause. It also runs work on a schedule, not only on request. A second model checks each answer before it reaches the user. I built the agent’s tool servers, rebuilt the data layer beneath them, and turned the web client into a production React app.',
    highlights: [
      {
        title: 'What the agent does',
        items: [
          'Root-cause analysis: investigates network problems across performance and alarm data, and explains the likely cause, not just the symptom.',
          'Scheduled work: runs tasks on a schedule as well as answering questions on demand.',
          'Knowledge base: grounds its answers in a RAG knowledge base as well as live network data.',
          'Verified answers: a second model checks each answer before users see it.',
        ],
      },
      {
        title: 'Agent & MCP tooling',
        items: [
          'Built the MCP tool servers that give the agent access to RAN performance and alarm data.',
          'Made tool calling dependable: input validation, clearer tool descriptions, and errors the model can recover from.',
          'Added answer verification by a second model, and an extensible skills system so operators can shape the agent’s behaviour.',
          'Set up an evaluation environment to test agent changes before rollout.',
        ],
      },
      {
        title: 'Data layer',
        items: [
          'Moved performance data to a time-series database and alarms to a column store, both suited to fast analytical queries.',
          'Migrated the historical data into the new stores, and corrected KPI calculations along the way.',
        ],
      },
      {
        title: 'Product UI',
        items: [
          'Rebuilt the web client in React with a new design, sign-in, and session management.',
          'Made answers transparent: users can see the model’s reasoning, the evidence behind each answer, and usage.',
          'Kept long-running agent tasks reliable end to end.',
        ],
      },
    ],
    stack: ['Python', 'MCP', 'LLM agents', 'RAG', 'InfluxDB', 'ClickHouse', 'PostgreSQL', 'React', 'Nginx'],
    architecture: {
      lanes: [
        { title: 'Triggers', nodes: ['Web app (chat)', 'Scheduled tasks', 'Reasoning & evidence view'] },
        { title: 'Reasoning', nodes: ['LLM agent', 'Root-cause analysis', 'Extensible skills', 'Answer verification'] },
        { title: 'MCP tools', nodes: ['RAN performance tools', 'Alarm tools', 'Knowledge retrieval (RAG)'] },
        { title: 'Data', nodes: ['Time-series store', 'Analytics store', 'Knowledge base'] },
      ],
    },
  },
  {
    slug: 'hermes-nms',
    name: 'Hermes NMS',
    tagline: 'A network management system for small-cell fleets, built on my own TR-069 implementation.',
    period: 'Aug 2026 – present',
    org: 'Nybsys',
    pillars: ['telecom', 'platform'],
    scope: 'NMS · TR-069 · ZTP · current work',
    featured: true,
    summary:
      'Hermes is a network management system for small-cell fleets. I wrote its TR-069 (CWMP) protocol layer, the foundation every device connects through. On top of it I worked on zero-touch provisioning, fleet-wide configuration with rollback, task tracking, and KPI views. I also worked on the validation that keeps bad configuration away from live radios.',
    highlights: [
      {
        title: 'TR-069 protocol',
        items: [
          'Wrote the TR-069 (CWMP) protocol implementation that devices connect to. Provisioning and configuration management are built on it.',
          'Hardened parameter handling and task processing so configuration changes apply reliably.',
        ],
      },
      {
        title: 'Zero-touch provisioning',
        items: [
          'Brought zero-touch provisioning to a working end-to-end state, so new devices configure themselves when they come online.',
          'Fixed reliability issues in the provisioning flow, and added safeguards so devices only receive configuration meant for their model.',
          'Working on network-plan validation that catches incomplete or inconsistent plans before they are applied.',
        ],
      },
      {
        title: 'Fleet configuration & operations UI',
        items: [
          'Built configuration pushes to many devices in parallel, with bulk rollback and progress tracking that stays visible in the UI.',
          'Built a task-status page with downloadable reports.',
          'Made the KPI dashboard configurable, and added live operational status to the device views.',
        ],
      },
    ],
    stack: ['Python', 'TR-069 / CWMP', 'PostgreSQL', 'ZTP'],
    architecture: {
      lanes: [
        { title: 'Inputs', nodes: ['Configuration library', 'Network plan import', 'Validation'] },
        { title: 'Operations', nodes: ['Single & bulk push', 'Rollback', 'Zero-touch provisioning'] },
        { title: 'TR-069 / CWMP', nodes: ['Device sessions', 'Parameter management', 'Task queue'] },
        { title: 'Network', nodes: ['Small-cell fleet'] },
      ],
    },
  },
  {
    slug: 'nexus-insight-nms',
    name: 'Nexus Insight NMS',
    tagline: 'A cloud-native network management system for small-cell fleets: device, fault, performance, and configuration management with northbound integration.',
    period: 'Oct 2024 – Mar 2026',
    org: 'Nybsys',
    pillars: ['telecom', 'platform'],
    scope: 'Flagship NMS · operator deployments',
    featured: true,
    summary:
      'Nexus Insight NMS is Nybsys’ network management system for LTE/5G small cells. I worked across most of it: the TR-069 auto-configuration server, fault, performance and configuration management, northbound integration, and the Kubernetes platform it runs on in operator networks, including the GP deployment.',
    highlights: [
      {
        title: 'Telecom protocols & OSS',
        items: [
          'Built a TR-069 auto-configuration server in Python, with device connectivity tooling and firmware upgrades.',
          'Added SNMPv3 support and fault traps for northbound systems, validated against real radios.',
          'Worked across fault, performance, configuration, and inventory management: scheduled data exports, historical reports, alarm synchronization, and device health alarms.',
          'Added bulk configuration for groups of sites, plus device grouping, configuration backup, and remote operations.',
          'Built northbound delivery of performance data to operators’ systems.',
        ],
      },
      {
        title: 'Kubernetes & operations',
        items: [
          'Wrote the Kubernetes deployments, staged and tested them, and documented how to build the cluster.',
          'Set up TLS ingress, cluster DNS, and multi-network pods for operator environments.',
          'Resolved networking and capacity issues in operator networks.',
          'Built device monitoring with Prometheus. Log dashboards with Grafana and Loki are in progress.',
          'Improved service resilience with async processing, message-queue recovery, and retry handling.',
        ],
      },
      {
        title: 'Scale & quality',
        items: [
          'Scaled file transfer and device data storage, and started load testing the auto-configuration server.',
          'Built a base-station traffic simulator to exercise the NMS without real hardware.',
          'Wrote the NMS training material for the team.',
        ],
      },
    ],
    stack: [
      'Python (asyncio)',
      'TR-069 / CWMP',
      'SNMPv3',
      'MongoDB',
      'InfluxDB',
      'RabbitMQ',
      'Redis',
      'Kubernetes',
      'Nginx',
      'Prometheus',
      'Grafana',
      'Docker',
    ],
    architecture: {
      lanes: [
        { title: 'Network', nodes: ['LTE/5G small cells'] },
        { title: 'Management', nodes: ['Auto-configuration server', 'Fault · performance · configuration', 'File ingest & inventory'] },
        { title: 'Data', nodes: ['Device & fault data', 'Performance time series', 'Message queues'] },
        { title: 'Northbound', nodes: ['SNMP traps', 'Scheduled exports', 'Web portal & map'] },
      ],
      platform: { label: 'Kubernetes', detail: 'TLS ingress · multi-network pods · monitoring' },
    },
  },
  {
    slug: 'sentra-ai-ptt',
    name: 'Sentra V2: AI-Enabled Push-to-Talk',
    tagline: 'A PTT platform whose channels include an on-premise AI agent that hears, sees, and answers, with no internet connection.',
    period: 'Jun 2023 – Mar 2025',
    org: 'Nybsys',
    pillars: ['ai', 'platform', 'telecom'],
    scope: 'MWC 2025 demos with Intel & Lanner',
    summary:
      'Sentra is a mission-critical push-to-talk platform. In V2 I helped build the core server: users, groups, channels, and access control. Later I did much of the work that put an AI agent inside PTT channels. The agent runs speech-to-text, an LLM, and text-to-speech on local GPUs with no internet dependency. It answers from uploaded documents and photos, and can look up network faults. It was demonstrated with Intel and Lanner at MWC 2025.',
    highlights: [
      {
        title: 'On-prem AI agent',
        items: [
          'Ran the full voice pipeline on a local GPU with no internet dependency: speech-to-text, the LLM, and text-to-speech.',
          'Built retrieval-augmented generation over documents users upload, and improved retrieval quality.',
          'Added multimodal questions: users can attach a photo to a query, and the system uses a larger model when a GPU is available.',
          'Gave the agent conversational memory, and let users interrupt a response.',
          'Connected the agent to the network management system so field users can ask about network faults by voice.',
          'Evaluated model performance and improved the quality of synthesized speech.',
        ],
      },
      {
        title: 'Demos & hardware',
        items: ['Delivered the Intel and Lanner MWC 2025 demos on edge GPU hardware.'],
      },
      {
        title: 'Core PTT server & platform',
        items: [
          'Built user, group, and channel management with access control.',
          'Built licensing APIs and kept the web dashboard and the mobile app in sync.',
          'Set up Kubernetes for Sentra and made installation reliable.',
          'Improved real-time behaviour across the client apps.',
        ],
      },
    ],
    stack: ['Python', 'Open-weight LLMs', 'RAG', 'Multimodal', 'Speech-to-text', 'Text-to-speech', 'OpenVINO', 'GPU inference', 'Kubernetes', 'Docker'],
    architecture: {
      lanes: [
        { title: 'Client', nodes: ['PTT voice', 'Photo capture / upload'] },
        { title: 'AI gateway', nodes: ['Speech-to-text', 'LLM / multimodal', 'Text-to-speech'] },
        { title: 'Knowledge', nodes: ['Document retrieval', 'Conversation memory', 'Network fault lookup'] },
      ],
      platform: { label: 'Local GPU · offline', detail: 'No internet dependency' },
    },
  },
  {
    slug: 'sentra-platform-foundations',
    name: 'Sentra PTT: Platform Foundations',
    tagline: 'Containerizing the original Sentra server and putting it on Kubernetes.',
    period: 'Aug 2022 – Jun 2023',
    org: 'Nybsys',
    pillars: ['platform'],
    scope: 'Docker → Kubernetes',
    summary:
      'My first platform work at Nybsys. I moved the Sentra PTT server into containers, ran it on Kubernetes with support for multiple instances, and documented the setup the team later built on.',
    highlights: [
      {
        title: 'What I did',
        items: [
          'Containerized the Sentra server and moved it onto Kubernetes.',
          'Added support for running multiple server instances.',
          'Wrote the team’s deployment and monitoring documentation.',
        ],
      },
    ],
    stack: ['Docker', 'Kubernetes', 'Nginx', 'Prometheus'],
    architecture: {
      lanes: [
        { title: 'App', nodes: ['Sentra PTT server'] },
        { title: 'Packaging', nodes: ['Container images'] },
        { title: 'Orchestration', nodes: ['Kubernetes', 'Multiple instances'] },
        { title: 'Edge & ops', nodes: ['Reverse proxy', 'Monitoring'] },
      ],
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
