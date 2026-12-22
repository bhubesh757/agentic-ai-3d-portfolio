import { Suspense, lazy, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { SceneErrorBoundary } from './components/three/SceneErrorBoundary';
import { FloatingNav } from './components/ui/FloatingNav';
import { CommandPalette } from './components/ui/CommandPalette';
import { CaseStudyDrawer } from './components/ui/CaseStudyDrawer';
import { RagAssistant } from './components/ui/RagAssistant';
import { HeroSection } from './components/sections/HeroSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { FlagshipSection } from './components/sections/FlagshipSection';
import { SafetyLabSection } from './components/sections/SafetyLabSection';
import { WorksArchiveSection } from './components/sections/WorksArchiveSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/sections/Footer';
import { usePortfolioStore } from './store/usePortfolioStore';

const AgentCoreScene = lazy(() => import('./components/three/AgentCoreScene'));

export function App() {
  const { is3DEnabled, set3DEnabled, setActiveChapter } = usePortfolioStore();
  const [mountCanvas, setMountCanvas] = useState(false);

  // Lazy-mount WebGL canvas after first paint so hero typography renders immediately
  useEffect(() => {
    const id = requestAnimationFrame(() => setMountCanvas(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Smooth scrolling via Lenis (disabled when user prefers reduced motion)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Sync active scroll chapter (0–5) to the 3D camera rig & navbar indicator
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('section[data-chapter]'));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let best: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (!best || entry.intersectionRatio > best.intersectionRatio) {
            best = entry;
          }
        }
        if (best) {
          const ch = Number(best.target.getAttribute('data-chapter'));
          if (!Number.isNaN(ch)) setActiveChapter(ch);
        }
      },
      { threshold: [0.18, 0.4, 0.65], rootMargin: '-12% 0px -18% 0px' },
    );

    for (const s of sections) observer.observe(s);
    return () => observer.disconnect();
  }, [setActiveChapter]);

  return (
    <div className="relative min-h-screen bg-[#07080A] text-[#F2F4F8]">
      {/* Architectural 48px background grid + subtle film grain */}
      <div className="fixed inset-0 z-0 pointer-events-none arch-grid-overlay" />
      <div className="fixed inset-0 z-[1] pointer-events-none film-grain" />

      {/* Lazy-loaded 3D Agent Orchestration Core */}
      {is3DEnabled && mountCanvas && (
        <SceneErrorBoundary onError={() => set3DEnabled(false)}>
          <Suspense fallback={null}>
            <AgentCoreScene />
          </Suspense>
        </SceneErrorBoundary>
      )}

      {/* Fast-Read fallback ambient gradient when 3D is off */}
      {!is3DEnabled && (
        <div
          className="fixed inset-0 z-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 50% at 65% 22%, rgba(16,232,160,0.08) 0%, transparent 65%), radial-gradient(ellipse 55% 45% at 25% 65%, rgba(56,189,248,0.06) 0%, transparent 65%)',
          }}
        />
      )}

      <FloatingNav />

      <main className="relative z-10">
        <HeroSection />
        <ServicesSection />
        <FlagshipSection />
        <SafetyLabSection />
        <WorksArchiveSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      <Footer />

      {/* Overlays */}
      <CaseStudyDrawer />
      <CommandPalette />
      <RagAssistant />
    </div>
  );
}

export default App;
