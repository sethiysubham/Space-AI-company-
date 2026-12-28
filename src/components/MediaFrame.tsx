import { useState } from 'react';
import { Orbit } from 'lucide-react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  fallbackTitle,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0b1328] via-[#091022] to-[#050811] text-slate-400 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Orbit className="h-8 w-8 text-sky-400/70" strokeWidth={1.5} />
        {fallbackTitle && (
          <span className="max-w-[75%] text-center text-xs text-slate-400">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#070b16] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={imgClassName}
      />
    </div>
  );
}
