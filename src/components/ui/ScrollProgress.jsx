import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin bar at the top of the page that fills as the visitor scrolls. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-[left_center] bg-gradient-to-r from-wine via-rose to-pinksoft rtl:origin-[right_center]"
    />
  );
}
