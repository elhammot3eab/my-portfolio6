import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { Gauge, Pause, Play, SkipBack, SkipForward, Square } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

const btn =
  'inline-flex size-11 items-center justify-center rounded-full text-ink transition hover:bg-accent/20 focus-visible:bg-accent/20';

export default function PresentationControls({ pres }) {
  const { t } = useApp();
  const { scrollYProgress } = useScroll();
  const playing = pres.status === 'playing';
  const active = pres.status !== 'idle';
  const speedLabels = [t.ui.slow, t.ui.normal, t.ui.fast];

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          data-presentation-controls
          role="group"
          aria-label={t.ui.startLong}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="fixed inset-x-0 bottom-5 z-50 flex justify-center px-4"
        >
          <div className="glass relative overflow-hidden !rounded-full px-3 py-2">
            <div className="flex items-center gap-1" dir="ltr">
              <button type="button" onClick={pres.prev} aria-label={t.ui.prev} className={btn}>
                <SkipBack size={20} aria-hidden="true" />
              </button>
              {playing ? (
                <button type="button" onClick={pres.pause} aria-label={t.ui.pause} className={`${btn} !bg-accent/20`}>
                  <Pause size={22} aria-hidden="true" />
                </button>
              ) : (
                <button type="button" onClick={pres.resume} aria-label={t.ui.resume} className={`${btn} !bg-accent/20`}>
                  <Play size={22} aria-hidden="true" />
                </button>
              )}
              <button type="button" onClick={pres.next} aria-label={t.ui.next} className={btn}>
                <SkipForward size={20} aria-hidden="true" />
              </button>
              <span className="mx-1 h-6 w-px bg-line/20" aria-hidden="true" />
              <button
                type="button"
                onClick={pres.cycleSpeed}
                aria-label={`${t.ui.speed}: ${speedLabels[pres.speedIdx]}`}
                title={`${t.ui.speed}: ${speedLabels[pres.speedIdx]}`}
                className={`${btn} !w-auto gap-1.5 px-3 text-sm font-semibold`}
              >
                <Gauge size={18} aria-hidden="true" />
                <span aria-hidden="true">{'›'.repeat(pres.speedIdx + 1)}</span>
              </button>
              <button type="button" onClick={pres.stop} aria-label={t.ui.stopLong} className={btn}>
                <Square size={18} aria-hidden="true" />
              </button>
            </div>

            {/* page progress */}
            <div className="absolute inset-x-5 bottom-0.5 h-0.5 overflow-hidden rounded-full bg-line/10" aria-hidden="true">
              <motion.div className="h-full origin-[left_center] bg-accent" style={{ scaleX: scrollYProgress }} />
            </div>
            <span className="sr-only" role="status" aria-live="polite">
              {playing ? t.ui.playing : t.ui.paused}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
