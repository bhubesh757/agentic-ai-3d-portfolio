import type { HTMLAttributes, ReactNode } from 'react';
import type { AccentColor } from '../../data/portfolio';

export const ACCENT_CLASSES: Record<
  AccentColor,
  {
    text: string;
    borderHover: string;
    dot: string;
    badge: string;
    ring: string;
  }
> = {
  signal: {
    text: 'text-[#10E8A0]',
    borderHover: 'hover:border-[#10E8A0]/45',
    dot: 'bg-[#10E8A0]',
    badge: 'border-[#10E8A0]/30 bg-[#10E8A0]/10 text-[#10E8A0]',
    ring: 'ring-[#10E8A0]/35',
  },
  cyan: {
    text: 'text-[#38BDF8]',
    borderHover: 'hover:border-[#38BDF8]/45',
    dot: 'bg-[#38BDF8]',
    badge: 'border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]',
    ring: 'ring-[#38BDF8]/35',
  },
  amber: {
    text: 'text-[#F59E0B]',
    borderHover: 'hover:border-[#F59E0B]/45',
    dot: 'bg-[#F59E0B]',
    badge: 'border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[#F59E0B]',
    ring: 'ring-[#F59E0B]/35',
  },
  danger: {
    text: 'text-[#F43F5E]',
    borderHover: 'hover:border-[#F43F5E]/45',
    dot: 'bg-[#F43F5E]',
    badge: 'border-[#F43F5E]/30 bg-[#F43F5E]/10 text-[#F43F5E]',
    ring: 'ring-[#F43F5E]/35',
  },
};

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  accent?: AccentColor;
  interactive?: boolean;
}

export function GlassCard({
  children,
  accent = 'signal',
  interactive = false,
  className = '',
  ...rest
}: GlassCardProps) {
  return (
    <div
      className={`obsidian-panel rounded-2xl transition-colors duration-200 ${
        interactive ? `${ACCENT_CLASSES[accent].borderHover} cursor-pointer` : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
