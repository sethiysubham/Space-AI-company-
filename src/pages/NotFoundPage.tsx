import { ArrowLeft } from 'lucide-react';
import { OrbitalCanvas } from '../components/OrbitalCanvas.tsx';
import type { RoutePath } from '../data/siteContent.ts';

interface NotFoundPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#050811] pt-16">
      <OrbitalCanvas className="absolute inset-0 h-full w-full opacity-55" />
      <div className="relative z-10 mx-auto max-w-xl px-4 text-center space-y-5">
        <p className="font-[var(--font-mono)] text-sm tracking-[0.2em] text-sky-400">
          ERROR 404
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Coordinates not found.
        </h1>
        <p className="text-base text-slate-400">
          The page you requested does not exist or has been relocated within our site directory.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Homepage
          </button>
        </div>
      </div>
    </section>
  );
}
