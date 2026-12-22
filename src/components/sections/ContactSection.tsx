import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
  Sliders,
} from 'lucide-react';
import { ENGAGEMENT_TIERS, FAQ_ITEMS, PROFILE } from '../../data/portfolio';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { ACCENT_CLASSES, GlassCard } from '../ui/GlassCard';

const NEED_OPTIONS = [
  { id: 'audit', label: 'Audit / Fix Flaky Agent or RAG' },
  { id: 'mvp', label: 'Single Production Agent / RAG MVP' },
  { id: 'platform', label: 'Multi-Agent Platform + MCP' },
  { id: 'retainer', label: 'Ongoing Fractional Engineer' },
] as const;

const GUARDRAIL_OPTIONS = [
  { id: 'standard', label: 'Standard (Citations + Evals)' },
  { id: 'strict', label: 'Strict (HITL + PII + Audit Log)' },
  { id: 'enterprise', label: 'Enterprise (K8s + Sandbox + SSO)' },
] as const;

const TIMELINE_OPTIONS = [
  { id: 'sprint', label: 'ASAP (1 week)' },
  { id: 'month', label: '2–4 weeks' },
  { id: 'quarter', label: '4–8+ weeks' },
] as const;

export function ContactSection() {
  const { triggerContactPulse, prefilledBrief, setPrefilledBrief } = usePortfolioStore();

  const [need, setNeed] = useState<string>('mvp');
  const [guardrail, setGuardrail] = useState<string>('strict');
  const [timeline, setTimeline] = useState<string>('month');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledBrief) {
      setBrief(prefilledBrief);
      setPrefilledBrief('');
      triggerContactPulse();
    }
  }, [prefilledBrief, setPrefilledBrief, triggerContactPulse]);

  const recommendedTier = useMemo(() => {
    if (need === 'audit' || timeline === 'sprint') return ENGAGEMENT_TIERS[0];
    if (need === 'retainer') return ENGAGEMENT_TIERS[3];
    if (need === 'platform' || guardrail === 'enterprise' || timeline === 'quarter') {
      return ENGAGEMENT_TIERS[2];
    }
    return ENGAGEMENT_TIERS[1];
  }, [guardrail, need, timeline]);

  const estimatedBrief = `Scope Estimate: ${recommendedTier.name} (${recommendedTier.timeline})
Goal: ${NEED_OPTIONS.find((n) => n.id === need)?.label}
Guardrail Level: ${GUARDRAIL_OPTIONS.find((g) => g.id === guardrail)?.label}
Timeline: ${TIMELINE_OPTIONS.find((t) => t.id === timeline)?.label}`;

  const handleApplyEstimate = () => {
    setBrief((prev) => (prev.trim() ? `${prev.trim()}\n\n${estimatedBrief}` : estimatedBrief));
    triggerContactPulse();
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `AI Agent Build Inquiry — ${name || recommendedTier.name}`,
  )}&body=${encodeURIComponent(
    `From: ${name || 'Prospective Client'} (${email || 'no-email-provided'})\n\n${brief || estimatedBrief}`,
  )}`;

  return (
    <section
      id="contact"
      data-chapter="5"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-mono-label text-[#10E8A0] mb-3">
              06 · Engagement Models & Signal Beacon
            </div>
            <h2 className="section-h2 font-display font-semibold text-[#F2F4F8] max-w-2xl">
              Let’s Ship Your Next Production AI Agent
            </h2>
          </div>
          <p className="text-sm text-[#A0A8B8] max-w-[44ch] leading-relaxed">
            Pricing is customizable in <span className="font-mono text-[#F2F4F8]">src/data/portfolio.ts</span>{' '}
            to match India, US, or EU engagements. Type in the brief below to pulse the 3D Signal Beacon.
          </p>
        </div>

        {/* 4 Engagement Tiers */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ENGAGEMENT_TIERS.map((tier) => {
            const accent = ACCENT_CLASSES[tier.accent];
            const isRecommended = recommendedTier.id === tier.id;

            return (
              <GlassCard
                key={tier.id}
                accent={tier.accent}
                className={`p-5 flex flex-col justify-between transition-all ${
                  isRecommended ? `ring-1 ${accent.ring} border-white/25` : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`font-mono text-[10px] ${accent.text}`}>{tier.code}</span>
                    {isRecommended && (
                      <span className={`px-2 py-0.5 rounded-full border text-[9px] font-mono ${accent.badge}`}>
                        MATCH
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-semibold text-base text-[#F2F4F8]">
                    {tier.name}
                  </h3>
                  <p className="text-xs text-[#A0A8B8] mt-1.5 leading-relaxed">{tier.bestFor}</p>

                  <div className="mt-4 pt-3 border-t border-white/8 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[#F2F4F8] tabular-nums">{tier.timeline}</span>
                    <span className="text-[#646E82]">{tier.positioning}</span>
                  </div>
                  <div className="text-[10px] font-mono text-[#646E82] mt-1">{tier.rateNote}</div>
                </div>

                <ul className="mt-4 space-y-1.5">
                  {tier.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs text-[#CBD2DF]">
                      <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${accent.text}`} />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            );
          })}
        </div>

        {/* Interactive Scope Estimator + Reactive Contact Form */}
        <div className="grid lg:grid-cols-12 gap-5">
          {/* Estimator */}
          <GlassCard accent="cyan" className="lg:col-span-5 p-6 space-y-5">
            <div className="flex items-center gap-2 font-mono text-xs text-[#38BDF8]">
              <Sliders className="w-4 h-4" />
              <span>Interactive Scope Estimator</span>
            </div>

            <div className="space-y-4">
              <div>
                <div className="font-mono-label text-[10px] text-[#646E82] mb-2">
                  1 · What do you need?
                </div>
                <div className="flex flex-col gap-1.5">
                  {NEED_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setNeed(opt.id)}
                      className={`px-3 py-2 rounded-xl border text-left text-xs transition-colors ${
                        need === opt.id
                          ? 'border-[#10E8A0]/50 bg-[#10E8A0]/12 text-[#F2F4F8]'
                          : 'border-white/8 bg-[#07080A] text-[#A0A8B8] hover:border-white/20'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono-label text-[10px] text-[#646E82] mb-2">
                  2 · Guardrail & Infra Level
                </div>
                <div className="grid gap-1.5">
                  {GUARDRAIL_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setGuardrail(opt.id)}
                      className={`px-3 py-2 rounded-xl border text-left text-xs transition-colors ${
                        guardrail === opt.id
                          ? 'border-[#38BDF8]/50 bg-[#38BDF8]/12 text-[#F2F4F8]'
                          : 'border-white/8 bg-[#07080A] text-[#A0A8B8] hover:border-white/20'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono-label text-[10px] text-[#646E82] mb-2">
                  3 · Target Timeline
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {TIMELINE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTimeline(opt.id)}
                      className={`px-2 py-2 rounded-xl border text-center text-[11px] font-mono transition-colors ${
                        timeline === opt.id
                          ? 'border-[#F59E0B]/50 bg-[#F59E0B]/12 text-[#F2F4F8]'
                          : 'border-white/8 bg-[#07080A] text-[#A0A8B8] hover:border-white/20'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#07080A] p-4">
              <div className="font-mono text-[10px] text-[#646E82]">SUGGESTED ENGAGEMENT</div>
              <div className="font-display font-semibold text-base text-[#10E8A0] mt-0.5">
                {recommendedTier.name} · {recommendedTier.timeline}
              </div>
              <button
                type="button"
                onClick={handleApplyEstimate}
                className="mt-3 w-full py-2 rounded-full border border-[#10E8A0]/40 bg-[#10E8A0]/10 text-[#10E8A0] text-xs font-mono hover:bg-[#10E8A0]/20 transition-colors"
              >
                Pre-fill Brief Form →
              </button>
            </div>
          </GlassCard>

          {/* Reactive Contact Form */}
          <GlassCard accent="signal" className="lg:col-span-7 p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="font-mono text-xs text-[#10E8A0] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#10E8A0] animate-pulse-signal" />
                  <span>Signal Beacon Form</span>
                </div>
                <span className="font-mono text-[10px] text-[#646E82]">
                  Static-ready · Opens Mail Client
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="font-mono-label text-[10px] text-[#646E82]">Name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      triggerContactPulse();
                    }}
                    placeholder="Alex Rivera"
                    className="mt-1.5 w-full rounded-xl bg-[#07080A] border border-white/10 px-3.5 py-2.5 text-sm text-[#F2F4F8] placeholder:text-[#646E82] outline-none focus:border-[#10E8A0]/50"
                  />
                </label>
                <label className="block">
                  <span className="font-mono-label text-[10px] text-[#646E82]">Work Email</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      triggerContactPulse();
                    }}
                    placeholder="alex@company.com"
                    className="mt-1.5 w-full rounded-xl bg-[#07080A] border border-white/10 px-3.5 py-2.5 text-sm text-[#F2F4F8] placeholder:text-[#646E82] outline-none focus:border-[#10E8A0]/50"
                  />
                </label>
              </div>

              <label className="block">
                <span className="font-mono-label text-[10px] text-[#646E82]">
                  Project Brief & Goals
                </span>
                <textarea
                  rows={5}
                  value={brief}
                  onChange={(e) => {
                    setBrief(e.target.value);
                    triggerContactPulse();
                  }}
                  placeholder="Describe the workflow you want automated, tools/APIs involved, and any compliance or HITL requirements..."
                  className="mt-1.5 w-full rounded-xl bg-[#07080A] border border-white/10 px-3.5 py-2.5 text-sm text-[#F2F4F8] placeholder:text-[#646E82] outline-none focus:border-[#10E8A0]/50 resize-none"
                />
              </label>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#10E8A0] text-[#07080A] font-semibold text-sm hover:bg-[#34F2B2] transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Project Brief</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/12 text-xs font-mono text-[#F2F4F8] hover:bg-white/6 transition-colors"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#10E8A0]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copied ? 'Copied Email!' : PROFILE.email}</span>
                </button>
              </div>
            </div>

            {/* Direct links */}
            <div className="pt-4 border-t border-white/8 flex flex-wrap items-center gap-4 text-xs text-[#A0A8B8]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#10E8A0] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#10E8A0] transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub (@bhubesh757)</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </GlassCard>
        </div>

        {/* FAQ */}
        <div>
          <div className="font-mono-label text-[#646E82] mb-4">Quick FAQ</div>
          <div className="grid sm:grid-cols-2 gap-3">
            {FAQ_ITEMS.map((item) => (
              <div key={item.q} className="obsidian-panel rounded-xl p-5">
                <h3 className="font-display font-semibold text-sm text-[#F2F4F8]">{item.q}</h3>
                <p className="text-xs text-[#A0A8B8] leading-relaxed mt-2">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
