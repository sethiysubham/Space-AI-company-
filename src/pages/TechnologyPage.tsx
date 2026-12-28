import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  Globe,
} from 'lucide-react';
import { TECHNOLOGY_CATEGORIES } from '../data/siteContent.ts';

const ICON_MAP: Record<string, typeof Code2> = {
  programming: Code2,
  'ai-ml': BrainCircuit,
  'data-science': Database,
  'web-development': Globe,
  'iot-embedded': Cpu,
  cloud: Cloud,
};

export function TechnologyPage() {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleGroups =
    selectedId === 'all'
      ? TECHNOLOGY_CATEGORIES
      : TECHNOLOGY_CATEGORIES.filter((group) => group.id === selectedId);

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
              TECHNOLOGY STACK
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Tools engineered from firmware to cloud intelligence.
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              A balanced stack supporting scientific computing, neural modeling, modern web
              interfaces, connected sensors, and scalable deployment.
            </p>
          </motion.div>

          <div
            className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-6"
            role="tablist"
            aria-label="Filter technology stack categories"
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
              All Layers
            </button>
            {TECHNOLOGY_CATEGORIES.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedId === group.id}
                onClick={() => setSelectedId(group.id)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedId === group.id
                    ? 'bg-blue-600 text-white'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                {group.category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#070b16] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {visibleGroups.map((group) => {
            const Icon = ICON_MAP[group.id] || Code2;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6 border-t border-white/10 pt-8 first:border-t-0 first:pt-0"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0d1426] text-sky-400">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-2xl font-semibold text-white">{group.category}</h2>
                    <p className="text-sm text-slate-400">{group.summary}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {group.items.map((tech, idx) => (
                    <motion.div
                      key={tech.name}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      className="glass-panel rounded-xl p-5 space-y-2 transition-colors hover:border-sky-400/40"
                    >
                      <p className="font-[var(--font-mono)] text-xs text-slate-500">
                        {String(idx + 1).padStart(2, '0')}
                      </p>
                      <h3 className="text-lg font-semibold text-white">{tech.name}</h3>
                      <p className="text-xs leading-relaxed text-slate-400">{tech.role}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
