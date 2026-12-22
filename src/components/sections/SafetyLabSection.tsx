import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  Lock,
  Power,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { SAFETY_SCENARIOS, type SafetyScenario } from '../../data/portfolio';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { GlassCard } from '../ui/GlassCard';

const SAFETY_PILLARS = [
  { icon: ShieldCheck, title: 'Prompt-Injection Fencing', desc: 'Untrusted OCR, web, and email inputs isolated inside strict delimiters.' },
  { icon: Lock, title: 'PII & Secret Redaction', desc: 'Keys, tokens, emails, and sensitive payloads scrubbed before logging or LLM calls.' },
  { icon: AlertTriangle, title: 'Fabrication Guards', desc: 'Bounded rewrite loops and citation verification reject invented claims.' },
  { icon: Power, title: 'Instant Kill Switch', desc: 'Hardware/key triggers (like Esc-Esc in AntiDive) halt runaway agent loops.' },
  { icon: FileText, title: 'Append-Only Audit Logs', desc: 'Every tool invocation, policy verdict, and human approval stored immutably.' },
];

export function SafetyLabSection() {
  const { setSafetyMode } = usePortfolioStore();
  const [selected, setSelected] = useState<SafetyScenario>(SAFETY_SCENARIOS[1]);
  const [hasTriggered, setHasTriggered] = useState(false);

  const runScenario = (scenario: SafetyScenario) => {
    setSelected(scenario);
    setHasTriggered(true);
    if (scenario.decision === 'BLOCK') setSafetyMode('block');
    else if (scenario.decision === 'CONFIRM') setSafetyMode('confirm');
    else setSafetyMode('allow');
  };

  const resetGate = () => {
    setHasTriggered(false);
    setSafetyMode('idle');
  };

  const statusColor =
    selected.decision === 'BLOCK'
      ? 'border-[#F43F5E]/45 bg-[#F43F5E]/10 text-[#F43F5E]'
      : selected.decision === 'CONFIRM'
        ? 'border-[#F59E0B]/45 bg-[#F59E0B]/10 text-[#F59E0B]'
        : 'border-[#10E8A0]/45 bg-[#10E8A0]/10 text-[#10E8A0]';

  return (
    <section
      id="safety"
      data-chapter="3"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="font-mono-label text-[#F59E0B] mb-3">
              04 · Safety & Reliability Shield
            </div>
            <h2 className="section-h2 font-display font-semibold text-[#F2F4F8] max-w-2xl">
              Autonomy With Deterministic Guardrails
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A0A8B8] max-w-[46ch] leading-relaxed">
            Test the live <span className="font-mono text-[#F59E0B]">SafetyGate</span> simulation
            below—watch the amber HITL ring around the 3D Orchestration Core lock when a dangerous
            action is intercepted.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-5">
          {/* Interactive Lab */}
          <GlassCard accent="amber" className="lg:col-span-7 p-6 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs text-[#F2F4F8]">
                <Terminal className="w-4 h-4 text-[#F59E0B]" />
                <span>safetygate.eval() — Interactive Sandbox</span>
              </div>
              {hasTriggered && (
                <button
                  type="button"
                  onClick={resetGate}
                  className="text-[11px] font-mono text-[#646E82] hover:text-[#F2F4F8] underline underline-offset-4"
                >
                  Reset 3D Ring
                </button>
              )}
            </div>

            {/* Scenario buttons */}
            <div className="grid sm:grid-cols-3 gap-2.5">
              {SAFETY_SCENARIOS.map((sc) => {
                const isActive = selected.id === sc.id;
                const badgeClass =
                  sc.decision === 'BLOCK'
                    ? 'hover:border-[#F43F5E]/50'
                    : sc.decision === 'CONFIRM'
                      ? 'hover:border-[#F59E0B]/50'
                      : 'hover:border-[#10E8A0]/50';

                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => runScenario(sc)}
                    className={`rounded-xl border p-3 text-left transition-all ${badgeClass} ${
                      isActive
                        ? 'border-white/25 bg-white/[0.06]'
                        : 'border-white/8 bg-[#07080A]'
                    }`}
                  >
                    <div className="font-mono text-[9px] uppercase tracking-wider text-[#646E82]">
                      RISK: {sc.risk}
                    </div>
                    <div className="text-xs font-medium text-[#F2F4F8] mt-1">{sc.label}</div>
                  </button>
                );
              })}
            </div>

            {/* Verdict Terminal */}
            <div className="rounded-xl border border-white/10 bg-[#07080A] p-4 font-mono text-xs space-y-3">
              <div>
                <div className="text-[10px] text-[#646E82] mb-1">PROPOSED TOOL CALL</div>
                <div className="text-[#38BDF8] break-all">{selected.toolCall}</div>
              </div>
              <div className="text-[11px] text-[#A0A8B8]">{selected.payload}</div>

              <div className="pt-3 border-t border-white/8 flex flex-wrap items-center justify-between gap-2">
                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-semibold ${statusColor}`}>
                  {selected.decision === 'BLOCK' ? (
                    <ShieldAlert className="w-3.5 h-3.5" />
                  ) : selected.decision === 'CONFIRM' ? (
                    <AlertTriangle className="w-3.5 h-3.5" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  )}
                  <span>VERDICT: {selected.decision}</span>
                </div>
                <span className="text-[10px] text-[#646E82]">
                  {selected.gateRule} · {selected.auditId}
                </span>
              </div>

              <p className="text-[11px] text-[#CBD2DF] leading-relaxed font-sans">
                {selected.explanation}
              </p>
            </div>
          </GlassCard>

          {/* 5 Safety Pillars */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {SAFETY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="obsidian-panel rounded-xl px-4 py-3.5 flex items-start gap-3.5 hover:border-[#F59E0B]/35 transition-colors"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#F59E0B]/10 border border-[#F59E0B]/25 flex items-center justify-center text-[#F59E0B] shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-sm text-[#F2F4F8]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#A0A8B8] leading-relaxed mt-0.5">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
