import { ArrowUpRight, Github, PlayCircle } from 'lucide-react';
import { FLAGSHIP_PROJECTS } from '../../data/portfolio';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { ACCENT_CLASSES, GlassCard } from '../ui/GlassCard';

export function FlagshipSection() {
  const { hoveredProjectId, setHoveredProjectId, setSelectedProject } = usePortfolioStore();

  return (
    <section
      id="flagship"
      data-chapter="2"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="font-mono-label text-[#38BDF8] mb-3">
              03 · Flagship Constellation (Tier 1)
            </div>
            <h2 className="section-h2 font-display font-semibold text-[#F2F4F8] max-w-2xl">
              Autonomous Systems Built for Real Reliability
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A0A8B8] max-w-[44ch] leading-relaxed">
            Hover any card to illuminate its corresponding node inside the 3D Orchestration Core.
            Click to inspect architecture flow, metrics, and an interactive Agent Trace Replay.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FLAGSHIP_PROJECTS.map((project) => {
            const accent = ACCENT_CLASSES[project.accent];
            const isHovered = hoveredProjectId === project.id;

            return (
              <GlassCard
                key={project.id}
                accent={project.accent}
                interactive
                onMouseEnter={() => setHoveredProjectId(project.id)}
                onMouseLeave={() => setHoveredProjectId(null)}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className={`p-6 flex flex-col justify-between transition-all duration-200 ${
                  isHovered ? 'ring-1 ' + accent.ring : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-full border text-[10px] font-mono ${accent.badge}`}
                      >
                        {project.code}
                      </span>
                      <span className="font-mono text-[10px] text-[#646E82]">{project.status}</span>
                    </div>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open ${project.title} on GitHub`}
                      className="p-1.5 rounded-full border border-white/8 text-[#646E82] hover:text-[#F2F4F8] hover:border-white/25 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#F2F4F8] flex items-center justify-between gap-2">
                    <span>{project.title}</span>
                    <ArrowUpRight className={`w-4 h-4 shrink-0 ${accent.text}`} />
                  </h3>
                  <p className="text-xs font-mono text-[#646E82] mt-1">{project.subtitle}</p>
                  <p className="text-sm text-[#A0A8B8] leading-relaxed mt-3">{project.summary}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/8">
                  {/* Compact metrics */}
                  <div className="grid grid-cols-3 gap-2 mb-3.5">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="min-w-0">
                        <div className="font-mono text-[9px] uppercase text-[#646E82] truncate">
                          {m.label}
                        </div>
                        <div className="font-mono text-[11px] font-medium text-[#F2F4F8] tabular-nums truncate">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.categories.slice(0, 2).map((cat) => (
                        <span
                          key={cat}
                          className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/8 text-[10px] font-mono text-[#A0A8B8]"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                    <span className={`inline-flex items-center gap-1 text-[11px] font-mono ${accent.text}`}>
                      <PlayCircle className="w-3.5 h-3.5" />
                      <span>Inspect</span>
                    </span>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
