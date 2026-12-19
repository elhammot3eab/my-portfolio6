import { lazy, Suspense } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useApp } from '../context/AppContext.jsx';
import { caps } from '../utils/capabilities.js';
import ErrorBoundary from './ErrorBoundary.jsx';
import TypingCode from './TypingCode.jsx';
import { BACKGROUND } from '../config.js';

const Scene3D = lazy(() => import('../three/Scene3D.jsx'));

/**
 * Layers (back to front):
 *  1. themed gradient   2. soft light blobs   3. blueprint grid
 *  4. WebGL scene (only on capable devices)   5. readability veil
 * Layers 1-3 are also the fallback for devices without advanced 3D.
 */
export default function Background() {
  const { theme } = useApp();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const spring = { stiffness: 60, damping: 22, mass: 0.6 };
  const y1 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -420]), spring);
  const y2 = useSpring(useTransform(scrollYProgress, [0, 1], [0, 520]), spring);
  const y3 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -260]), spring);
  const gridY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -160]), spring);
  const mv = (y) => (reduce ? undefined : { y });
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blush via-[#fbdde5] to-blush dark:from-[#1a0610] dark:via-[#2b0b19] dark:to-[#14040b]" />

      <motion.div style={mv(y1)} className="absolute inset-0">
        <div className="blob -start-24 top-10 h-[26rem] w-[26rem] bg-rose/40 dark:bg-wine/45" />
      </motion.div>
      <motion.div style={mv(y2)} className="absolute inset-0">
        <div className="blob end-[-6rem] top-1/3 h-[30rem] w-[30rem] bg-pinksoft/50 [animation-delay:-6s] dark:bg-burgundy/60" />
      </motion.div>
      <motion.div style={mv(y3)} className="absolute inset-0">
        <div className="blob bottom-[-8rem] start-1/4 h-[28rem] w-[28rem] bg-wine/25 [animation-delay:-11s] dark:bg-rose/20" />
      </motion.div>

      <motion.div style={mv(gridY)} className="absolute -inset-x-0 -inset-y-40">
        <div className="grid-overlay absolute inset-0" />
      </motion.div>

      {BACKGROUND === 'code' && <TypingCode />}

      {BACKGROUND === '3d' && caps.enable3D && (
        <ErrorBoundary>
          <Suspense fallback={null}>
            <Scene3D theme={theme} lite={caps.lite} />
          </Suspense>
        </ErrorBoundary>
      )}

      <div className="absolute inset-0 bg-gradient-to-b from-bg/35 via-transparent to-bg/35" />
    </div>
  );
}
