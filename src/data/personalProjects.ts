export type PersonalProjectTone = 'ai' | 'telecom' | 'platform';

export interface PersonalProject {
  name: string;
  subtitle?: string;
  category: string;
  tone: PersonalProjectTone;
  url: string;
  linkLabel: string;
  linkKind: 'github' | 'website';
  featured?: boolean;
  metrics?: string[];
  summary?: string;
  highlights?: string[];
  stack: string[];
}

export const personalProjects: PersonalProject[] = [
  {
    name: 'BackendRLVR-Gym',
    subtitle: 'Verifiable RL Environment for Backend Operations',
    category: 'RLVR / Agents',
    tone: 'ai',
    url: 'https://github.com/Neloy262/BackendRLVR-Gym',
    linkLabel: 'Neloy262/BackendRLVR-Gym',
    linkKind: 'github',
    featured: true,
    metrics: ['90ms median reset', '16 fault tasks', '3-service stack'],
    highlights: [
      'Containerized Gymnasium RLVR environment (BackendOps-v0) and OpenAI/MCP tool harness over PostgreSQL 16, RabbitMQ, and Redis with 16 declarative train/test fault tasks and sub-100ms full-stack resets via template DBs and Git worktrees.',
      'Enforced strict anti-reward-hacking verification via an isolated out-of-band verifier container, least-privilege DB roles, live pg_constraint diff guardrails, randomized hidden graders, and GRPO/PPO/SFT trajectory export.',
    ],
    stack: ['Python', 'Gymnasium', 'RLVR', 'MCP', 'PostgreSQL 16', 'RabbitMQ', 'Redis', 'Docker'],
  },
  {
    name: 'KubeSRE-Gym',
    subtitle: 'Dual-Backend RL Benchmark for Kubernetes SRE',
    category: 'RL / Systems',
    tone: 'platform',
    url: 'https://github.com/Neloy262/KubeSRE-Gym',
    linkLabel: 'Neloy262/KubeSRE-Gym',
    linkKind: 'github',
    featured: true,
    metrics: ['11k+ steps/s sim', '87.5% PPO resolution', '100% sim-to-real'],
    highlights: [
      'Dual-backend Gymnasium benchmark (IncidentRemediation-v0) pairing a trace-calibrated discrete-event simulator (over 11,000 steps/sec) with a live kind cluster (Prometheus, Locust, RBAC-isolated verifier) across 8 train/test scenarios, 40-D observations, 11 actions, and an LLM SRE tool-calling adapter.',
      'Trained 5-seed PPO policies achieving 87.5% overall resolution vs. 22.5% for Heuristic HPA (4x lower false-positive churn on noisy traffic) and 100% zero-shot sim-to-real transfer on live kind cluster validation.',
    ],
    stack: ['Python', 'Gymnasium', 'PPO', 'Kubernetes (kind)', 'Prometheus', 'Locust', 'LLM Tools'],
  },
  {
    name: 'Skydive Local',
    subtitle: 'Local Voice Computer-Use Agent for macOS',
    category: 'On-Device Agents',
    tone: 'ai',
    url: 'https://github.com/Neloy262/skydive_local',
    linkLabel: 'Neloy262/skydive_local',
    linkKind: 'github',
    featured: true,
    metrics: ['~3.8 GB RAM', '38/38 VM benchmark', '17 safety-tiered tools'],
    highlights: [
      '100% local Apple Silicon voice computer-use agent (~3.8 GB unified memory) combining mlx-whisper STT, Qwen3-4B-Instruct-4bit (94.9% KV prefix cache reuse), and a native Swift bridge (AVFoundation, AXUIElement, Apple Vision OCR, CGEvent, floating HUD) across 17 safety-tiered tools with prompt-injection guards and audit logging.',
      'Created a 38-scenario live macOS VM computer-use benchmark verified against live Accessibility trees, window geometry, and HTTP fixtures, achieving a 38/38 (100%) pass rate across Phase 1 and Phase 2 hardening suites.',
    ],
    stack: ['Python', 'Swift', 'MLX', 'mlx-whisper', 'Qwen3-4B', 'Vision OCR', 'AXUIElement'],
  },
  {
    name: 'Hands-Free Mobile Interaction System',
    category: 'Research Project',
    tone: 'telecom',
    url: 'https://nose-mobile-interaction.github.io/',
    linkLabel: 'Project website',
    linkKind: 'website',
    featured: false,
    summary:
      'Developed an Android interaction system supporting tapping, scrolling, swiping, and drag-and-drop through nose and teeth movements; resulted in a peer-reviewed IEEE Access (2021) publication.',
    stack: ['Android', 'Java', 'Computer Vision', 'HCI', 'IEEE Access'],
  },
  {
    name: 'DeepSeek Coder for Rust',
    category: 'LLM Fine-Tuning',
    tone: 'ai',
    url: 'https://github.com/Neloy262/hyperparam',
    linkLabel: 'Neloy262/hyperparam',
    linkKind: 'github',
    featured: false,
    summary:
      'Created a custom Rust code-generation dataset and fine-tuned the DeepSeek Coder 1.3B model.',
    stack: ['Python', 'PyTorch', 'DeepSeek Coder 1.3B', 'Rust'],
  },
  {
    name: 'Ultralytics YOLOv8',
    category: 'Open Source',
    tone: 'platform',
    url: 'https://github.com/ultralytics/ultralytics/issues/3332',
    linkLabel: 'ultralytics#3332',
    linkKind: 'github',
    featured: false,
    summary: 'Submitted a merged fix for a reported Ultralytics YOLOv8 issue.',
    stack: ['Python', 'YOLOv8', 'Open Source'],
  },
];
