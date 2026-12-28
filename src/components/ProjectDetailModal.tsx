import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import type { ProjectConcept, RoutePath } from '../data/siteContent.ts';
import { MediaFrame } from './MediaFrame.tsx';
import { IotSchematicVisual } from './IotSchematicVisual.tsx';

interface ProjectDetailModalProps {
  project: ProjectConcept | null;
  onClose: () => void;
  onNavigate: (path: RoutePath) => void;
}

export function ProjectDetailModal({ project, onClose, onNavigate }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#090f1f] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#050811]/80 text-slate-200 backdrop-blur-md transition-colors hover:bg-white/10 cursor-pointer"
              aria-label="Close project details"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#050811]">
              {project.visualType === 'iot-schematic' ? (
                <IotSchematicVisual />
              ) : (
                <MediaFrame
                  src={project.imageUrl}
                  alt={project.title}
                  className="h-full w-full"
                  fallbackTitle={project.title}
                />
              )}
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span className="font-[var(--font-mono)] text-sky-400">{project.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.statusLabel}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  {project.fullOverview}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-white">Research Objectives</h4>
                  <ul className="space-y-2 text-sm leading-relaxed text-slate-400">
                    {project.objectives.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-400" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-white">Proposed Architecture</h4>
                  <ul className="space-y-2 text-sm leading-relaxed text-slate-400">
                    {project.architectureNotes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-indigo-400" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-2 border-t border-white/10 pt-6">
                <h4 className="text-sm font-semibold text-white">Target Technology Stack</h4>
                <p className="font-[var(--font-mono)] text-xs leading-relaxed text-sky-300/90">
                  {project.techStack.join('  ·  ')}
                </p>
              </div>

              <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-500">
                  Presented as a proposed conceptual R&amp;D architecture.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('/contact');
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Discuss This Concept
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
