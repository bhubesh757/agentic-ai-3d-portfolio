import { useState } from 'react';
import { Box, Command, Menu, X, ArrowUpRight, Zap } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { usePortfolioStore } from '../../store/usePortfolioStore';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Flagship', href: '#flagship' },
  { label: 'Safety', href: '#safety' },
  { label: 'All Work', href: '#archive' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function FloatingNav() {
  const { is3DEnabled, toggle3D, toggleCommandPalette, activeChapter } = usePortfolioStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <nav
          aria-label="Primary navigation"
          className="obsidian-panel rounded-full px-3 py-2 flex items-center justify-between gap-2 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
        >
          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 pl-2 pr-3 py-1 rounded-full hover:bg-white/5 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-[#10E8A0] animate-pulse-signal" />
            <span className="font-display font-semibold tracking-tight text-sm text-[#F2F4F8]">
              {PROFILE.brand}
            </span>
            <span className="hidden sm:inline font-mono text-[10px] text-[#646E82] tabular-nums">
              0{activeChapter + 1}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="px-3 py-1.5 rounded-full text-xs font-medium text-[#A0A8B8] hover:text-[#F2F4F8] hover:bg-white/6 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggle3D}
              aria-pressed={is3DEnabled}
              title={is3DEnabled ? 'Switch to Fast-Read mode' : 'Switch to 3D Studio mode'}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-[11px] font-mono transition-colors ${
                is3DEnabled
                  ? 'border-[#10E8A0]/35 bg-[#10E8A0]/10 text-[#10E8A0]'
                  : 'border-white/10 bg-white/5 text-[#A0A8B8] hover:text-[#F2F4F8]'
              }`}
            >
              {is3DEnabled ? <Box className="w-3.5 h-3.5" /> : <Zap className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{is3DEnabled ? '3D: ON' : 'Fast-Read'}</span>
            </button>

            <button
              type="button"
              onClick={toggleCommandPalette}
              aria-label="Open command palette"
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-[11px] font-mono text-[#A0A8B8] hover:text-[#F2F4F8] hover:border-white/20 transition-colors"
            >
              <Command className="w-3 h-3" />
              <span>K</span>
            </button>

            <a
              href="#contact"
              className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#10E8A0] text-[#07080A] font-medium text-xs hover:bg-[#34F2B2] transition-colors"
            >
              <span>Start a Build</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-full border border-white/10 text-[#F2F4F8] hover:bg-white/10 transition-colors"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden mt-2 obsidian-panel-solid rounded-2xl p-3 flex flex-col gap-1 shadow-2xl">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm text-[#A0A8B8] hover:text-[#F2F4F8] hover:bg-white/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 mt-1 border-t border-white/8 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  toggleCommandPalette();
                }}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-white/10 text-xs font-mono text-[#A0A8B8]"
              >
                <Command className="w-3.5 h-3.5" />
                <span>Quick Jump</span>
              </button>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#10E8A0] text-[#07080A] font-medium text-xs"
              >
                <span>Start a Build</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
