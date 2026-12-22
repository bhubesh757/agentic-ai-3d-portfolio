import { create } from 'zustand';
import type { FlagshipProject } from '../data/portfolio';

export type SafetyMode = 'idle' | 'allow' | 'confirm' | 'block';

interface PortfolioState {
  is3DEnabled: boolean;
  set3DEnabled: (enabled: boolean) => void;
  toggle3D: () => void;

  activeChapter: number;
  setActiveChapter: (chapter: number) => void;

  hoveredProjectId: string | null;
  setHoveredProjectId: (id: string | null) => void;

  hoveredCluster: 'agents' | 'rag' | 'mcp' | 'safety' | null;
  setHoveredCluster: (cluster: 'agents' | 'rag' | 'mcp' | 'safety' | null) => void;

  selectedProject: FlagshipProject | null;
  setSelectedProject: (project: FlagshipProject | null) => void;

  safetyMode: SafetyMode;
  setSafetyMode: (mode: SafetyMode) => void;

  contactPulseTimestamp: number;
  triggerContactPulse: () => void;

  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  toggleCommandPalette: () => void;

  ragAssistantOpen: boolean;
  setRagAssistantOpen: (open: boolean) => void;

  prefilledBrief: string;
  setPrefilledBrief: (brief: string) => void;

  archiveFilterRequest: string | null;
  setArchiveFilterRequest: (filter: string | null) => void;
}

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const usePortfolioStore = create<PortfolioState>((set) => ({
  is3DEnabled: !prefersReducedMotion,
  set3DEnabled: (enabled) => set({ is3DEnabled: enabled }),
  toggle3D: () => set((s) => ({ is3DEnabled: !s.is3DEnabled })),

  activeChapter: 0,
  setActiveChapter: (chapter) => set({ activeChapter: chapter }),

  hoveredProjectId: null,
  setHoveredProjectId: (id) => set({ hoveredProjectId: id }),

  hoveredCluster: null,
  setHoveredCluster: (cluster) => set({ hoveredCluster: cluster }),

  selectedProject: null,
  setSelectedProject: (project) => set({ selectedProject: project }),

  safetyMode: 'idle',
  setSafetyMode: (mode) => set({ safetyMode: mode }),

  contactPulseTimestamp: 0,
  triggerContactPulse: () => set({ contactPulseTimestamp: Date.now() }),

  commandPaletteOpen: false,
  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
  toggleCommandPalette: () => set((s) => ({ commandPaletteOpen: !s.commandPaletteOpen })),

  ragAssistantOpen: false,
  setRagAssistantOpen: (open) => set({ ragAssistantOpen: open }),

  prefilledBrief: '',
  setPrefilledBrief: (brief) => set({ prefilledBrief: brief }),

  archiveFilterRequest: null,
  setArchiveFilterRequest: (filter) => set({ archiveFilterRequest: filter }),
}));
