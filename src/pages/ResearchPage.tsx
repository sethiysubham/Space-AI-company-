import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { RESEARCH_AREAS, type RoutePath } from '../data/siteContent.ts';
import { MediaFrame } from '../components/MediaFrame.tsx';

interface ResearchPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function ResearchPage({ onNavigate }: ResearchPageProps) {
  const [selectedId, setSelectedId] = useState(RESEARCH_AREAS[0].id);
  const activeArea = RESEARCH_AREAS.find((a) => a.id === selectedId) || RESEARCH_AREAS[0];

  return (
    <div className="pt-16">
      <section className="atmospheric-glow border-b border-white/10 bg-[#050811] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-5"
            >
              <p className="font-[var(--font-mono)] text-xs tracking-[0.16em] text-sky-400">
                SPACE RESEARCH &amp; INNOVATION
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Applied inquiry across orbital intelligence, heliophysics, and autonomy.
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Our research agenda examines practical methods for interpreting vast aerospace
                datasets, anticipating solar disturbances, and strengthening autonomous robotic
                perception.
              </p>
            </motion.div>

            <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-white/10">
              <MediaFrame
                src="/src/assets/images/project_space_weather_1798485528393.jpg"
                alt="Scientific visualization of Earth magnetosphere deflecting solar wind"
                className="aspect-[4/3] w-full"
                fallbackTitle="Space Weather & Heliophysics"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#070b16] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Interactive Research Topic Selector */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {RESEARCH_AREAS.map((area) => {
                const isActive = area.id === activeArea.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setSelectedId(area.id)}
                    className={`rounded-xl border px-4 py-3.5 text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'border-sky-400/50 bg-sky-500/10 text-white'
                        : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <p className="font-[var(--font-mono)] text-xs text-sky-400">
                      {area.index} · {area.domain}
                    </p>
                    <p className="mt-1 text-sm font-medium">{area.title}</p>
                  </button>
                );
              })}
            </div>

            {/* Detailed Research Brief */}
            <motion.div
              key={activeArea.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel lg:col-span-7 flex flex-col justify-between rounded-2xl p-6 sm:p-10 space-y-8"
            >
              <div className="space-y-4">
                <p className="font-[var(--font-mono)] text-xs text-sky-400">
                  RESEARCH BRIEF · {activeArea.index} · {activeArea.domain}
                </p>
                <h2 className="text-3xl font-semibold text-white">{activeArea.title}</h2>
                <p className="text-base leading-relaxed text-slate-300">
                  {activeArea.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div className="space-y-2.5">
                  <h3 className="text-sm font-semibold text-white">Key Methodologies</h3>
                  <ul className="space-y-2 text-sm text-slate-400">
                    {activeArea.methodology.map((method) => (
                      <li key={method} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-400" aria-hidden="true" />
                        <span>{method}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-sm font-semibold text-white">Intended Impact</h3>
                  <p className="text-sm leading-relaxed text-slate-400">
                    {activeArea.potentialImpact}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <p className="text-xs text-slate-500">
                  Open to academic, engineering, and exploratory R&amp;D discussions.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Propose Collaboration
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
