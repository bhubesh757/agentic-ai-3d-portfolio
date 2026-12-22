import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Layers, ShieldCheck } from 'lucide-react';
import { PROFILE, PROOF_METRICS } from '../../data/portfolio';
import { ACCENT_CLASSES } from '../ui/GlassCard';

export function HeroSection() {
  return (
    <section
      id="hero"
      data-chapter="0"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl my-auto">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full obsidian-panel border-[#10E8A0]/30 mb-7"
        >
          <span className="w-2 h-2 rounded-full bg-[#10E8A0] animate-pulse-signal" />
          <span className="font-mono-label text-[10px] sm:text-[11px] text-[#10E8A0]">
            {PROFILE.availability}
          </span>
          <span className="hidden sm:inline text-[#646E82] text-xs">·</span>
          <span className="hidden sm:inline font-mono text-[10px] text-[#A0A8B8]">
            {PROFILE.location}
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06 }}
          className="hero-headline font-display font-semibold text-[#F2F4F8] max-w-4xl"
        >
          I Build Autonomous AI Agents You Can{' '}
          <span className="text-[#10E8A0]">Actually Ship</span> to Production.
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="mt-6 text-base sm:text-lg font-light text-[#A0A8B8] leading-relaxed max-w-[60ch]"
        >
          {PROFILE.subheadline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="mt-8 flex flex-wrap items-center gap-3.5"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#10E8A0] text-[#07080A] font-semibold text-sm hover:bg-[#34F2B2] transition-colors shadow-[0_0_24px_rgba(16,232,160,0.22)]"
          >
            <span>Start an Agent Build</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href="#flagship"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full obsidian-panel border-white/15 text-[#F2F4F8] font-medium text-sm hover:border-[#38BDF8]/50 transition-colors"
          >
            <Layers className="w-4 h-4 text-[#38BDF8]" />
            <span>Explore Systems</span>
          </a>
          <a
            href="#safety"
            className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-mono text-[#A0A8B8] hover:text-[#F59E0B] transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
            <span>Live Guardrail Demo</span>
          </a>
        </motion.div>

        {/* Proof Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
        >
          {PROOF_METRICS.map((m) => (
            <div
              key={`${m.detail}-${m.value}`}
              className="obsidian-panel rounded-xl px-3.5 py-3 border-white/8 hover:border-white/18 transition-colors"
            >
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${ACCENT_CLASSES[m.accent].dot}`} />
                <span className="font-display font-semibold text-base sm:text-lg text-[#F2F4F8] tabular-nums">
                  {m.value}
                </span>
              </div>
              <div className="font-mono text-[10px] text-[#A0A8B8] mt-1">{m.label}</div>
              <div className="text-[10px] text-[#646E82] truncate">{m.detail}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="mx-auto w-full max-w-6xl pt-10 flex items-center justify-between text-[#646E82]">
        <a
          href="#services"
          className="inline-flex items-center gap-2 font-mono-label text-[10px] hover:text-[#10E8A0] transition-colors"
        >
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          <span>Scroll to inspect orchestration core</span>
        </a>
        <div className="hidden sm:flex items-center gap-3 font-mono text-[10px]">
          <span>CH 01 / 06</span>
          <span className="text-white/15">|</span>
          <span>OBSIDIAN CONTROL ROOM</span>
        </div>
      </div>
    </section>
  );
}
