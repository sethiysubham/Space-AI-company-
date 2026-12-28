import { BrandLogo } from './BrandLogo.tsx';
import { COMPANY_INFO, type RoutePath } from '../data/siteContent.ts';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
}

const COMPANY_LINKS: { label: string; path: RoutePath }[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Research', path: '/research' },
];

const EXPLORE_LINKS: { label: string; path: RoutePath }[] = [
  { label: 'Projects', path: '/projects' },
  { label: 'Technology', path: '/technology' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact', path: '/contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#04060d]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <BrandLogo size={32} />
              <span className="font-[var(--font-display)] text-base font-semibold tracking-wider text-white">
                {COMPANY_INFO.name.toUpperCase()}
              </span>
            </button>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              {COMPANY_INFO.tagline}
            </p>
            <p className="max-w-sm text-xs leading-relaxed text-slate-500">
              Research and development in space artificial intelligence, robotics, satellite data
              processing, data science, and connected sensor systems.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {COMPANY_LINKS.map((item) => (
                <li key={item.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.path)}
                    className="transition-colors hover:text-white cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Explore</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.path)}
                    className="transition-colors hover:text-white cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Connect</h3>
            <p className="text-sm text-slate-400 break-all">{COMPANY_INFO.contactEmail}</p>
            <p className="text-sm text-slate-400 font-[var(--font-mono)] tabular-nums">
              {COMPANY_INFO.contactPhone}
            </p>
            <div className="flex items-center gap-4 pt-2 text-sm text-slate-400">
              <a
                href={COMPANY_INFO.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-sky-400"
              >
                LinkedIn
              </a>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <a
                href={COMPANY_INFO.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-sky-400"
              >
                GitHub
              </a>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <a
                href={COMPANY_INFO.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-sky-400"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {year} {COMPANY_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('/privacy')}
              className="transition-colors hover:text-slate-300 cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/terms')}
              className="transition-colors hover:text-slate-300 cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
