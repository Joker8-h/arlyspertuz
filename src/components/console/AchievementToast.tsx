import { AnimatePresence, motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import type { EngineeringAchievement } from '@/data/experience';

interface AchievementToastProps {
  achievement: EngineeringAchievement | null;
}

export function AchievementToast({ achievement }: AchievementToastProps) {
  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-14 z-40 flex max-w-xs items-center gap-3 rounded-xl border border-accent/60 bg-card px-4 py-3 text-foreground sm:right-6"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-accent/50 bg-accent/15 text-accent">
            <Trophy className="h-4 w-4" strokeWidth={1.5} />
          </div>
          <div className="min-w-0">
            <div className="font-mono text-[10px] uppercase tracking-wider text-accent">
              Logro Desbloqueado · +{achievement.score} G
            </div>
            <div className="truncate text-xs font-semibold text-foreground">
              {achievement.title}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
