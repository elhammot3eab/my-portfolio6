import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Languages, Menu, Moon, Play, Square, Sun, X } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { NAV_IDS } from '../config.js';
import { scrollToId } from '../utils/scroll.js';

const iconBtn =
  'inline-flex size-10 items-center justify-center rounded-full border border-line/15 bg-surface/40 text-ink transition hover:border-accent hover:bg-accent/15';

export default function Navbar({ pres, active }) {
  const { t, lang, theme, toggleLang, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);
  const current = active === 'softskills' ? 'experience' : active;
  const presenting = pres.status !== 'idle';

  const go = (id) => {
    pres.stop();
    setOpen(false);
    scrollToId(id);
  };

  const link = (id, mobile = false) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={(e) => {
        e.preventDefault();
        go(id);
      }}
      aria-current={current === id ? 'page' : undefined}
      className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
        mobile ? 'block text-base' : ''
      } ${current === id ? 'text-ink' : 'text-mute hover:text-ink'}`}
    >
      {current === id && (
        <motion.span
          layoutId={mobile ? 'nav-pill-m' : 'nav-pill'}
          className="absolute inset-0 -z-10 rounded-full bg-accent/15 ring-1 ring-accent/30"
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        />
      )}
      {t.nav[id]}
    </a>
  );

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
      <div className="glass mx-auto flex max-w-6xl items-center justify-between gap-2 !rounded-full px-3 py-2 sm:px-4">
        <a
          href="#home"
          aria-label={t.ui.logo}
          onClick={(e) => {
            e.preventDefault();
            go('home');
          }}
          className="flex items-center gap-2"
        >
          <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-wine to-burgundy font-display text-base font-bold text-pinksoft shadow-glow">
            {lang === 'ar' ? 'إ' : 'EM'}
          </span>
        </a>

        <nav aria-label={t.ui.mainNav} className="hidden items-center gap-1 lg:flex">
          {NAV_IDS.map((id) => link(id))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            data-presentation-controls
            onClick={presenting ? pres.stop : pres.start}
            aria-label={presenting ? t.ui.stopLong : t.ui.startLong}
            className="btn btn-primary !gap-2 !px-3.5 !py-2 text-sm sm:!px-5"
          >
            {presenting ? <Square size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            <span className="hidden sm:inline">{presenting ? t.ui.stop : t.ui.start}</span>
          </button>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.ui.switchLang}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line/15 bg-surface/40 px-3 text-sm font-semibold text-ink transition hover:border-accent hover:bg-accent/15"
          >
            <Languages size={16} aria-hidden="true" />
            <span lang={lang === 'en' ? 'ar' : 'en'}>{lang === 'en' ? 'العربية' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.ui.toLight : t.ui.toDark}
            aria-pressed={theme === 'dark'}
            className={iconBtn}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, scale: 0, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 90, scale: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="grid place-items-center"
              >
                {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.ui.closeMenu : t.ui.menu}
            className={`${iconBtn} lg:hidden`}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label={t.ui.mainNav}
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="glass mx-auto mt-2 flex max-w-6xl flex-col gap-1 p-3 lg:hidden"
          >
            {NAV_IDS.map((id) => link(id, true))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
