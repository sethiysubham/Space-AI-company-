import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { COMPANY_INFO, CORE_VALUES, type RoutePath } from '../data/siteContent.ts';
import { SectionHeader } from '../components/SectionHeader.tsx';
import { MediaFrame } from '../components/MediaFrame.tsx';

interface AboutPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="pt-16">
      <section className="atmospheric-glow border-b border-white/10 bg-[#050811] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-5"
          >
            <p className="font-[var(--font-mono)] text-xs tracking-[0.16em] text-sky-400">
              ABOUT OUR COMPANY
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Advancing intelligent systems for space and applied engineering.
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              {COMPANY_INFO.name} is positioned as a technology-focused research and development
              company exploring the intersection of artificial intelligence, robotics, data science,
              and space technology.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#070b16] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-white/10">
              <MediaFrame
                src="/src/assets/images/project_earth_observation_1798485528095.jpg"
                alt="Multi-spectral Earth observation satellite above Earth horizon"
                className="h-full min-h-[300px] w-full"
                fallbackTitle="Orbital Engineering"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center gap-8">
              <div className="space-y-2 border-t border-white/15 pt-5">
                <p className="font-[var(--font-mono)] text-xs text-sky-400">01 · Mission</p>
                <h2 className="text-2xl font-semibold text-white">Our Mission</h2>
                <p className="text-base leading-relaxed text-slate-300">
                  To develop intelligent solutions that support space exploration, advanced research,
                  and technological innovation across software, data, and autonomous hardware.
                </p>
              </div>

              <div className="space-y-2 border-t border-white/15 pt-5">
                <p className="font-[var(--font-mono)] text-xs text-sky-400">02 · Vision</p>
                <h2 className="text-2xl font-semibold text-white">Our Vision</h2>
                <p className="text-base leading-relaxed text-slate-300">
                  To contribute to the future of intelligent space systems through research,
                  innovation, and disciplined, future-focused engineering.
                </p>
              </div>

              <div className="space-y-2 border-t border-white/15 pt-5">
                <p className="font-[var(--font-mono)] text-xs text-sky-400">03 · Positioning</p>
                <h2 className="text-2xl font-semibold text-white">Research-First Philosophy</h2>
                <p className="text-sm leading-relaxed text-slate-400">
                  We distinguish carefully between validated systems and conceptual R&amp;D
                  proposals, ensuring every technical roadmap rests on transparent assumptions,
                  reproducible experimentation, and scalable software architecture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#050811] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            kicker="CORE VALUES"
            title="Principles behind every architecture we design."
            description="Six foundational values shaping our research standards, engineering habits, and technical partnerships."
          />

          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value) => (
              <div key={value.index} className="space-y-2.5 border-t border-white/12 pt-5">
                <p className="font-[var(--font-mono)] text-xs text-sky-400">{value.index}</p>
                <h3 className="text-xl font-semibold text-white">{value.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#080d1b] py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-semibold text-white">
              Ready to explore our technical capabilities?
            </h2>
            <p className="text-sm text-slate-400">
              Review our five service divisions or get in touch to discuss research collaboration.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explore Services
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
