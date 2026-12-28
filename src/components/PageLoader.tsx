import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo.tsx';

export function PageLoader({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050811]"
          aria-live="polite"
          aria-label="Loading Space Robotech Services"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4.5, ease: 'linear', repeat: Infinity }}
            className="mb-4"
          >
            <BrandLogo size={48} />
          </motion.div>
          <p className="font-[var(--font-display)] text-sm font-medium tracking-[0.2em] text-slate-300">
            SPACE ROBOTECH SERVICES
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
