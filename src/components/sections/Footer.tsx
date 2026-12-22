import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/8 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#646E82]">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#10E8A0]" />
          <span className="font-display font-medium text-[#F2F4F8]">{PROFILE.name}</span>
          <span>·</span>
          <span className="font-mono">Agentic AI Studio · {new Date().getFullYear()}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-[11px]">
          <a
            href={PROFILE.currentPortfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#F2F4F8] transition-colors"
          >
            <span>Previous Portfolio</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#10E8A0] transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#38BDF8] transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
