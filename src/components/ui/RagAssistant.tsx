import { useRef, useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Send, Sparkles, X, ExternalLink } from 'lucide-react';
import {
  localPortfolioRagAdapter,
  SUGGESTED_QUESTIONS,
  type RagSource,
} from '../../lib/ragAssistant';
import { FLAGSHIP_PROJECTS } from '../../data/portfolio';
import { usePortfolioStore } from '../../store/usePortfolioStore';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: RagSource[];
}

export function RagAssistant() {
  const { ragAssistantOpen, setRagAssistantOpen, setSelectedProject } = usePortfolioStore();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Hi! I’m a grounded portfolio RAG concierge (running offline over src/data/portfolio.ts). Ask about Bhubesh’s MCP servers, LangGraph systems, RAG safety, or freelance engagement tiers.',
    },
  ]);

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const ask = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await localPortfolioRagAdapter.ask(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: res.answer,
          sources: res.sources,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSourceClick = (source: RagSource) => {
    if (source.projectId) {
      const proj = FLAGSHIP_PROJECTS.find((p) => p.id === source.projectId);
      if (proj) {
        setSelectedProject(proj);
        setRagAssistantOpen(false);
        return;
      }
    }
    if (source.url) {
      window.open(source.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {ragAssistantOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-label="Ask My Portfolio RAG assistant"
            className="mb-3 w-[min(92vw,390px)] h-[490px] obsidian-panel-solid rounded-2xl border border-white/12 shadow-[0_24px_60px_rgba(0,0,0,0.65)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/8 bg-[#07080A]">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#10E8A0]/15 border border-[#10E8A0]/35 flex items-center justify-center text-[#10E8A0]">
                  <Bot className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#F2F4F8] flex items-center gap-1.5">
                    Ask My Portfolio
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10E8A0]" />
                  </div>
                  <div className="text-[10px] font-mono text-[#646E82]">
                    LOCAL RAG · GROUNDED SOURCES
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRagAssistantOpen(false)}
                aria-label="Close RAG assistant"
                className="p-1.5 rounded-full text-[#646E82] hover:text-[#F2F4F8] hover:bg-white/6 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                      m.role === 'user'
                        ? 'bg-[#10E8A0] text-[#07080A] font-medium'
                        : 'border border-white/8 bg-white/[0.03] text-[#CBD2DF]'
                    }`}
                  >
                    {m.content.replace(/\*\*/g, '')}
                  </div>
                  {m.sources && m.sources.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {m.sources.map((src, i) => (
                        <button
                          key={`${src.title}-${i}`}
                          type="button"
                          onClick={() => handleSourceClick(src)}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[10px] font-mono text-[#38BDF8] hover:bg-[#38BDF8]/20 transition-colors"
                        >
                          <span>{src.title}</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-white/8 bg-white/[0.03] text-[11px] font-mono text-[#646E82]">
                  <Sparkles className="w-3 h-3 text-[#10E8A0] animate-spin" />
                  <span>Retrieving grounded chunks...</span>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Suggestions */}
            {messages.length <= 2 && (
              <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => ask(q)}
                    className="shrink-0 px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.03] text-[10px] text-[#A0A8B8] hover:text-[#F2F4F8] hover:border-[#10E8A0]/40 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="p-3 border-t border-white/8 bg-[#07080A] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about MCP, RAG, pricing..."
                className="flex-1 bg-white/[0.04] border border-white/10 rounded-full px-3.5 py-2 text-xs text-[#F2F4F8] placeholder:text-[#646E82] outline-none focus:border-[#10E8A0]/50"
              />
              <button
                type="submit"
                aria-label="Send question"
                disabled={loading || !input.trim()}
                className="p-2 rounded-full bg-[#10E8A0] text-[#07080A] disabled:opacity-40 hover:bg-[#34F2B2] transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger button */}
      <button
        type="button"
        onClick={() => setRagAssistantOpen(!ragAssistantOpen)}
        aria-label="Toggle Ask My Portfolio RAG assistant"
        className="flex items-center gap-2 px-4 py-2.5 rounded-full obsidian-panel border-[#10E8A0]/35 hover:border-[#10E8A0]/70 text-[#F2F4F8] shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-all"
      >
        <span className="w-2 h-2 rounded-full bg-[#10E8A0] animate-pulse-signal" />
        <span className="text-xs font-medium">Ask My Portfolio</span>
        <Bot className="w-3.5 h-3.5 text-[#10E8A0]" />
      </button>
    </div>
  );
}
