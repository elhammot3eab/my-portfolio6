import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Download, MapPin, Play, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { CV_PATH, LINKS } from '../config.js';
import { caps } from '../utils/capabilities.js';
import { scrollToId } from '../utils/scroll.js';
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons.jsx';
import ErrorBoundary from './ErrorBoundary.jsx';
import Toast from './Toast.jsx';

const HeroScene = lazy(() => import('../three/HeroScene.jsx'));

/** CSS-only illustration, used while 3D loads or when the device cannot run it. */
function HeroFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative size-3/4">
        <div className="absolute inset-0 animate-spin-slow rounded-full border border-accent/40" />
        <div className="absolute inset-[12%] animate-spin-slow rounded-full border border-dashed border-accent2/50 [animation-direction:reverse]" />
        <div className="absolute inset-[28%] animate-floaty rounded-[2rem] bg-gradient-to-br from-wine to-burgundy shadow-glow dark:from-rose dark:to-wine" />
        <div className="absolute inset-0 grid place-items-center font-mono text-4xl font-bold text-pinksoft" dir="ltr">
          {'</>'}
        </div>
      </div>
    </div>
  );
}

export default function Hero({ pres }) {
  const { t, theme, lang } = useApp();
  const reduce = useReducedMotion();
  const [toast, setToast] = useState(false);
  const [visible, setVisible] = useState(true);
  const box = useRef(null);
  const closeToast = useCallback(() => setToast(false), []);

  // pause the hero canvas while it is off-screen
  useEffect(() => {
    if (!box.current) return undefined;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  async function downloadCV() {
    const url = `${import.meta.env.BASE_URL}${CV_PATH}`;
    try {
      const res = await fetch(url, { method: 'HEAD' });
      const type = res.headers.get('content-type') || '';
      if (!res.ok || type.includes('text/html')) throw new Error('missing');
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Elham-Hamdan-Moteab-CV.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (e) {
      setToast(true);
    }
  }

  const h = t.hero;
  const line = (i) => ({
    initial: reduce ? false : { y: '110%' },
    animate: { y: 0 },
    transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section id="home" aria-labelledby="hero-title" className="section !pt-36 lg:!pt-28">
      <div className="container-x grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.span
            className="eyebrow"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            <Sparkles size={15} aria-hidden="true" />
            {h.hello}
          </motion.span>

          <h1
            id="hero-title"
            aria-label={`${h.nameLines.join(' ')}, ${h.title}`}
            className={`mt-6 font-display text-[3.4rem] font-bold leading-[1.02] sm:text-7xl xl:text-[5.6rem] ${
              lang === 'en' ? 'uppercase tracking-tight' : 'leading-[1.25]'
            }`}
          >
            {h.nameLines.map((w, i) => (
              <span key={w} className="block overflow-hidden pb-1" aria-hidden="true">
                <motion.span className="gradient-text block" {...line(i)}>
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            className="mt-6 flex flex-wrap items-center gap-3"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
          >
            <p className="text-xl font-semibold text-ink sm:text-2xl">{h.title}</p>
            <span className="chip gap-1.5">
              <MapPin size={13} aria-hidden="true" />
              {h.place}
            </span>
          </motion.div>

          <motion.p
            className="mt-5 max-w-xl text-lg leading-relaxed text-mute"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7 }}
          >
            {h.intro}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
          >
            <button type="button" className="btn btn-primary" onClick={() => scrollToId('about')}>
              {h.explore}
            </button>
            <button type="button" className="btn btn-ghost" onClick={downloadCV}>
              <Download size={18} aria-hidden="true" />
              {h.cv}
            </button>
            <a className="btn btn-ghost" href={LINKS.github} target="_blank" rel="noopener noreferrer">
              <GithubIcon width={18} height={18} />
              {h.github}
            </a>
            <a className="btn btn-ghost" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedinIcon width={18} height={18} />
              {h.linkedin}
            </a>
          </motion.div>

          {pres.status === 'idle' && (
            <button
              type="button"
              onClick={pres.start}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent underline-offset-4 hover:underline"
            >
              <Play size={14} aria-hidden="true" />
              {h.present}
            </button>
          )}
        </div>

        <div ref={box} aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[460px] lg:max-w-[560px]">
          <div className="absolute inset-[8%] rounded-full bg-accent/15 blur-3xl" />
          {caps.enable3D ? (
            <ErrorBoundary fallback={<HeroFallback />}>
              <Suspense fallback={<HeroFallback />}>
                <HeroScene theme={theme} lite={caps.lite} active={visible} />
              </Suspense>
            </ErrorBoundary>
          ) : (
            <HeroFallback />
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollToId('about')}
        aria-label={h.explore}
        className="absolute inset-x-0 bottom-6 mx-auto hidden size-10 animate-bounce-y place-items-center rounded-full border border-line/20 text-accent sm:grid"
      >
        <ChevronDown size={20} aria-hidden="true" />
      </button>

      <Toast show={toast} onClose={closeToast}>
        {t.ui.cvMissing}
      </Toast>
    </section>
  );
}
