import { motion, useReducedMotion } from 'framer-motion';
import Reveal from './Reveal.jsx';

export default function SectionHeading({ id, eyebrow, title, subtitle, className = '' }) {
  const reduce = useReducedMotion();
  return (
    <div className={`mb-12 max-w-2xl ${className}`}>
      <Reveal>
        <span className="eyebrow" id={title ? undefined : id}>{eyebrow}</span>
      </Reveal>
      {title && (
        <Reveal delay={0.08}>
          <h2 id={id} className="mt-5 font-display text-3xl font-bold leading-tight text-ink sm:text-5xl">
            {title}
          </h2>
        </Reveal>
      )}
      <motion.div
        aria-hidden="true"
        className="mt-5 h-1 w-24 origin-[left_center] rounded-full bg-gradient-to-r from-wine to-rose rtl:origin-[right_center]"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
      />
      {subtitle && (
        <Reveal delay={0.15}>
          <p className="mt-5 text-lg leading-relaxed text-mute">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
