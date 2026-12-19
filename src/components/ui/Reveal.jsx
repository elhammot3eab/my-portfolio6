import { motion, useReducedMotion } from 'framer-motion';
import { useApp } from '../../context/AppContext.jsx';

/** Scroll-triggered entrance (uses IntersectionObserver under the hood). */
export default function Reveal({ children, delay = 0, dir = 'up', className = '', as = 'div', ...rest }) {
  const reduce = useReducedMotion();
  const { rtl } = useApp();
  const offsets = {
    up: { y: 36 },
    start: { x: rtl ? 48 : -48 },
    end: { x: rtl ? -48 : 48 },
    scale: { scale: 0.92 },
    none: {},
  };
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, filter: 'blur(8px)', ...offsets[dir] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
