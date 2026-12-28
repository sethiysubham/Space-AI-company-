import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';
import {
  COMPANY_INFO,
  CORE_VALUES,
  PROJECTS_PORTFOLIO,
  RESEARCH_AREAS,
  SERVICE_DIVISIONS,
  TECHNOLOGY_CATEGORIES,
  type ProjectConcept,
  type RoutePath,
} from '../data/siteContent.ts';
import { OrbitalCanvas } from '../components/OrbitalCanvas.tsx';
import { SectionHeader } from '../components/SectionHeader.tsx';
import { MediaFrame } from '../components/MediaFrame.tsx';
import { IotSchematicVisual } from '../components/IotSchematicVisual.tsx';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
  onSelectProject: (project: ProjectConcept) => void;
}

export function HomePage({ onNavigate, onSelectProject }: HomePageProps) {
  const [activeServiceId, setActiveServiceId] = useState(SERVICE_DIVISIONS[0].id);
  const activeService =
    SERVICE_DIVISIONS.find((s) => s.id === activeServiceId) || SERVICE_DIVISIONS[0];

  return (
    <div className="w-full">
      {/* 1. Full-Screen Animated Earth-From-Orbit Hero */}
      <section className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#050811] pt-16">
        <div className="absolute inset-0">
          <img
            src={COMPANY_INFO.heroImage}
            alt="Earth horizon from low orbit at dawn with an orbital satellite"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050811]/85 via-[#050811]/55 to-[#050811]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050811]/90 via-[#050811]/45 to-transparent" />
        </div>

        <OrbitalCanvas className="absolute inset-0 h-full w-full opacity-90" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-6"
          >
            <p className="font-[var(--font-mono)] text-xs font-medium tracking-[0.18em] text-sky-300">
              {COMPANY_INFO.name.toUpperCase()}
            </p>

            <h1 className="text-[clamp(2.4rem,5.2vw,4.25rem)] font-semibold leading-[1.06] tracking-tight text-white">
              {COMPANY_INFO.heroHeadline}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {COMPANY_INFO.heroSubtitle}
            </p>

            <p className="text-sm font-medium tracking-wide text-slate-400">
              {COMPANY_INFO.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Our Technologies
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/research')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Discover Our Research
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-sky-300 transition-colors hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                Contact Us
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Subtle Domain Index Strip anchored below hero copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 grid max-w-4xl grid-cols-2 gap-6 border-t border-white/12 pt-6 sm:grid-cols-4"
          >
            {[
              { index: '01', label: 'Space AI & Earth Observation' },
              { index: '02', label: 'Machine Learning & Vision' },
              { index: '03', label: 'Autonomous Robotics' },
              { index: '04', label: 'Data Science & IoT' },
            ].map((item) => (
              <div key={item.index} className="space-y-1">
                <p className="font-[var(--font-mono)] text-xs text-sky-400">{item.index}</p>
                <p className="text-sm font-medium text-slate-200">{item.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 2. About Company Summary */}
      <section className="relative border-t border-white/10 bg-[#070b16] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeader
                kicker="ABOUT THE COMPANY"
                title="Built at the intersection of artificial intelligence, robotics, and space technology."
                description="Space Robotech Services is a research and development company focused on intelligent architectures that support orbital data analysis, autonomous engineering, and next-generation scientific applications."
              />
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-2 text-sm font-medium text-sky-400 transition-colors hover:text-sky-300 cursor-pointer"
              >
                Read Our Mission &amp; Vision
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="space-y-2 border-t border-white/15 pt-5">
                <h3 className="text-lg font-semibold text-white">Mission</h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  To develop intelligent solutions that support space exploration, advanced research,
                  and technological innovation.
                </p>
              </div>
              <div className="space-y-2 border-t border-white/15 pt-5">
                <h3 className="text-lg font-semibold text-white">Vision</h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  To contribute to the future of intelligent space systems through research,
                  innovation, and reliable engineering.
                </p>
              </div>
              <div className="sm:col-span-2 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                {CORE_VALUES.map((val) => (
                  <div key={val.index} className="space-y-0.5">
                    <p className="font-[var(--font-mono)] text-xs text-slate-500">{val.index}</p>
                    <p className="text-sm font-medium text-slate-200">{val.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Services Showcase */}
      <section className="atmospheric-glow relative border-t border-white/10 bg-[#050811] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              kicker="CORE CAPABILITIES"
              title="Five integrated engineering disciplines."
              description="Explore how our capabilities bridge orbital data science, deep learning, robotics, and connected sensor networks."
            />
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-medium text-sky-400 transition-colors hover:text-sky-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              View All Services
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Interactive Service Selector List */}
            <div className="lg:col-span-4 flex flex-col divide-y divide-white/10 border-t border-b border-white/10">
              {SERVICE_DIVISIONS.map((service) => {
                const isActive = service.id === activeService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveServiceId(service.id)}
                    className={`flex items-center justify-between gap-4 py-4 px-2 text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-[var(--font-mono)] text-xs ${
                          isActive ? 'text-sky-400' : 'text-slate-500'
                        }`}
                      >
                        {service.code}
                      </span>
                      <span className="text-base font-medium">{service.title}</span>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isActive ? 'translate-x-1 text-sky-400' : 'text-slate-600'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Service Detail Panel */}
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel lg:col-span-8 rounded-2xl p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-2 border-b border-white/10 pb-5">
                <p className="font-[var(--font-mono)] text-xs text-sky-400">
                  {activeService.code} · {activeService.primaryFocus}
                </p>
                <h3 className="text-2xl font-semibold text-white">{activeService.title}</h3>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
                  {activeService.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                {activeService.capabilities.map((cap) => (
                  <div key={cap.name} className="space-y-1">
                    <h4 className="text-sm font-semibold text-white">{cap.name}</h4>
                    <p className="text-sm leading-relaxed text-slate-400">{cap.detail}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Space Research & Innovation Preview */}
      <section className="border-t border-white/10 bg-[#080d1b] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              kicker="SPACE RESEARCH & INNOVATION"
              title="Eight focus areas guiding our R&D roadmap."
              description="Structured investigation from planetary surface vision and space weather forecasting to autonomous robotics."
            />
            <button
              type="button"
              onClick={() => onNavigate('/research')}
              className="inline-flex items-center gap-2 text-sm font-medium text-sky-400 transition-colors hover:text-sky-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explore Research Areas
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {RESEARCH_AREAS.map((area) => (
              <div
                key={area.id}
                className="flex flex-col justify-between space-y-3 border-t border-white/12 pt-5"
              >
                <div className="space-y-2">
                  <p className="font-[var(--font-mono)] text-xs text-slate-500">
                    {area.index} · {area.domain}
                  </p>
                  <h3 className="text-lg font-semibold text-white">{area.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{area.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Conceptual Projects Portfolio */}
      <section className="border-t border-white/10 bg-[#050811] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              kicker="PROPOSED PROJECTS PORTFOLIO"
              title="Conceptual architectures for space and autonomous systems."
              description="Each concept below represents a proposed R&D direction illustrating how we combine AI, data science, robotics, and IoT."
            />
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="inline-flex items-center gap-2 text-sm font-medium text-sky-400 transition-colors hover:text-sky-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Full Portfolio
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS_PORTFOLIO.map((project) => (
              <article
                key={project.id}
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
                      <span>{project.statusLabel}</span>
                    </p>
                    <h3 className="text-lg font-semibold leading-snug text-white">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-400">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="space-y-4 border-t border-white/10 pt-4">
                    <p className="truncate font-[var(--font-mono)] text-xs text-slate-500">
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
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Technology Stack Overview */}
      <section className="border-t border-white/10 bg-[#070b16] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              kicker="TECHNOLOGY STACK"
              title="Proven engineering tools across AI, hardware, and cloud."
              description="Our architecture spans low-level embedded C/C++, modern Python ML stacks, web applications, and managed cloud platforms."
            />
            <button
              type="button"
              onClick={() => onNavigate('/technology')}
              className="inline-flex items-center gap-2 text-sm font-medium text-sky-400 transition-colors hover:text-sky-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Inspect Full Stack
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {TECHNOLOGY_CATEGORIES.map((group) => (
              <div key={group.id} className="space-y-3 border-t border-white/12 pt-5">
                <h3 className="text-lg font-semibold text-white">{group.category}</h3>
                <p className="text-sm text-slate-400">{group.summary}</p>
                <p className="pt-1 font-[var(--font-mono)] text-xs leading-relaxed text-sky-300/90">
                  {group.items.map((item) => item.name).join('  ·  ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Bottom Conversion Band */}
      <section className="atmospheric-glow border-t border-white/10 bg-[#050811] py-24 sm:py-28">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8 space-y-6">
          <p className="font-[var(--font-mono)] text-xs tracking-[0.16em] text-sky-400">
            COLLABORATE WITH US
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Let’s engineer intelligent systems for the next frontier.
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-400">
            Whether you are exploring satellite data pipelines, research collaboration, robotics
            prototyping, or future career opportunities, we welcome thoughtful conversations.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start a Conversation
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/careers')}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explore Career Profiles
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
