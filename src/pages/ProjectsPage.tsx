import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROJECTS_PORTFOLIO, type ProjectConcept } from '../data/siteContent.ts';
import { MediaFrame } from '../components/MediaFrame.tsx';
import { IotSchematicVisual } from '../components/IotSchematicVisual.tsx';

interface ProjectsPageProps {
  onSelectProject: (project: ProjectConcept) => void;
}

const CATEGORIES = ['All', 'Space AI', 'Earth Observation', 'Robotics', 'IoT', 'Astronomy'] as const;

export function ProjectsPage({ onSelectProject }: ProjectsPageProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS_PORTFOLIO
      : PROJECTS_PORTFOLIO.filter((project) => project.category === activeCategory);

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
              PROJECTS PORTFOLIO
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Conceptual &amp; proposed engineering initiatives.
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              The initiatives below represent proposed R&amp;D concepts designed to demonstrate our
              architectural direction across orbital imagery, space weather, robotics, and IoT. They
              are not presented as completed client deployments.
            </p>
          </motion.div>

          <div
            className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-6"
            role="tablist"
            aria-label="Filter projects by domain"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#070b16] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#090f1f] transition-colors hover:border-sky-400/35"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-white/10">
                  {project.visualType === 'iot-schematic' ? (
                    <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
                      <IotSchematicVisual />
                    </div>
                  ) : (
                    <MediaFrame
                      src={project.imageUrl}
                      alt={project.title}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      fallbackTitle={project.title}
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <div className="space-y-2.5">
                    <p className="text-xs text-slate-400">
                      <span className="font-[var(--font-mono)] text-sky-400">{project.index}</span>
                      <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                      <span>{project.statusLabel}</span>
                    </p>
                    <h2 className="text-xl font-semibold leading-snug text-white">
                      {project.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-400">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="space-y-4 border-t border-white/10 pt-4">
                    <p className="font-[var(--font-mono)] text-xs leading-relaxed text-slate-500">
                      {project.techStack.join(' · ')}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 transition-colors hover:text-white cursor-pointer"
                    >
                      View Details
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
