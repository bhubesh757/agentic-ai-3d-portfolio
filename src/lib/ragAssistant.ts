import {
  APPLIED_WORKS,
  ENGAGEMENT_TIERS,
  ENTERPRISE_WORKS,
  EXPERIENCE,
  FAQ_ITEMS,
  FLAGSHIP_PROJECTS,
  PRIVATE_WORKS,
  PROFILE,
  PROOF_METRICS,
  SERVICES,
  SKILL_GROUPS,
} from '../data/portfolio';

export interface RagSource {
  title: string;
  section: string;
  url?: string;
  projectId?: string;
}

export interface RagResponse {
  answer: string;
  sources: RagSource[];
  confidence: 'high' | 'medium' | 'low';
  mode: 'local-rag-mock' | 'live-api';
}

export interface RagAdapter {
  ask(question: string): Promise<RagResponse>;
}

interface KnowledgeChunk {
  id: string;
  title: string;
  section: string;
  text: string;
  keywords: string[];
  url?: string;
  projectId?: string;
}

const STOPWORDS = new Set([
  'the', 'is', 'are', 'a', 'an', 'of', 'to', 'in', 'for', 'on', 'with', 'at', 'by',
  'and', 'or', 'do', 'does', 'did', 'you', 'your', 'can', 'could', 'have', 'has',
  'had', 'how', 'what', 'who', 'when', 'where', 'why', 'which', 'me', 'my', 'about',
  'tell', 'give', 'built', 'build', 'work', 'worked', 'any', 'some',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+.#-]+/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w));
}

function buildKnowledgeBase(): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [];

  for (const p of FLAGSHIP_PROJECTS) {
    chunks.push({
      id: `flagship-${p.id}`,
      title: p.title,
      section: 'Flagship AI Agent',
      text: `${p.title}: ${p.subtitle}. ${p.summary} Problem: ${p.problem} Solution: ${p.solution} Tech: ${p.tech.join(', ')}. Metrics: ${p.metrics.map((m) => `${m.label}: ${m.value}`).join(', ')}.`,
      keywords: [...p.categories, ...p.tech, p.title, p.code].map((k) => k.toLowerCase()),
      url: p.github,
      projectId: p.id,
    });
  }

  for (const s of SERVICES) {
    chunks.push({
      id: `service-${s.id}`,
      title: s.title,
      section: 'Freelance Service',
      text: `${s.title} (${s.shortTag}): ${s.description} Deliverables: ${s.deliverables.join(', ')}.`,
      keywords: [s.clusterId, s.shortTag, ...s.deliverables, s.title].map((k) => k.toLowerCase()),
    });
  }

  for (const w of [...ENTERPRISE_WORKS, ...APPLIED_WORKS, ...PRIVATE_WORKS]) {
    chunks.push({
      id: `work-${w.id}`,
      title: w.title,
      section: w.visibility === 'private' ? 'Private / NDA' : w.category,
      text: `${w.title}: ${w.description}${w.impact ? ` Impact: ${w.impact}.` : ''} Tags: ${w.tags.join(', ')}. ${w.statusNote ?? ''}`,
      keywords: [...w.tags, w.category, w.title].map((k) => k.toLowerCase()),
      url: w.github,
    });
  }

  for (const exp of EXPERIENCE) {
    chunks.push({
      id: `exp-${exp.company}`,
      title: `${exp.company} — ${exp.role}`,
      section: 'Experience',
      text: `${exp.company} (${exp.period}, ${exp.location}) — ${exp.role}. ${exp.highlights.join(' ')} Stack: ${exp.tags.join(', ')}.`,
      keywords: [exp.company, exp.role, ...exp.tags].map((k) => k.toLowerCase()),
    });
  }

  for (const group of SKILL_GROUPS) {
    chunks.push({
      id: `skills-${group.group}`,
      title: group.group,
      section: 'Skills',
      text: `${group.group}: ${group.items.join(', ')}.`,
      keywords: [group.group, ...group.items].map((k) => k.toLowerCase()),
    });
  }

  for (const tier of ENGAGEMENT_TIERS) {
    chunks.push({
      id: `tier-${tier.id}`,
      title: tier.name,
      section: 'Engagement Tier',
      text: `${tier.name} (${tier.timeline}, ${tier.positioning}). Best for: ${tier.bestFor}. Deliverables: ${tier.deliverables.join(', ')}.`,
      keywords: [tier.name, tier.positioning, tier.timeline, 'pricing', 'hire', 'cost', 'rate', 'freelance'],
    });
  }

  chunks.push({
    id: 'metrics-proof',
    title: 'Verified Proof & Metrics',
    section: 'Proof Strip',
    text: PROOF_METRICS.map((m) => `${m.value} ${m.label} (${m.detail})`).join('; ') + '.',
    keywords: ['metrics', 'impact', 'saved', 'hours', 'tests', 'proof', 'results'],
  });

  chunks.push({
    id: 'contact-profile',
    title: PROFILE.name,
    section: 'Contact & Availability',
    text: `${PROFILE.name} (${PROFILE.handle}) is based in ${PROFILE.location}. Status: ${PROFILE.availability}. Email: ${PROFILE.email}. GitHub: ${PROFILE.github}. LinkedIn: ${PROFILE.linkedin}.`,
    keywords: ['contact', 'email', 'hire', 'available', 'location', 'remote', 'github', 'linkedin', 'book', 'call'],
    url: PROFILE.github,
  });

  for (const faq of FAQ_ITEMS) {
    chunks.push({
      id: `faq-${faq.q.slice(0, 12)}`,
      title: faq.q,
      section: 'FAQ',
      text: `${faq.q} ${faq.a}`,
      keywords: tokenize(faq.q),
    });
  }

  return chunks;
}

const KB = buildKnowledgeBase();

export const localPortfolioRagAdapter: RagAdapter = {
  async ask(question: string): Promise<RagResponse> {
    const q = question.toLowerCase().trim();
    const qTokens = tokenize(question);

    if (!qTokens.length) {
      return {
        answer:
          'Ask me anything grounded in Bhubesh’s portfolio—for example: "Have you built MCP servers?", "How do you handle prompt injection?", "Tell me about RAGForgeAI", or "What engagement tiers do you offer?".',
        sources: [],
        confidence: 'low',
        mode: 'local-rag-mock',
      };
    }

    const scored = KB.map((chunk) => {
      const hay = `${chunk.title} ${chunk.text} ${chunk.keywords.join(' ')}`.toLowerCase();
      let score = 0;

      if (hay.includes(q)) score += 6;
      for (const tok of qTokens) {
        if (chunk.title.toLowerCase().includes(tok)) score += 4;
        if (chunk.keywords.some((k) => k.includes(tok))) score += 2.5;
        if (hay.includes(tok)) score += 1.2;
      }

      // Boost specific domain intent
      if (q.includes('mcp') && hay.includes('mcp')) score += 3;
      if ((q.includes('injection') || q.includes('safety') || q.includes('guardrail') || q.includes('hitl')) && (hay.includes('guardrail') || hay.includes('safetygate') || hay.includes('injection'))) {
        score += 3;
      }
      if ((q.includes('aws') || q.includes('cloud') || q.includes('kubernetes') || q.includes('k8s') || q.includes('docker')) && (hay.includes('aws') || hay.includes('kubernetes') || hay.includes('docker'))) {
        score += 3;
      }
      if ((q.includes('price') || q.includes('cost') || q.includes('rate') || q.includes('hire') || q.includes('timeline')) && chunk.section === 'Engagement Tier') {
        score += 4;
      }
      if ((q.includes('extension') || q.includes('chrome') || q.includes('mv3')) && hay.includes('mv3')) {
        score += 3.5;
      }

      return { chunk, score };
    })
      .filter((x) => x.score > 1.5)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    // Simulate tiny realistic retrieval latency
    await new Promise((r) => setTimeout(r, 180));

    if (!scored.length) {
      return {
        answer:
          `I only answer strictly from Bhubesh’s portfolio data, and I didn't find an exact match for "${question}". Try asking about LangGraph, RAGForgeAI, AgentLoom, AntiDive, MCP servers, Chrome MV3 extensions, safety guardrails, or freelance engagement options—or email ${PROFILE.email}.`,
        sources: [{ title: 'Contact & Availability', section: 'Profile', url: `mailto:${PROFILE.email}` }],
        confidence: 'low',
        mode: 'local-rag-mock',
      };
    }

    const top = scored.map((s) => s.chunk);
    const intro =
      top.length === 1
        ? `Based on ${top[0].title} (${top[0].section}):\n\n${top[0].text}`
        : `Here is what’s grounded in Bhubesh’s portfolio:\n\n` +
          top.map((c) => `• **${c.title}** — ${c.text}`).join('\n\n');

    return {
      answer: intro,
      sources: top.map((c) => ({
        title: c.title,
        section: c.section,
        url: c.url,
        projectId: c.projectId,
      })),
      confidence: scored[0].score >= 6 ? 'high' : 'medium',
      mode: 'local-rag-mock',
    };
  },
};

/**
 * Swap adapter to a live FastAPI / RAGForgeAI endpoint later by passing
 * `{ endpoint: 'https://your-api.example.com/ask' }`.
 */
export function createLiveRagAdapter(endpoint: string): RagAdapter {
  return {
    async ask(question: string): Promise<RagResponse> {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      });
      if (!res.ok) {
        return localPortfolioRagAdapter.ask(question);
      }
      const data = (await res.json()) as Partial<RagResponse>;
      return {
        answer: data.answer ?? 'No answer returned.',
        sources: data.sources ?? [],
        confidence: data.confidence ?? 'medium',
        mode: 'live-api',
      };
    },
  };
}

export const SUGGESTED_QUESTIONS = [
  'Have you built MCP servers?',
  'Can you deploy RAG on AWS?',
  'How do you handle prompt injection?',
  'Tell me about AntiDive safety tests',
  'What engagement tiers do you offer?',
];
