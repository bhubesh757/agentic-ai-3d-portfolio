import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Play,
  RotateCcw,
  ShieldAlert,
  X,
} from 'lucide-react';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { ACCENT_CLASSES } from './GlassCard';

export function CaseStudyDrawer() {
  const { selectedProject, setSelectedProject, setPrefilledBrief } = usePortfolioStore();
  const [traceIndex, setTraceIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setTraceIndex(0);
    setIsPlaying(false);
  }, [selectedProject?.id]);

  useEffect(() => {
    if (!selectedProject || !isPlaying) return;
    if (traceIndex >= selectedProject.traceReplay.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => setTraceIndex((i) => i + 1), 950);
    return () => clearTimeout(timer);
  }, [isPlaying, traceIndex, selectedProject]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [selectedProject, setSelectedProject]);

  const handleRequestSimilar = () => {
    if (!selectedProject) return;
    setPrefilledBrief(
      `Hi Bhubesh — I'd love to build a system similar to ${selectedProject.title} (${selectedProject.subtitle}). Target goal & timeline: `,
    );
    setSelectedProject(null);
    setTimeout(() => {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  const handlePlayTrace = () => {
    if (!selectedProject) return;
    if (traceIndex >= selectedProject.traceReplay.length - 1) {
      setTraceIndex(0);
    }
    setIsPlaying(true);
  };

  return (
    <AnimatePresence>
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} case study`}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl h-full overflow-y-auto obsidian-panel-solid border-l border-white/10 p-6 sm:p-8 flex flex-col gap-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-5">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`px-2 py-0.5 rounded-full border text-[10px] font-mono ${ACCENT_CLASSES[selectedProject.accent].badge}`}
                  >
                    {selectedProject.code}
                  </span>
                  <span className="font-mono-label text-[10px] text-[#646E82]">
                    {selectedProject.status}
                  </span>
                </div>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F2F4F8]">
                  {selectedProject.title}
                </h2>
                <p className="text-sm text-[#A0A8B8] mt-1">{selectedProject.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study drawer"
                className="p-2 rounded-full border border-white/10 text-[#A0A8B8] hover:text-[#F2F4F8] hover:bg-white/6 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Proof Metrics */}
            <div className="grid grid-cols-3 gap-3">
              {selectedProject.metrics.map((m) => (
                <div key={m.label} className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
                  <div className="font-mono-label text-[10px] text-[#646E82]">{m.label}</div>
                  <div className="font-display font-semibold text-sm sm:text-base text-[#F2F4F8] mt-1 tabular-nums">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Problem & Solution */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-4">
                <div className="font-mono-label text-[10px] text-[#F59E0B] mb-2">Problem</div>
                <p className="text-sm text-[#A0A8B8] leading-relaxed">{selectedProject.problem}</p>
              </div>
              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-4">
                <div className="font-mono-label text-[10px] text-[#10E8A0] mb-2">Architecture</div>
                <p className="text-sm text-[#A0A8B8] leading-relaxed">{selectedProject.solution}</p>
              </div>
            </div>

            {/* Architecture Flow */}
            <div>
              <div className="font-mono-label text-[10px] text-[#646E82] mb-2.5">
                System Flow Topology
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {selectedProject.architectureFlow.map((node, i) => (
                  <div key={node} className="flex items-center gap-2">
                    <span className="px-2.5 py-1.5 rounded-lg border border-white/10 bg-[#07080A] text-xs font-mono text-[#F2F4F8]">
                      {node}
                    </span>
                    {i < selectedProject.architectureFlow.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-[#646E82]" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive 5-Step Agent Trace Replay */}
            <div className="rounded-2xl border border-white/10 bg-[#07080A] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <div className="font-mono-label text-[10px] text-[#38BDF8]">
                    Interactive Agent Trace Replay
                  </div>
                  <div className="text-xs text-[#646E82] mt-0.5">
                    Simulated execution trace illustrating runtime & safety checkpoints
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePlayTrace}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#10E8A0]/15 border border-[#10E8A0]/40 text-[#10E8A0] text-[11px] font-mono hover:bg-[#10E8A0]/25 transition-colors"
                  >
                    <Play className="w-3 h-3" />
                    <span>{isPlaying ? 'Running...' : 'Replay'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setTraceIndex(0);
                    }}
                    aria-label="Reset trace replay"
                    className="p-1.5 rounded-full border border-white/10 text-[#646E82] hover:text-[#F2F4F8] transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {selectedProject.traceReplay.map((step, idx) => {
                  const active = idx <= traceIndex;
                  const current = idx === traceIndex;
                  const StatusIcon =
                    step.status === 'blocked'
                      ? ShieldAlert
                      : step.status === 'warn'
                        ? AlertTriangle
                        : CheckCircle2;
                  const iconColor =
                    step.status === 'blocked'
                      ? 'text-[#F43F5E]'
                      : step.status === 'warn'
                        ? 'text-[#F59E0B]'
                        : 'text-[#10E8A0]';

                  return (
                    <button
                      key={`${step.stage}-${idx}`}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setTraceIndex(idx);
                      }}
                      className={`w-full text-left rounded-xl border p-3 transition-all ${
                        current
                          ? 'border-[#38BDF8]/50 bg-[#38BDF8]/8'
                          : active
                            ? 'border-white/10 bg-white/[0.025]'
                            : 'border-white/5 bg-transparent opacity-45 hover:opacity-75'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <StatusIcon className={`w-3.5 h-3.5 shrink-0 ${iconColor}`} />
                          <span className="font-mono text-[10px] tracking-wider text-[#646E82] shrink-0">
                            {step.stage}
                          </span>
                          <span className="text-xs font-medium text-[#F2F4F8] truncate">
                            {step.title}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] text-[#646E82] tabular-nums shrink-0">
                          {step.latencyMs}ms{step.tokens ? ` · ${step.tokens} tok` : ''}
                        </span>
                      </div>
                      {active && (
                        <p className="text-xs text-[#A0A8B8] mt-1.5 pl-5.5 leading-relaxed font-mono">
                          {step.detail}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tech Tags */}
            <div>
              <div className="font-mono-label text-[10px] text-[#646E82] mb-2">Tech Stack</div>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.03] text-[11px] font-mono text-[#A0A8B8]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer CTAs */}
            <div className="mt-auto pt-4 border-t border-white/8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleRequestSimilar}
                className="flex-1 min-w-[180px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#10E8A0] text-[#07080A] font-semibold text-sm hover:bg-[#34F2B2] transition-colors"
              >
                <span>Request Similar Build</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-white/12 text-[#F2F4F8] text-sm hover:bg-white/6 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View GitHub</span>
              </a>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
