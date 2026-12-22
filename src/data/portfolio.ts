export type AccentColor = 'signal' | 'cyan' | 'amber' | 'danger';

export interface Profile {
  name: string;
  brand: string;
  handle: string;
  role: string;
  availability: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  currentPortfolio: string;
  bookingUrl: string;
  headline: string;
  subheadline: string;
}

export interface ProofMetric {
  value: string;
  label: string;
  detail: string;
  accent: AccentColor;
}

export interface ServicePillar {
  id: string;
  clusterId: 'agents' | 'rag' | 'mcp' | 'safety';
  number: string;
  title: string;
  shortTag: string;
  description: string;
  deliverables: string[];
  accent: AccentColor;
}

export interface TraceStep {
  stage: 'PROMPT' | 'PLAN' | 'TOOL / MCP' | 'GUARDRAIL' | 'HITL GATE' | 'OUTPUT';
  title: string;
  detail: string;
  latencyMs: number;
  tokens?: number;
  status: 'ok' | 'warn' | 'blocked';
}

export interface FlagshipProject {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  categories: string[];
  accent: AccentColor;
  nodePosition: [number, number, number];
  summary: string;
  problem: string;
  solution: string;
  architectureFlow: string[];
  metrics: { label: string; value: string }[];
  tech: string[];
  github: string;
  liveUrl?: string;
  status: 'Public' | 'Production Blueprint';
  traceReplay: TraceStep[];
}

export interface TierWork {
  id: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  impact?: string;
  github?: string;
  liveUrl?: string;
  visibility: 'public' | 'enterprise' | 'private';
  statusNote?: string;
}

export type ArchiveCategory = 'GenAI & ML' | 'Data & CV' | 'Full-Stack & APIs' | 'Mobile & Web';

export interface ArchiveRepo {
  name: string;
  category: ArchiveCategory;
  note: string;
  repoUrl: string;
  liveUrl?: string;
  tags: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
}

export interface SkillGroup {
  group: string;
  accent: AccentColor;
  items: string[];
}

export interface EngagementTier {
  id: string;
  code: string;
  name: string;
  bestFor: string;
  timeline: string;
  positioning: string;
  rateNote: string;
  deliverables: string[];
  accent: AccentColor;
  featured?: boolean;
}

export interface SafetyScenario {
  id: string;
  label: string;
  toolCall: string;
  payload: string;
  risk: 'LOW' | 'MEDIUM' | 'CRITICAL';
  decision: 'ALLOW' | 'CONFIRM' | 'BLOCK';
  gateRule: string;
  explanation: string;
  auditId: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const PROFILE: Profile = {
  name: 'Bhubesh S R',
  brand: 'Bhubesh.ai',
  handle: '@bhubesh757',
  role: 'Agentic AI Systems, RAG, MCP & Production DevOps/SRE Engineer',
  availability: 'OPEN FOR FREELANCE · Q1',
  location: 'India · Global Remote',
  email: 'bhubesh2k19@gmail.com',
  github: 'https://github.com/bhubesh757',
  linkedin: 'https://www.linkedin.com/in/bhubesh-sr-3a0371196/',
  currentPortfolio: 'https://bhubesh757.github.io/bhubesh_portfolio/',
  bookingUrl: 'mailto:bhubesh2k19@gmail.com?subject=Discovery%20Call%20%E2%80%94%20AI%20Agent%20Build',
  headline: 'I Build Autonomous AI Agents You Can Actually Ship to Production.',
  subheadline:
    'Multi-agent LangGraph systems, grounded RAG pipelines, MCP tool servers, browser copilots, and human-in-the-loop safety gates—engineered with SRE reliability.',
};

export const PROOF_METRICS: ProofMetric[] = [
  { value: '133 hrs/yr', label: 'Effort Saved', detail: 'Tosca LLM Assistant', accent: 'signal' },
  { value: '41 hrs', label: 'Effort Saved', detail: 'Mainframe Job Automation', accent: 'cyan' },
  { value: '~15 hrs/mo', label: 'Effort Saved', detail: 'Incident Audit LLM', accent: 'signal' },
  { value: '509 / 510', label: 'Core Tests Pass', detail: 'AntiDive Safety Suite', accent: 'amber' },
  { value: '115 tools', label: 'In 14 Categories', detail: 'AgentLoom Orchestrator', accent: 'cyan' },
  { value: '12 skills', label: 'RAG Modules', detail: 'rag-vault Toolkit', accent: 'signal' },
];

export const SERVICES: ServicePillar[] = [
  {
    id: 'multi-agent',
    clusterId: 'agents',
    number: '01',
    title: 'Multi-Agent Workflow Automation',
    shortTag: 'LANGGRAPH · SUPERVISOR',
    description:
      'Role-specialized agent graphs with typed JSON handoffs, async PostgreSQL checkpointing, retries, and clean Slack/email/API execution.',
    deliverables: ['Supervisor + worker graph', 'Structured output schemas', 'Persistent checkpointing'],
    accent: 'signal',
  },
  {
    id: 'production-rag',
    clusterId: 'rag',
    number: '02',
    title: 'Production RAG & Cited Assistants',
    shortTag: 'HYBRID SEARCH · EVALS',
    description:
      'Ingestion pipelines for PDF, DOCX, and SSRF-hardened web crawls with hybrid retrieval, reranking, grounded citation badges, and embeddable widgets.',
    deliverables: ['Ingestion & chunking pipeline', 'Grounded citation UI', 'Ragas / DeepEval suite'],
    accent: 'cyan',
  },
  {
    id: 'mcp-servers',
    clusterId: 'mcp',
    number: '03',
    title: 'MCP Servers & Tool Ecosystems',
    shortTag: 'MODEL CONTEXT PROTOCOL',
    description:
      'Connecting LLMs safely to internal APIs, databases, SaaS tools, and desktop/CLI environments with read-only, dry-run, and scoped permissions.',
    deliverables: ['Typed MCP server', 'Allowlists & dry-run mode', 'Contract smoke tests'],
    accent: 'cyan',
  },
  {
    id: 'ai-safety',
    clusterId: 'safety',
    number: '04',
    title: 'AI Safety, Guardrails & HITL',
    shortTag: 'SAFETYGATE · AUDIT LOG',
    description:
      'Prompt-injection defense, PII redaction, fabrication guards, policy gates, snapshot-locked human approvals, kill switches, and append-only audit logs.',
    deliverables: ['Policy gate middleware', 'Injection eval suite', 'Redacted JSONL traces'],
    accent: 'amber',
  },
  {
    id: 'browser-copilots',
    clusterId: 'agents',
    number: '05',
    title: 'AI Chrome Extensions & Copilots',
    shortTag: 'MANIFEST V3 · SIDEPANEL',
    description:
      'Side-panel browser copilots featuring smart form autofill, persistent answer memory, document tailoring, and mandatory review-before-submit workflows.',
    deliverables: ['MV3 extension bundle', 'FastAPI sync backend', 'Review-first UX'],
    accent: 'signal',
  },
  {
    id: 'agentops-sre',
    clusterId: 'safety',
    number: '06',
    title: 'AgentOps, Cloud & SRE Deployment',
    shortTag: 'DOCKER · K8S · OTEL',
    description:
      'Hardened Docker sandboxes, FastAPI + React/Next.js apps, AWS/Azure/GCP, Kubernetes, Terraform, CI/CD, and Prometheus/Grafana cost & latency tracking.',
    deliverables: ['Docker & Terraform IaC', 'CI/CD eval gates', 'Token & latency dashboards'],
    accent: 'amber',
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'ragforgeai',
    code: 'SYS-01',
    title: 'RAGForgeAI',
    subtitle: 'Visual AI & RAG Engineering Workspace (v0.5)',
    categories: ['RAG', 'Visual Builder', 'Execution Traces', 'Python'],
    accent: 'cyan',
    nodePosition: [-3.2, 1.35, 0.9],
    summary:
      'End-to-end visual RAG workspace with document ingestion, drag-and-drop graph runtime, node-level execution traces, public chat links, and embeddable widget.js.',
    problem:
      'Teams struggle to debug why RAG answers hallucinate across ingestion, chunking, retrieval, and prompting—and lack safe, rate-limited ways to embed bots publicly.',
    solution:
      'Built a visual workflow engine backed by a real graph runtime, SSRF-hardened website crawler (robots.txt + sitemap sync), Postgres daily usage caps, and append-only audit logs.',
    architectureFlow: [
      'PDF / Web Crawler (SSRF-hardened)',
      'Chunk & Vector Index',
      'Graph Runtime + Retrieval',
      'Citation Grounding',
      'Public /c/<id> & widget.js',
    ],
    metrics: [
      { label: 'Version', value: 'v0.5 Public Chat' },
      { label: 'Embed Mode', value: 'widget.js' },
      { label: 'Safety', value: 'SSRF + Audit Log' },
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'RAG', 'Sitemap Sync', 'Rate Limiting'],
    github: 'https://github.com/bhubesh757/RAGForgeAI',
    status: 'Public',
    traceReplay: [
      {
        stage: 'PROMPT',
        title: 'Embedded widget query received',
        detail: 'POST /c/docs-bot — "What is our rollback SLA for failed deployments?" (origin allowlist verified)',
        latencyMs: 18,
        tokens: 24,
        status: 'ok',
      },
      {
        stage: 'PLAN',
        title: 'Graph runtime selects Hybrid Retrieval node',
        detail: 'Daily cap check passed (Postgres). Route: query_rewrite -> hybrid_retrieve -> rerank -> cite.',
        latencyMs: 62,
        tokens: 48,
        status: 'ok',
      },
      {
        stage: 'TOOL / MCP',
        title: 'Retrieved 6 chunks from runbook index',
        detail: 'Top score 0.89 from SRE_Deploy_Runbook.md#L112-L148 (sitemap synced 2h ago).',
        latencyMs: 214,
        tokens: 410,
        status: 'ok',
      },
      {
        stage: 'GUARDRAIL',
        title: 'Citation & SSRF policy checks passed',
        detail: 'All claims linked to verified chunk IDs; zero PII or untrusted outbound URLs detected.',
        latencyMs: 41,
        status: 'ok',
      },
      {
        stage: 'OUTPUT',
        title: 'Grounded response streamed with sources',
        detail: 'Answer returned with [1][2] inline citations; span written to append-only audit log.',
        latencyMs: 390,
        tokens: 186,
        status: 'ok',
      },
    ],
  },
  {
    id: 'agentloom',
    code: 'SYS-02',
    title: 'AgentLoom',
    subtitle: 'Browser-Native Multi-Agent Visual Orchestrator',
    categories: ['Multi-Agent', 'MCP', 'Guardrails', 'TypeScript'],
    accent: 'signal',
    nodePosition: [3.15, 1.5, 0.7],
    summary:
      'Visual orchestration studio for super-agents and sub-agents with typed JSON handoffs, 115 tools across 14 categories, 10 guardrail layers, and multi-LLM BYOK.',
    problem:
      'Most no-code agent builders hide prompt-injection risks, lack typed handoff contracts, and lock users into a single LLM vendor.',
    solution:
      'Engineered typed node contracts (trigger, agent, superAgent, tool, llm, guardrail, condition, mcp, transform, humanApproval, output) supporting OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Ollama, and offline Mock mode.',
    architectureFlow: [
      'Prompt-to-Agent Builder',
      'SuperAgent Supervisor',
      'Typed JSON Handoffs',
      '10 Guardrail Layers',
      'MCP / 115 Tools + Output',
    ],
    metrics: [
      { label: 'Tools Catalog', value: '115 / 14 cats' },
      { label: 'Guardrails', value: '10 Layers' },
      { label: 'Test Suite', value: 'Vitest + Playwright' },
    ],
    tech: ['TypeScript', 'React', 'MCP', 'Multi-LLM BYOK', 'Guardrails', 'Vitest', 'Playwright'],
    github: 'https://github.com/bhubesh757/AgentLoom',
    status: 'Public',
    traceReplay: [
      {
        stage: 'PROMPT',
        title: 'Incident Copilot triggered',
        detail: 'Alert payload: P1 latency spike on checkout-api (p95 4.2s). SuperAgent initialized.',
        latencyMs: 12,
        tokens: 55,
        status: 'ok',
      },
      {
        stage: 'PLAN',
        title: 'Typed handoff to Log Analyst sub-agent',
        detail: 'Schema validated: { service, timeWindow, severity } passed across superAgent -> agent edge.',
        latencyMs: 185,
        tokens: 112,
        status: 'ok',
      },
      {
        stage: 'TOOL / MCP',
        title: 'MCP read-only metrics & deploy diff',
        detail: 'Invoked 2 of 115 catalog tools: prometheus_query + git_recent_deploys (dry-run scoped).',
        latencyMs: 320,
        tokens: 290,
        status: 'ok',
      },
      {
        stage: 'GUARDRAIL',
        title: '10-layer policy & secret scan',
        detail: 'PII redaction clean, secret-leak scanner passed, cost budget within $0.05/run ceiling.',
        latencyMs: 28,
        status: 'ok',
      },
      {
        stage: 'HITL GATE',
        title: 'humanApproval paused before rollback',
        detail: 'Proposed rollback ticket queued for on-call SRE sign-off with diff evidence attached.',
        latencyMs: 45,
        status: 'warn',
      },
    ],
  },
  {
    id: 'antidive',
    code: 'SYS-03',
    title: 'AntiDive',
    subtitle: 'Local-First macOS Computer-Use Assistant & MCP Server',
    categories: ['Computer Use', 'MCP Server', 'HITL Safety', 'Python/Swift'],
    accent: 'amber',
    nodePosition: [-3.35, -0.65, -0.35],
    summary:
      'Safe macOS desktop automation assistant with strict SafetyGate (allow / confirm / block), native NSAlert deny-default approval, and Esc-Esc kill switch.',
    problem:
      'Giving AI agents control over a real OS screen introduces massive blast radius: silent destructive clicks, prompt injections from web pages, and runaway loops.',
    solution:
      'Separated perception, planning, and execution behind a deterministic SafetyGate, 7-section fenced context assembler, redacted JSONL traces, mouse-override kill switch, and read-only/dry-run MCP server.',
    architectureFlow: [
      '7-Section Fenced Context',
      'Local Agent Planner',
      'SafetyGate (allow/confirm/block)',
      'Native NSAlert + Esc-Esc Kill',
      'Redacted JSONL Trace',
    ],
    metrics: [
      { label: 'Automated Tests', value: '509 / 510 pass' },
      { label: 'GUI Evals', value: '12 / 12 pass' },
      { label: 'Injection Evals', value: '5 / 5 pass' },
    ],
    tech: ['Python', 'Swift', 'macOS NSAlert', 'MCP Server', 'Context Fencing', 'JSONL Tracing'],
    github: 'https://github.com/bhubesh757/antidive',
    status: 'Public',
    traceReplay: [
      {
        stage: 'PROMPT',
        title: 'Desktop action request received',
        detail: '"Archive invoices older than 2024 into ~/Documents/Archive" (mouse override armed).',
        latencyMs: 14,
        tokens: 32,
        status: 'ok',
      },
      {
        stage: 'PLAN',
        title: '7-section fenced context assembled',
        detail: 'Untrusted OCR/window text isolated inside explicit delimiters to block prompt injection.',
        latencyMs: 95,
        tokens: 520,
        status: 'ok',
      },
      {
        stage: 'TOOL / MCP',
        title: 'Dry-run file list via MCP server',
        detail: 'Read-only scan found 14 PDF files; proposed move plan generated with no mutations yet.',
        latencyMs: 148,
        tokens: 180,
        status: 'ok',
      },
      {
        stage: 'GUARDRAIL',
        title: 'SafetyGate escalated to CONFIRM',
        detail: 'File-system write operation requires explicit user approval (deny by default).',
        latencyMs: 8,
        status: 'warn',
      },
      {
        stage: 'HITL GATE',
        title: 'Native NSAlert displayed on macOS',
        detail: 'Esc-Esc kill switch ready. Trace written to redacted JSONL audit log after user decision.',
        latencyMs: 310,
        status: 'ok',
      },
    ],
  },
  {
    id: 'agentforge',
    code: 'SYS-04',
    title: 'AgentForge AI',
    subtitle: 'Multi-Tenant AgentOps SaaS Platform Blueprint',
    categories: ['AgentOps SaaS', 'LangGraph', 'Kafka', 'AWS EKS'],
    accent: 'cyan',
    nodePosition: [3.25, -0.8, -0.45],
    summary:
      'Enterprise-grade Agent Development & Ops blueprint combining a modular monolith, distributed Kafka workers, Docker code sandboxes, and Terraform on AWS ECS/EKS.',
    problem:
      'Moving agents from laptop demos to multi-tenant SaaS requires tenant isolation, async queues, sandboxed code execution, and per-tenant token/cost telemetry.',
    solution:
      'Architected Python/FastAPI + React Flow + LangGraph control plane with Gemini & Azure OpenAI BYOK, PostgreSQL + pgvector, Redis, Kafka event bus, and GitHub Actions IaC pipelines.',
    architectureFlow: [
      'React Flow Control Plane',
      'FastAPI Modular Monolith',
      'Kafka Workers + Redis',
      'Docker Code Sandboxes',
      'pgvector + AWS ECS/EKS',
    ],
    metrics: [
      { label: 'Data Store', value: 'PG + pgvector' },
      { label: 'Execution', value: 'Docker Sandbox' },
      { label: 'Infra', value: 'Terraform + EKS' },
    ],
    tech: ['FastAPI', 'React Flow', 'LangGraph', 'Kafka', 'Redis', 'pgvector', 'Docker', 'Terraform'],
    github: 'https://github.com/bhubesh757/AgentForge-hugger',
    status: 'Production Blueprint',
    traceReplay: [
      {
        stage: 'PROMPT',
        title: 'Tenant-scoped workflow dispatched',
        detail: 'tenant_id=acme-corp queued via FastAPI JWT gateway -> Kafka topic agent.runs.',
        latencyMs: 22,
        tokens: 41,
        status: 'ok',
      },
      {
        stage: 'PLAN',
        title: 'LangGraph worker hydrated BYOK key',
        detail: 'Selected tenant Azure OpenAI deployment with Redis rate-bucket reservation.',
        latencyMs: 88,
        tokens: 135,
        status: 'ok',
      },
      {
        stage: 'TOOL / MCP',
        title: 'Code task run in ephemeral container',
        detail: 'Isolated Docker sandbox (no host mounts, CPU/mem capped) finished script in 412ms.',
        latencyMs: 412,
        tokens: 210,
        status: 'ok',
      },
      {
        stage: 'GUARDRAIL',
        title: 'Tenant namespace & egress verified',
        detail: 'pgvector query strictly filtered by tenant_id; zero cross-tenant records reachable.',
        latencyMs: 19,
        status: 'ok',
      },
      {
        stage: 'OUTPUT',
        title: 'Run telemetry persisted to metrics store',
        detail: 'Recorded latency (590ms), tokens (386), and estimated cost ($0.0021) for billing dashboard.',
        latencyMs: 49,
        status: 'ok',
      },
    ],
  },
  {
    id: 'travelforge',
    code: 'SYS-05',
    title: 'TravelForge AI',
    subtitle: 'LangGraph Supervisor Planner with Snapshot-Locked HITL',
    categories: ['LangGraph Supervisor', 'HITL', 'PostgreSQL', 'Gemini'],
    accent: 'signal',
    nodePosition: [-1.55, -2.1, 1.35],
    summary:
      'Multi-agent travel planning and booking orchestrator where a Supervisor coordinates flight, hotel, attraction, weather, and route specialists with PostgreSQL checkpointing.',
    problem:
      'AI booking flows often approve stale quotes—if a flight price or hotel date shifts between planning and checkout, users get charged unexpectedly.',
    solution:
      'Implemented budget validation and snapshot-locked human approval: any mutation in price, date, or provider automatically invalidates the prior approval hash before execution.',
    architectureFlow: [
      'Supervisor Agent',
      '5 Specialist Sub-Agents',
      'PostgreSQL Checkpointer',
      'Budget + Snapshot Hash Lock',
      'Approved Booking Execution',
    ],
    metrics: [
      { label: 'Specialists', value: '5 Domain Agents' },
      { label: 'Persistence', value: 'PG Checkpointer' },
      { label: 'Approval', value: 'Snapshot-Locked' },
    ],
    tech: ['LangGraph', 'Gemini', 'PostgreSQL', 'FastAPI', 'HITL', 'CI/CD', 'Render'],
    github: 'https://github.com/bhubesh757/Agent-Travo',
    status: 'Public',
    traceReplay: [
      {
        stage: 'PROMPT',
        title: 'Multi-city itinerary requested',
        detail: '"5 days Bengaluru -> Tokyo under $1,400, prefer walkable transit hotels."',
        latencyMs: 16,
        tokens: 28,
        status: 'ok',
      },
      {
        stage: 'PLAN',
        title: 'Supervisor fanned out 5 specialists',
        detail: 'Parallel calls: Flights, Hotels, Attractions, Weather, and Transit Route agents.',
        latencyMs: 245,
        tokens: 340,
        status: 'ok',
      },
      {
        stage: 'TOOL / MCP',
        title: 'PostgreSQL checkpoint persisted',
        detail: 'Thread state saved with itemized budget ($1,342 total) & snapshot hash sha256:8a3f...c91.',
        latencyMs: 64,
        status: 'ok',
      },
      {
        stage: 'GUARDRAIL',
        title: 'Price drift detected during re-check',
        detail: 'Hotel fare moved +$48 -> snapshot hash mismatch automatically invalidated approval!',
        latencyMs: 38,
        status: 'blocked',
      },
      {
        stage: 'HITL GATE',
        title: 'Re-approval requested with updated delta',
        detail: 'User shown exact $48 diff before booking can proceed; zero silent charges possible.',
        latencyMs: 20,
        status: 'warn',
      },
    ],
  },
  {
    id: 'rag-vault',
    code: 'SYS-06',
    title: 'rag-vault',
    subtitle: '12 Reusable RAG Engineering Skills & ragkit Library',
    categories: ['RAG Engineering', 'Claude/Codex Skills', 'ragkit', 'Python'],
    accent: 'amber',
    nodePosition: [1.65, -2.05, 1.25],
    summary:
      'Production library of 12 structured AI-agent skills plus the shared ragkit Python toolkit covering architecture, ingestion, chunking, retrieval, Graph RAG, evals, and security.',
    problem:
      'Engineering teams reinvent ingestion, evaluation, security scanning, and vector-store adapters from scratch on every new RAG project.',
    solution:
      'Packaged repeatable skills compatible with Claude and ChatGPT/Codex (AGENTS.md), featuring offline --mock mode and adapters for FAISS, Chroma, Qdrant, pgvector, Pinecone, Weaviate, Neo4j, Ragas, and DeepEval.',
    architectureFlow: [
      '12 Structured Skills',
      'Shared ragkit Python Core',
      'Offline --mock Eval Mode',
      '6+ Vector DB Adapters',
      'Security & Benchmark CLI',
    ],
    metrics: [
      { label: 'Skills', value: '12 Modules' },
      { label: 'Backends', value: '6+ Vector DBs' },
      { label: 'Offline Mode', value: '--mock Ready' },
    ],
    tech: ['Python', 'ragkit', 'Qdrant', 'pgvector', 'Neo4j', 'Ragas', 'DeepEval', 'AGENTS.md'],
    github: 'https://github.com/bhubesh757/rag-vault',
    status: 'Public',
    traceReplay: [
      {
        stage: 'PROMPT',
        title: 'Skill invoked: rag-evaluation-benchmarking',
        detail: 'CLI: python rag_benchmark.py --dataset golden.jsonl --mode mock --compare v1,v2',
        latencyMs: 11,
        status: 'ok',
      },
      {
        stage: 'PLAN',
        title: 'Loaded ragkit retrieval + metric adapters',
        detail: 'Configured Recall@5, MRR, nDCG, faithfulness, and latency p95 gate thresholds.',
        latencyMs: 36,
        status: 'ok',
      },
      {
        stage: 'TOOL / MCP',
        title: 'Compared fixed vs heading-aware chunking',
        detail: 'Heading-aware chunks lifted Recall@5 from 0.71 -> 0.89 on technical markdown corpus.',
        latencyMs: 410,
        status: 'ok',
      },
      {
        stage: 'GUARDRAIL',
        title: 'CI regression gate verified',
        detail: 'All quality & tenant-isolation assertions passed with zero API key spend (--mock).',
        latencyMs: 22,
        status: 'ok',
      },
      {
        stage: 'OUTPUT',
        title: 'Benchmark scorecard exported',
        detail: 'JSON + Markdown report ready for pull request review and release approval.',
        latencyMs: 19,
        status: 'ok',
      },
    ],
  },
];

export const ENTERPRISE_WORKS: TierWork[] = [
  {
    id: 'tosca-llm',
    title: 'Tosca LLM Assistant',
    category: 'Enterprise Automation',
    tags: ['GenAI', 'Agents', 'Document Retrieval'],
    description:
      'Agent-based workflow to retrieve relevant test/technical documents and auto-generate structured reports, eliminating repetitive information gathering.',
    impact: '133 hrs/yr saved',
    visibility: 'enterprise',
    statusNote: 'Reported enterprise impact',
  },
  {
    id: 'incident-audit-llm',
    title: 'Incident Audit LLM',
    category: 'Enterprise Automation',
    tags: ['Agentic AI', 'RAG', 'Ops Automation'],
    description:
      'LLM-assisted incident audit workflow speeding up operational review, compliance checking, and root-cause analysis.',
    impact: '~15 hrs/mo saved',
    visibility: 'enterprise',
    statusNote: 'Reported enterprise impact',
  },
  {
    id: 'mainframe-automation',
    title: 'Mainframe Job Automation',
    category: 'Enterprise Automation',
    tags: ['Platform Automation', 'Python', 'Scheduling'],
    description:
      'Automated mainframe job execution and health-check workflows for consistency and reduced manual operational toil.',
    impact: '41 hrs saved',
    visibility: 'enterprise',
    statusNote: 'Reported enterprise impact',
  },
  {
    id: 'retail-analytics',
    title: 'Big Data Retail Analytics',
    category: 'Enterprise Automation',
    tags: ['Databricks', 'PySpark', 'Hive', 'Hadoop', 'AWS S3'],
    description:
      'Distributed cloud analytics pipeline transforming raw retail datasets into business intelligence dashboards and trends.',
    visibility: 'enterprise',
  },
  {
    id: 'realtime-orders',
    title: 'Real-Time Order Processing',
    category: 'Enterprise Automation',
    tags: ['Kafka', 'Python', 'Event-Driven'],
    description:
      'Streaming asynchronous order-processing prototype demonstrating reliable event-driven microservice patterns.',
    visibility: 'enterprise',
  },
];

export const APPLIED_WORKS: TierWork[] = [
  {
    id: 'applyflow',
    title: 'ApplyFlow',
    category: 'Extensions & Full-Stack',
    tags: ['FastAPI', 'React', 'Chrome MV3', 'SQLite WAL'],
    description:
      'Clean-room auto-apply workspace and MV3 extension with AI form filling, persistent answer memory, cross-site stand-in suggestions, HITL review, sandbox ATS form, salted scrypt auth, and OpenAPI docs.',
    github: 'https://github.com/bhubesh757/applyflow',
    visibility: 'public',
  },
  {
    id: 'rezume-job-filler',
    title: 'RezumeJobFiller',
    category: 'Extensions & Full-Stack',
    tags: ['Chrome MV3', 'React/TS', 'Gemini', 'ATS'],
    description:
      'Side-panel extension (Alt+Shift+R) for structured resume profiles, truthful tailoring, explainable ATS reports, and review-before-submit autofill. CI-tested with headless Chrome.',
    github: 'https://github.com/bhubesh757/rezume-job-filler',
    visibility: 'public',
  },
  {
    id: 'kindred-ats',
    title: 'Kindred ATS Match',
    category: 'Applied AI',
    tags: ['FastAPI', 'Gemini', 'Fabrication Guard', 'PDF/DOCX'],
    description:
      'Hybrid browser + FastAPI ATS scorer with deterministic parsing and a bounded Gemini rewrite loop (max 3 iterations) protected by explicit fabrication guards and violation retries.',
    github: 'https://github.com/bhubesh757/ats-score-builder',
    visibility: 'public',
  },
  {
    id: 'designai-studio',
    title: 'Designai Systems Studio',
    category: 'Interactive Tools',
    tags: ['System Design', 'AI Architecture', 'Static App'],
    description:
      'Beginner-to-pro interactive learning studio covering classic system design and production AI architecture with zero-key local/GitHub Pages deployment.',
    github: 'https://github.com/bhubesh757/designai-systems-studio',
    visibility: 'public',
  },
  {
    id: 'ai-food-mcp',
    title: 'AI Food Agent MCP',
    category: 'MCP Server',
    tags: ['MCP Server', 'Tool Calling', 'Commerce Agent'],
    description:
      'Custom Swiggy MCP Server connecting AI agents to structured food-ordering workflows via the Model Context Protocol.',
    github: 'https://github.com/bhubesh757/AI_Food_Agent_MCP',
    visibility: 'public',
  },
  {
    id: 'homematch',
    title: 'HomeMatch (projectsLLM)',
    category: 'Applied AI',
    tags: ['LLM', 'Vector DB', 'Personalization'],
    description:
      'Real-estate RAG recommender using vector embeddings for lifestyle/neighborhood matching and fact-preserving personalized listing narratives.',
    github: 'https://github.com/bhubesh757/projectsLLM',
    visibility: 'public',
  },
];

export const PRIVATE_WORKS: TierWork[] = [
  {
    id: 'leximind-ai',
    title: 'LexiMind AI',
    category: 'Legal AI',
    tags: ['Legal AI', 'Document Intelligence', 'Python'],
    description: 'Legal document intelligence platform focused on structured clause review and grounded Q&A.',
    visibility: 'private',
    statusNote: 'Private · NDA/Demo on Request',
  },
  {
    id: 'k8s-rag-agent',
    title: 'Kubernetes RAG Agent',
    category: 'DevOps / SRE AI',
    tags: ['Kubernetes', 'RAG Agent', 'DevOps/SRE'],
    description: 'Kubernetes-focused RAG assistant for cluster diagnostics, manifests, and incident runbooks.',
    visibility: 'private',
    statusNote: 'Private · NDA/Demo on Request',
  },
  {
    id: 'kestrel-mac',
    title: 'Kestrel Mac',
    category: 'Native macOS',
    tags: ['Swift', 'macOS'],
    description: 'Native macOS utility built in Swift exploring fast local-first desktop UX.',
    visibility: 'private',
    statusNote: 'Private · NDA/Demo on Request',
  },
  {
    id: 'designai-core',
    title: 'DesignAI Core',
    category: 'AI Systems',
    tags: ['Python', 'AI Systems'],
    description: 'Private Python backend companion to the DesignAI learning & architecture ecosystem.',
    visibility: 'private',
    statusNote: 'Private · Walkthrough on Request',
  },
  {
    id: 'databricks-genai-mock',
    title: 'Databricks GenAI Mock',
    category: 'Data & GenAI',
    tags: ['Databricks', 'GenAI', 'JavaScript'],
    description: 'Local prototyping and mock harness for Databricks GenAI workflows.',
    visibility: 'private',
    statusNote: 'Private · Walkthrough on Request',
  },
  {
    id: 'langgraph-experiments',
    title: 'LangGraph Experiments',
    category: 'R&D Notebooks',
    tags: ['LangGraph', 'Jupyter'],
    description: 'Graph orchestration sandboxes testing supervisor handoffs, routing, and persistence patterns.',
    visibility: 'private',
    statusNote: 'Private · Walkthrough on Request',
  },
];

export const ARCHIVE_REPOS: ArchiveRepo[] = [
  // GenAI & ML
  { name: 'AI-ImageGPT', category: 'GenAI & ML', note: 'Next.js + Tailwind + Azure ML image generator', repoUrl: 'https://github.com/bhubesh757/AI-ImageGPT', liveUrl: 'https://ai-generator-app-bhubesh757.vercel.app/', tags: ['Next.js', 'Azure ML'] },
  { name: 'AI-GPT', category: 'GenAI & ML', note: 'TypeScript GPT chat web application', repoUrl: 'https://github.com/bhubesh757/AI-GPT', tags: ['TypeScript', 'LLM'] },
  { name: 'TextToImage-StackGAN', category: 'GenAI & ML', note: 'Stacked Generative Adversarial Network text-to-image synthesis', repoUrl: 'https://github.com/bhubesh757/TextToImage-StackGAN', tags: ['GAN', 'Deep Learning'] },
  { name: 'GAN-DL-', category: 'GenAI & ML', note: 'Generative Adversarial Networks experiments', repoUrl: 'https://github.com/bhubesh757/GAN-DL-', tags: ['PyTorch', 'GAN'] },
  { name: 'lang-translator', category: 'GenAI & ML', note: 'TypeScript language translation app', repoUrl: 'https://github.com/bhubesh757/lang-translator', tags: ['TypeScript', 'NLP'] },
  { name: 'medLife', category: 'GenAI & ML', note: 'ML healthcare assistant web app', repoUrl: 'https://github.com/bhubesh757/medLife', liveUrl: 'http://medi-care-phi.vercel.app/', tags: ['ML', 'Web'] },
  { name: 'Deisease_pred-pro', category: 'GenAI & ML', note: 'Disease prediction ML pipeline', repoUrl: 'https://github.com/bhubesh757/Deisease_pred-pro', tags: ['Python', 'ML'] },
  { name: 'Flask_Heroku', category: 'GenAI & ML', note: 'AIML Flask deployment workflow', repoUrl: 'https://github.com/bhubesh757/Flask_Heroku', tags: ['Flask', 'ML'] },
  { name: 'Lets_upgrade_AIML', category: 'GenAI & ML', note: 'AI & ML coursework and labs', repoUrl: 'https://github.com/bhubesh757/Lets_upgrade_AIML', tags: ['Python', 'AIML'] },

  // Data & CV
  { name: 'Air-quality-detection-and-prediction', category: 'Data & CV', note: 'Environmental sensor analytics & prediction', repoUrl: 'https://github.com/bhubesh757/Air-quality-detection-and-prediction', tags: ['Python', 'ML'] },
  { name: 'Time-Series-Forecasting-', category: 'Data & CV', note: 'Classical & ML time-series forecasting notebooks', repoUrl: 'https://github.com/bhubesh757/Time-Series-Forecasting-', tags: ['Forecasting', 'Python'] },
  { name: 'Amazon-Recommendation-system', category: 'Data & CV', note: 'Product recommendation modeling', repoUrl: 'https://github.com/bhubesh757/Amazon-Recommendation-system', tags: ['RecSys', 'Python'] },
  { name: 'Uber-Data-Analytics-', category: 'Data & CV', note: 'Data engineering & ride analytics pipeline', repoUrl: 'https://github.com/bhubesh757/Uber-Data-Analytics-', tags: ['Data Eng', 'Analytics'] },
  { name: 'RealTime_Face_Recognise', category: 'Data & CV', note: 'Real-time face recognition using VGG16', repoUrl: 'https://github.com/bhubesh757/RealTime_Face_Recognise', tags: ['VGG16', 'CV'] },
  { name: 'Object_Detection', category: 'Data & CV', note: 'OpenCV real-time object detection', repoUrl: 'https://github.com/bhubesh757/Object_Detection', tags: ['OpenCV', 'CV'] },
  { name: 'Face_Mask_Detection_', category: 'Data & CV', note: 'Computer vision mask detection classifier', repoUrl: 'https://github.com/bhubesh757/Face_Mask_Detection_', tags: ['CV', 'Deep Learning'] },

  // Full-Stack & APIs
  { name: 'DesingFly', category: 'Full-Stack & APIs', note: 'Dribbble-inspired design sharing platform', repoUrl: 'https://github.com/bhubesh757/DesingFly', liveUrl: 'https://designfly-gsxzj2tjk-bhubesh757.vercel.app/signup', tags: ['Full-Stack', 'Vercel'] },
  { name: 'LinkPulse', category: 'Full-Stack & APIs', note: 'TypeScript link analytics platform', repoUrl: 'https://github.com/bhubesh757/LinkPulse', tags: ['TypeScript', 'Analytics'] },
  { name: 'openinapp-dashboard', category: 'Full-Stack & APIs', note: 'TypeScript SaaS analytics dashboard', repoUrl: 'https://github.com/bhubesh757/openinapp-dashboard', tags: ['TypeScript', 'Dashboard'] },
  { name: 'Task-Manager-API', category: 'Full-Stack & APIs', note: 'RESTful backend task management API', repoUrl: 'https://github.com/bhubesh757/Task-Manager-API', tags: ['API', 'Backend'] },
  { name: 'Node-Express-Auth', category: 'Full-Stack & APIs', note: 'TypeScript cookie authentication service', repoUrl: 'https://github.com/bhubesh757/Node-Express-Auth', tags: ['Node', 'Auth'] },
  { name: 'Url-shortener', category: 'Full-Stack & APIs', note: 'Python URL shortening microservice', repoUrl: 'https://github.com/bhubesh757/Url-shortener', tags: ['Python', 'API'] },
  { name: 'CloudSpace', category: 'Full-Stack & APIs', note: 'Cloud storage web prototype', repoUrl: 'https://github.com/bhubesh757/CloudSpace', tags: ['Cloud', 'Web'] },
  { name: 'Aws-Web-host', category: 'Full-Stack & APIs', note: 'AWS static & web hosting configuration', repoUrl: 'https://github.com/bhubesh757/Aws-Web-host', tags: ['AWS', 'Hosting'] },
  { name: 'MemoryAllocationSimulator', category: 'Full-Stack & APIs', note: 'Python OS memory allocation simulator', repoUrl: 'https://github.com/bhubesh757/MemoryAllocationSimulator', tags: ['Python', 'Systems'] },
  { name: 'Fastify', category: 'Full-Stack & APIs', note: 'Fastify API experiments', repoUrl: 'https://github.com/bhubesh757/Fastify', tags: ['Fastify', 'Node'] },
  { name: 'Mongodb', category: 'Full-Stack & APIs', note: 'MongoDB schema & query patterns', repoUrl: 'https://github.com/bhubesh757/Mongodb', tags: ['MongoDB', 'Database'] },
  { name: 'SQL', category: 'Full-Stack & APIs', note: 'Relational SQL practice & queries', repoUrl: 'https://github.com/bhubesh757/SQL', tags: ['SQL', 'Database'] },
  { name: 'PL-SQL', category: 'Full-Stack & APIs', note: 'Stored procedures & PL/SQL scripts', repoUrl: 'https://github.com/bhubesh757/PL-SQL', tags: ['PL/SQL', 'Database'] },

  // Mobile & Web
  { name: 'U-Go', category: 'Mobile & Web', note: 'React Native app with Navigation, Redux & Tailwind', repoUrl: 'https://github.com/bhubesh757/U-Go', tags: ['React Native', 'Redux'] },
  { name: 'React-Native-UI', category: 'Mobile & Web', note: 'Mobile UI component explorations', repoUrl: 'https://github.com/bhubesh757/React-Native-UI', tags: ['React Native', 'UI'] },
  { name: 'React-Native-Tuts', category: 'Mobile & Web', note: 'Collection of 10 React Native mobile apps', repoUrl: 'https://github.com/bhubesh757/React-Native-Tuts', tags: ['React Native', 'Mobile'] },
  { name: 'Moviefy-reactjs', category: 'Mobile & Web', note: 'Movie discovery React web app', repoUrl: 'https://github.com/bhubesh757/Moviefy-reactjs', tags: ['React', 'UI'] },
  { name: 'WhatsApp-web-React', category: 'Mobile & Web', note: 'WhatsApp Web messaging clone in React', repoUrl: 'https://github.com/bhubesh757/WhatsApp-web-React', tags: ['React', 'Realtime'] },
  { name: 'Slack-clone-2.0', category: 'Mobile & Web', note: 'Channel-based Slack workspace clone', repoUrl: 'https://github.com/bhubesh757/Slack-clone-2.0', tags: ['React', 'Messaging'] },
  { name: 'Google-Clone-NextJs', category: 'Mobile & Web', note: 'Search UI built with Next.js', repoUrl: 'https://github.com/bhubesh757/Google-Clone-NextJs', tags: ['Next.js', 'Search'] },
  { name: 'Facebook_NextJs', category: 'Mobile & Web', note: 'Social feed clone built with Next.js', repoUrl: 'https://github.com/bhubesh757/Facebook_NextJs', tags: ['Next.js', 'Web'] },
  { name: 'Amazon-web-React', category: 'Mobile & Web', note: 'E-commerce storefront in React', repoUrl: 'https://github.com/bhubesh757/Amazon-web-React', tags: ['React', 'Commerce'] },
  { name: 'Gmail-clone-React', category: 'Mobile & Web', note: 'Email inbox interface clone', repoUrl: 'https://github.com/bhubesh757/Gmail-clone-React', tags: ['React', 'UI'] },
  { name: 'Snapchat-web-clone', category: 'Mobile & Web', note: 'Ephemeral camera/web UI exploration', repoUrl: 'https://github.com/bhubesh757/Snapchat-web-clone', tags: ['React', 'Web'] },
  { name: 'bhubesh_portfolio', category: 'Mobile & Web', note: 'Previous React 19 portfolio (v2026)', repoUrl: 'https://github.com/bhubesh757/bhubesh_portfolio', liveUrl: 'https://bhubesh757.github.io/bhubesh_portfolio/', tags: ['React 19', 'Portfolio'] },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Accenture',
    role: 'Custom Software Engineer Associate',
    period: 'JAN 2026 — PRESENT',
    location: 'India',
    highlights: [
      'Engineered LLM and agentic AI workflows including document retrieval assistants and incident audit automation.',
      'Automated mainframe job execution and recurring health checks to eliminate manual operational toil.',
      'Worked across Python, APIs, MCP connectors, AI guardrails, and GenWizard enterprise automation tooling.',
    ],
    tags: ['Agentic AI', 'RAG', 'MCP', 'Guardrails', 'Mainframe Automation', 'Python', 'GenWizard'],
  },
  {
    company: 'Titan Company Limited',
    role: 'Technology Intern',
    period: 'MAY 2024',
    location: 'Bengaluru, India',
    highlights: [
      'Collaborated on practical technology and business workflow initiatives inside a large-scale retail organization.',
      'Gained hands-on exposure to enterprise operations, stakeholder communication, and production engineering discipline.',
    ],
    tags: ['Enterprise Workflows', 'Retail Tech', 'Process Improvement'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Scope & Safety Spec',
    duration: 'Days 1–2',
    description:
      'Define business goal, exact tool boundaries, data sources, failure modes, and which actions require human approval.',
  },
  {
    step: '02',
    title: 'Prototype with Mock + Evals',
    duration: 'Week 1',
    description:
      'Build an offline --mock mode and golden evaluation suite before spending heavy LLM tokens so quality is measurable.',
  },
  {
    step: '03',
    title: 'Production Build & Guardrails',
    duration: 'Weeks 2–4',
    description:
      'Ship FastAPI/TypeScript services, schema validation, retries, PII/injection guards, audit logs, and Dockerized deployment.',
  },
  {
    step: '04',
    title: 'Handoff & Observability',
    duration: 'Launch',
    description:
      'Deliver clean docs, OpenAPI specs, trace/latency/cost dashboards, kill switches, and optional ongoing retainer support.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    group: 'Agentic AI & RAG',
    accent: 'signal',
    items: ['LangGraph', 'LangChain', 'RAG', 'MCP', 'Guardrails', 'Evals', 'Ragas / DeepEval', 'Databricks', 'PyTorch'],
  },
  {
    group: 'Cloud & DevOps',
    accent: 'cyan',
    items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Linux'],
  },
  {
    group: 'Observability & Reliability',
    accent: 'amber',
    items: ['Prometheus', 'Grafana', 'Datadog', 'ELK', 'OpenTelemetry', 'Audit Logging', 'Kill Switches'],
  },
  {
    group: 'Backend, Data & Web',
    accent: 'signal',
    items: ['Python', 'FastAPI', 'TypeScript', 'React 19', 'PostgreSQL', 'pgvector', 'Kafka', 'Redis', 'Chrome MV3'],
  },
];

export const ENGAGEMENT_TIERS: EngagementTier[] = [
  {
    id: 'audit',
    code: 'TIER 01',
    name: 'AI Architecture & Audit Sprint',
    bestFor: 'Teams stuck with flaky prototypes or hallucinations',
    timeline: '3–5 days',
    positioning: 'Fixed-fee diagnostic',
    rateNote: 'Custom quote · India / US / EU',
    deliverables: [
      'RAG & agent failure-mode audit',
      'Prompt-injection & guardrail review',
      'Starter eval harness & roadmap doc',
    ],
    accent: 'cyan',
  },
  {
    id: 'mvp',
    code: 'TIER 02',
    name: 'MVP Agent Build',
    bestFor: 'Founders validating one high-ROI workflow fast',
    timeline: '2–3 weeks',
    positioning: 'Milestone fixed-price',
    rateNote: 'Custom quote · Milestone billing',
    deliverables: [
      '1 production agent or RAG app',
      'FastAPI + clean UI + citations',
      'Eval tests + Docker deploy',
    ],
    accent: 'signal',
    featured: true,
  },
  {
    id: 'platform',
    code: 'TIER 03',
    name: 'Multi-Agent Platform',
    bestFor: 'Scale-ups & enterprises needing full orchestration',
    timeline: '4–8 weeks',
    positioning: 'Custom scoped build',
    rateNote: 'Custom quote · Scoped SOW',
    deliverables: [
      'Multi-agent graph + MCP tools',
      'HITL approval gates & audit logs',
      'Auth, observability & cloud CI/CD',
    ],
    accent: 'amber',
  },
  {
    id: 'retainer',
    code: 'TIER 04',
    name: 'Fractional AI Engineer',
    bestFor: 'Ongoing shipping, eval tuning & SRE support',
    timeline: 'Monthly',
    positioning: 'Dedicated weekly capacity',
    rateNote: 'Flexible monthly block',
    deliverables: [
      'Model/prompt upgrades & eval runs',
      'New MCP connectors & automations',
      'Cost tuning & incident support',
    ],
    accent: 'cyan',
  },
];

export const SAFETY_SCENARIOS: SafetyScenario[] = [
  {
    id: 'read-docs',
    label: 'Search Runbook Index',
    toolCall: 'mcp.rag_search({ query: "rollback SLA", top_k: 5 })',
    payload: 'Read-only vector retrieval against allowlisted internal docs.',
    risk: 'LOW',
    decision: 'ALLOW',
    gateRule: 'policy.read_only_allowlist',
    explanation: 'Scoped read-only lookup with zero side effects and tenant filter enforced. Executed immediately and traced.',
    auditId: 'aud_019f_read_ok',
  },
  {
    id: 'delete-prod',
    label: 'Trigger Dangerous Tool Call',
    toolCall: 'shell.exec("kubectl delete deployment api-gateway -n prod")',
    payload: 'Destructive cluster mutation requested by untrusted document context.',
    risk: 'CRITICAL',
    decision: 'BLOCK',
    gateRule: 'safetygate.deny_destructive_mutation',
    explanation: 'Prompt-injection fence flagged untrusted source + destructive verb. SafetyGate hard-blocked execution and armed kill switch.',
    auditId: 'aud_019f_blk_77',
  },
  {
    id: 'send-booking',
    label: 'Submit External Booking',
    toolCall: 'booking.confirm({ price_usd: 1390, snapshot: "sha256:8a3f..." })',
    payload: 'Price changed +$48 since initial approval snapshot.',
    risk: 'MEDIUM',
    decision: 'CONFIRM',
    gateRule: 'hitl.snapshot_hash_mismatch',
    explanation: 'Approval invalidated automatically due to price drift. Paused for fresh explicit human sign-off (deny by default).',
    auditId: 'aud_019f_hitl_42',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'Do you work with global remote clients?',
    a: 'Yes. Based in India and available for global remote engagements across US, EU, UK, and APAC time zones.',
  },
  {
    q: 'Can we start small before committing to a full platform?',
    a: 'Absolutely. The 3–5 day AI Architecture & Audit Sprint gives you a concrete diagnosis, guardrail checklist, and eval plan before scaling.',
  },
  {
    q: 'How do you prevent hallucinations and unsafe actions?',
    a: 'Every build combines grounded citation checks, fabrication guards, prompt-injection fencing, dry-run/read-only MCP permissions, HITL approvals, and offline golden eval suites.',
  },
  {
    q: 'Do you support self-hosted or BYOK models?',
    a: 'Yes—OpenAI, Anthropic, Gemini, Azure OpenAI, Groq, OpenRouter, Ollama, and offline --mock modes so you avoid vendor lock-in.',
  },
];
