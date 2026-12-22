import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Github,
  Lock,
  Search,
} from 'lucide-react';
import {
  APPLIED_WORKS,
  ARCHIVE_REPOS,
  ENTERPRISE_WORKS,
  PRIVATE_WORKS,
  type ArchiveCategory,
  type TierWork,
} from '../../data/portfolio';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { GlassCard } from '../ui/GlassCard';

type MainTab = 'enterprise' | 'applied' | 'private';

const ARCHIVE_CATS: Array<'All' | ArchiveCategory> = [
  'All',
  'GenAI & ML',
  'Data & CV',
  'Full-Stack & APIs',
  'Mobile & Web',
];

function WorkCard({ work }: { work: TierWork }) {
  return (
    <GlassCard
      accent={work.visibility === 'private' ? 'amber' : work.visibility === 'enterprise' ? 'signal' : 'cyan'}
      className="p-5 flex flex-col justify-between hover:border-white/20 transition-colors"
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#646E82]">
            {work.category}
          </span>
          {work.impact ? (
            <span className="px-2 py-0.5 rounded-full border border-[#10E8A0]/35 bg-[#10E8A0]/10 font-mono text-[10px] text-[#10E8A0] tabular-nums shrink-0">
              {work.impact}
            </span>
          ) : work.visibility === 'private' ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 font-mono text-[10px] text-[#F59E0B] shrink-0">
              <Lock className="w-2.5 h-2.5" />
              <span>Private</span>
            </span>
          ) : work.github ? (
            <a
              href={work.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${work.title} repository`}
              className="text-[#646E82] hover:text-[#F2F4F8] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          ) : null}
        </div>

        <h3 className="font-display font-semibold text-base text-[#F2F4F8]">{work.title}</h3>
        <p className="text-xs text-[#A0A8B8] leading-relaxed mt-2">{work.description}</p>
      </div>

      <div className="mt-4 pt-3 border-t border-white/8 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {work.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded bg-white/[0.04] text-[10px] font-mono text-[#A0A8B8]"
            >
              {tag}
            </span>
          ))}
        </div>
        {work.statusNote && (
          <span className="text-[10px] font-mono text-[#646E82]">{work.statusNote}</span>
        )}
      </div>
    </GlassCard>
  );
}

export function WorksArchiveSection() {
  const { archiveFilterRequest, setArchiveFilterRequest } = usePortfolioStore();
  const [activeTab, setActiveTab] = useState<MainTab>('enterprise');
  const [archiveExpanded, setArchiveExpanded] = useState(false);
  const [archiveCat, setArchiveCat] = useState<'All' | ArchiveCategory>('All');
  const [archiveQuery, setArchiveQuery] = useState('');

  useEffect(() => {
    if (!archiveFilterRequest) return;
    if (archiveFilterRequest === 'MCP') {
      setActiveTab('applied');
    } else if (ARCHIVE_CATS.includes(archiveFilterRequest as 'All' | ArchiveCategory)) {
      setArchiveExpanded(true);
      setArchiveCat(archiveFilterRequest as 'All' | ArchiveCategory);
    }
    setArchiveFilterRequest(null);
  }, [archiveFilterRequest, setArchiveFilterRequest]);

  const currentWorks =
    activeTab === 'enterprise'
      ? ENTERPRISE_WORKS
      : activeTab === 'applied'
        ? APPLIED_WORKS
        : PRIVATE_WORKS;

  const filteredArchive = useMemo(() => {
    const q = archiveQuery.trim().toLowerCase();
    return ARCHIVE_REPOS.filter((repo) => {
      const catMatch = archiveCat === 'All' || repo.category === archiveCat;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        repo.name.toLowerCase().includes(q) ||
        repo.note.toLowerCase().includes(q) ||
        repo.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [archiveCat, archiveQuery]);

  return (
    <section
      id="archive"
      data-chapter="4"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="font-mono-label text-[#10E8A0] mb-3">
              05 · Complete Works Catalog (Tiers 2–4)
            </div>
            <h2 className="section-h2 font-display font-semibold text-[#F2F4F8]">
              Enterprise Impact, Extensions & Archive
            </h2>
          </div>

          {/* Tab pills */}
          <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-full obsidian-panel">
            {(
              [
                { id: 'enterprise', label: `Enterprise (${ENTERPRISE_WORKS.length})` },
                { id: 'applied', label: `Applied & MCP (${APPLIED_WORKS.length})` },
                { id: 'private', label: `Private / NDA (${PRIVATE_WORKS.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#10E8A0] text-[#07080A]'
                    : 'text-[#A0A8B8] hover:text-[#F2F4F8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentWorks.map((work) => (
            <WorkCard key={work.id} work={work} />
          ))}
        </div>

        {/* Tier 4 Collapsible Full Archive */}
        <div className="mt-12 obsidian-panel rounded-2xl overflow-hidden">
          <button
            type="button"
            onClick={() => setArchiveExpanded((v) => !v)}
            aria-expanded={archiveExpanded}
            className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-white/[0.02] transition-colors"
          >
            <div>
              <div className="font-mono-label text-[10px] text-[#38BDF8]">
                Tier 4 · Expandable Archive
              </div>
              <div className="font-display font-semibold text-lg text-[#F2F4F8] mt-0.5">
                Full Archive ({ARCHIVE_REPOS.length} Public Builds — GenAI, Data/CV, Full-Stack & Mobile)
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/12 text-xs font-mono text-[#A0A8B8] shrink-0">
              <span>{archiveExpanded ? 'Collapse' : 'Browse All'}</span>
              {archiveExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          {archiveExpanded && (
            <div className="px-6 pb-6 border-t border-white/8 pt-5 space-y-5">
              {/* Filter bar */}
              <div className="flex flex-col md:flex-row gap-3 justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {ARCHIVE_CATS.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setArchiveCat(cat)}
                      className={`px-3 py-1 rounded-full border text-xs font-mono transition-colors ${
                        archiveCat === cat
                          ? 'border-[#38BDF8]/50 bg-[#38BDF8]/15 text-[#38BDF8]'
                          : 'border-white/10 text-[#A0A8B8] hover:text-[#F2F4F8]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <div className="relative w-full md:w-72">
                  <Search className="w-3.5 h-3.5 text-[#646E82] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={archiveQuery}
                    onChange={(e) => setArchiveQuery(e.target.value)}
                    placeholder="Search repo or tech..."
                    className="w-full bg-[#07080A] border border-white/10 rounded-full pl-9 pr-3.5 py-1.5 text-xs text-[#F2F4F8] placeholder:text-[#646E82] outline-none focus:border-[#38BDF8]/50"
                  />
                </div>
              </div>

              {/* Repo grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[520px] overflow-y-auto pr-1">
                {filteredArchive.map((repo) => (
                  <div
                    key={repo.name}
                    className="rounded-xl border border-white/8 bg-[#07080A] p-3.5 flex flex-col justify-between hover:border-white/20 transition-colors"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <a
                          href={repo.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs font-medium text-[#F2F4F8] hover:text-[#10E8A0] transition-colors truncate"
                        >
                          {repo.name}
                        </a>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {repo.liveUrl && (
                            <a
                              href={repo.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Live demo for ${repo.name}`}
                              className="text-[#38BDF8] hover:text-white transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <a
                            href={repo.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`GitHub repo for ${repo.name}`}
                            className="text-[#646E82] hover:text-white transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                      <p className="text-[11px] text-[#A0A8B8] mt-1.5 leading-snug">{repo.note}</p>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-3">
                      <div className="flex flex-wrap gap-1">
                        {repo.tags.map((t) => (
                          <span
                            key={t}
                            className="px-1.5 py-0.5 rounded bg-white/[0.04] text-[9px] font-mono text-[#646E82]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {filteredArchive.length === 0 && (
                <p className="text-center text-xs text-[#646E82] py-6">
                  No repositories matched &ldquo;{archiveQuery}&rdquo;.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
