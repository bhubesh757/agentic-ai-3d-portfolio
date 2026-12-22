import { Bot, Chrome, Cloud, Database, Plug, ShieldAlert, Check } from 'lucide-react';
import { SERVICES } from '../../data/portfolio';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { ACCENT_CLASSES, GlassCard } from '../ui/GlassCard';

const ICONS: Record<string, typeof Bot> = {
  'multi-agent': Bot,
  'production-rag': Database,
  'mcp-servers': Plug,
  'ai-safety': ShieldAlert,
  'browser-copilots': Chrome,
  'agentops-sre': Cloud,
};

export function ServicesSection() {
  const setHoveredCluster = usePortfolioStore((s) => s.setHoveredCluster);

  return (
    <section
      id="services"
      data-chapter="1"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="font-mono-label text-[#10E8A0] mb-3">
              02 · Capabilities & Services
            </div>
            <h2 className="section-h2 font-display font-semibold text-[#F2F4F8] max-w-2xl">
              What We Can Build Together
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A0A8B8] max-w-[46ch] leading-relaxed">
            Six production-tested pillars covering the full agent lifecycle—from RAG retrieval and
            MCP connectors to guardrails, browser copilots, and Kubernetes SRE.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.id] ?? Bot;
            const accent = ACCENT_CLASSES[service.accent];

            return (
              <GlassCard
                key={service.id}
                accent={service.accent}
                interactive
                onMouseEnter={() => setHoveredCluster(service.clusterId)}
                onMouseLeave={() => setHoveredCluster(null)}
                className="p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className={`w-10 h-10 rounded-xl border border-white/10 bg-[#07080A] flex items-center justify-center ${accent.text}`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-[10px] text-[#646E82] tabular-nums">
                      {service.number} / {service.shortTag}
                    </span>
                  </div>

                  <h3 className="section-h3 font-display font-semibold text-[#F2F4F8] group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#A0A8B8] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-5 pt-4 border-t border-white/8 space-y-1.5">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-xs text-[#CBD2DF]">
                      <Check className={`w-3.5 h-3.5 shrink-0 ${accent.text}`} />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
