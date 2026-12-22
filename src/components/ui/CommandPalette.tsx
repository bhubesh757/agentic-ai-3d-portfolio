import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Box,
  Copy,
  ExternalLink,
  MessageSquare,
  Search,
  Sparkles,
  Check,
} from 'lucide-react';
import {
  APPLIED_WORKS,
  FLAGSHIP_PROJECTS,
  PROFILE,
} from '../../data/portfolio';
import { usePortfolioStore } from '../../store/usePortfolioStore';

interface PaletteItem {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  action: () => void;
  external?: boolean;
}

export function CommandPalette() {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    setSelectedProject,
    toggle3D,
    is3DEnabled,
    setRagAssistantOpen,
    setArchiveFilterRequest,
  } = usePortfolioStore();

  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      } else if (e.key === 'Escape' && commandPaletteOpen) {
        setCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  const jumpTo = (selector: string) => {
    setCommandPaletteOpen(false);
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  const items: PaletteItem[] = useMemo(
    () => [
      {
        id: 'act-rag',
        group: 'Actions',
        title: 'Ask My Portfolio (RAG Assistant)',
        subtitle: 'Query projects, skills, MCP servers & safety architecture',
        action: () => {
          setCommandPaletteOpen(false);
          setRagAssistantOpen(true);
        },
      },
      {
        id: 'act-3d',
        group: 'Actions',
        title: is3DEnabled ? 'Switch to Fast-Read Mode (3D OFF)' : 'Enable 3D Studio Mode (3D ON)',
        subtitle: 'Toggle WebGL Agent Orchestration Core canvas',
        action: () => {
          toggle3D();
          setCommandPaletteOpen(false);
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        title: copied ? 'Email Copied!' : `Copy Email (${PROFILE.email})`,
        subtitle: 'Copy direct freelance contact address',
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      ...FLAGSHIP_PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Flagship AI Agents',
        title: `${p.title} (${p.code})`,
        subtitle: p.subtitle,
        action: () => {
          setCommandPaletteOpen(false);
          setSelectedProject(p);
        },
      })),
      ...APPLIED_WORKS.map((w) => ({
        id: `applied-${w.id}`,
        group: 'Applied AI & Extensions',
        title: w.title,
        subtitle: w.tags.join(' · '),
        external: Boolean(w.github),
        action: () => {
          setCommandPaletteOpen(false);
          if (w.github) window.open(w.github, '_blank', 'noopener,noreferrer');
        },
      })),
      {
        id: 'filter-mcp',
        group: 'Quick Filters',
        title: 'Filter Archive: MCP & Agents',
        subtitle: 'Jump to works archive filtered by MCP',
        action: () => {
          setArchiveFilterRequest('MCP');
          jumpTo('#archive');
        },
      },
      {
        id: 'filter-langgraph',
        group: 'Quick Filters',
        title: 'Filter Archive: GenAI & ML',
        subtitle: 'Expand Tier 4 GenAI & ML repositories',
        action: () => {
          setArchiveFilterRequest('GenAI & ML');
          jumpTo('#archive');
        },
      },
      {
        id: 'nav-services',
        group: 'Navigation',
        title: 'What I Can Build (Services)',
        subtitle: '#services',
        action: () => jumpTo('#services'),
      },
      {
        id: 'nav-safety',
        group: 'Navigation',
        title: 'Safety & Guardrails Lab',
        subtitle: '#safety',
        action: () => jumpTo('#safety'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        title: 'Scope Estimator & Contact',
        subtitle: '#contact',
        action: () => jumpTo('#contact'),
      },
    ],
    [copied, is3DEnabled, setArchiveFilterRequest, setCommandPaletteOpen, setRagAssistantOpen, setSelectedProject, toggle3D],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, PaletteItem[]>();
    for (const item of filtered) {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setCommandPaletteOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl obsidian-panel-solid rounded-2xl border border-white/12 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/8">
              <Search className="w-4 h-4 text-[#646E82] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to project, filter MCP/RAG, toggle 3D, or copy email..."
                className="w-full bg-transparent text-sm text-[#F2F4F8] placeholder:text-[#646E82] outline-none"
              />
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono text-[#646E82] border border-white/10 rounded">
                ESC
              </kbd>
            </div>

            <div className="max-h-[58vh] overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#646E82]">
                  No matches for &ldquo;{query}&rdquo;
                </p>
              ) : (
                grouped.map(([group, groupItems]) => (
                  <div key={group} className="mb-2 last:mb-0">
                    <div className="px-3 py-1.5 font-mono-label text-[10px] text-[#646E82]">
                      {group}
                    </div>
                    {groupItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={item.action}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-white/6 transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-[#646E82] group-hover:text-[#10E8A0] transition-colors shrink-0">
                            {item.id === 'act-rag' ? (
                              <MessageSquare className="w-4 h-4" />
                            ) : item.id === 'act-3d' ? (
                              <Box className="w-4 h-4" />
                            ) : item.id === 'act-email' ? (
                              copied ? (
                                <Check className="w-4 h-4 text-[#10E8A0]" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )
                            ) : item.group === 'Flagship AI Agents' ? (
                              <Sparkles className="w-4 h-4" />
                            ) : (
                              <ArrowRight className="w-4 h-4" />
                            )}
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-[#F2F4F8] truncate">
                              {item.title}
                            </div>
                            <div className="text-xs text-[#646E82] truncate">
                              {item.subtitle}
                            </div>
                          </div>
                        </div>
                        {item.external ? (
                          <ExternalLink className="w-3.5 h-3.5 text-[#646E82] shrink-0" />
                        ) : (
                          <span className="text-[10px] font-mono text-[#646E82] opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                            ENTER
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
