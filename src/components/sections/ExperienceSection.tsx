import { Briefcase, MapPin } from 'lucide-react';
import { EXPERIENCE, PROCESS_STEPS, SKILL_GROUPS } from '../../data/portfolio';
import { ACCENT_CLASSES, GlassCard } from '../ui/GlassCard';

export function ExperienceSection() {
  return (
    <section
      id="about"
      data-chapter="4"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-20">
        {/* Experience & Delivery Process */}
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Timeline */}
          <div className="lg:col-span-6">
            <div className="font-mono-label text-[#10E8A0] mb-3">Experience</div>
            <h2 className="section-h2 font-display font-semibold text-[#F2F4F8] mb-8">
              Enterprise Roots, Builder Mindset
            </h2>

            <div className="space-y-4">
              {EXPERIENCE.map((item) => (
                <GlassCard key={item.company} className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-display font-semibold text-lg text-[#F2F4F8] flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-[#10E8A0]" />
                        <span>{item.company}</span>
                      </h3>
                      <div className="text-sm text-[#A0A8B8] mt-0.5">{item.role}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-[10px] text-[#10E8A0]">{item.period}</div>
                      <div className="inline-flex items-center gap-1 font-mono text-[10px] text-[#646E82] mt-0.5">
                        <MapPin className="w-2.5 h-2.5" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>
                  <ul className="space-y-1.5 text-sm text-[#A0A8B8] leading-relaxed list-disc pl-4">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-white/8">
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-white/[0.04] text-[10px] font-mono text-[#A0A8B8]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* 4-Step Delivery Process */}
          <div className="lg:col-span-6">
            <div className="font-mono-label text-[#38BDF8] mb-3">How We Ship</div>
            <h2 className="section-h2 font-display font-semibold text-[#F2F4F8] mb-8">
              4-Step Delivery Process
            </h2>

            <div className="space-y-3">
              {PROCESS_STEPS.map((p) => (
                <GlassCard key={p.step} accent="cyan" className="p-5 flex gap-4">
                  <div className="font-mono text-lg font-semibold text-[#38BDF8] tabular-nums shrink-0">
                    {p.step}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display font-semibold text-base text-[#F2F4F8]">
                        {p.title}
                      </h3>
                      <span className="px-2 py-0.5 rounded-full border border-white/10 font-mono text-[10px] text-[#646E82]">
                        {p.duration}
                      </span>
                    </div>
                    <p className="text-sm text-[#A0A8B8] leading-relaxed mt-1.5">
                      {p.description}
                    </p>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>

        {/* Tech Stack Matrix */}
        <div>
          <div className="font-mono-label text-[#646E82] mb-3">Tech Stack Matrix</div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SKILL_GROUPS.map((group) => {
              const accent = ACCENT_CLASSES[group.accent];
              return (
                <GlassCard key={group.group} accent={group.accent} className="p-5">
                  <div className="flex items-center gap-2 mb-3.5">
                    <span className={`w-2 h-2 rounded-full ${accent.dot}`} />
                    <h3 className="font-display font-semibold text-sm text-[#F2F4F8]">
                      {group.group}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-2 py-1 rounded-md border border-white/8 bg-[#07080A] text-[11px] font-mono text-[#CBD2DF]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
