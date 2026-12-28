import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SERVICE_DIVISIONS, type RoutePath } from '../data/siteContent.ts';

interface ServicesPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleDivisions =
    selectedId === 'all'
      ? SERVICE_DIVISIONS
      : SERVICE_DIVISIONS.filter((division) => division.id === selectedId);

  return (
    <div className="pt-16">
      <section className="atmospheric-glow border-b border-white/10 bg-[#050811] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-5"
          >
            <p className="font-[var(--font-mono)] text-xs tracking-[0.16em] text-sky-400">
              OUR SERVICES
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Specialized R&amp;D and engineering across space, AI, robotics, and IoT.
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              Modular technical capabilities structured across five complementary practice areas.
            </p>
          </motion.div>

          {/* Interactive Filter Controls */}
          <div
            className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-6"
            role="tablist"
            aria-label="Filter service divisions"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === 'all'}
              onClick={() => setSelectedId('all')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedId === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07] hover:text-white'
              }`}
            >
              All Divisions
            </button>
            {SERVICE_DIVISIONS.map((division) => (
              <button
                key={division.id}
                type="button"
                role="tab"
                aria-selected={selectedId === division.id}
                onClick={() => setSelectedId(division.id)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedId === division.id
                    ? 'bg-blue-600 text-white'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                {division.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#070b16] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {visibleDivisions.map((division) => (
            <motion.article
              key={division.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel rounded-2xl p-6 sm:p-10 space-y-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
                <div className="space-y-2 max-w-2xl">
                  <p className="font-[var(--font-mono)] text-xs text-sky-400">
                    {division.code} · {division.primaryFocus}
                  </p>
                  <h2 className="text-2xl font-semibold text-white sm:text-3xl">
                    {division.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                    {division.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-sky-400 transition-colors hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Discuss Requirement
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
                {division.capabilities.map((cap) => (
                  <div key={cap.name} className="space-y-1.5 border-t border-white/10 pt-4">
                    <h3 className="text-base font-semibold text-white">{cap.name}</h3>
                    <p className="text-sm leading-relaxed text-slate-400">{cap.detail}</p>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
