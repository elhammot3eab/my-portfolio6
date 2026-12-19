import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext.jsx';
import Reveal from './ui/Reveal.jsx';
import Parallax from './ui/Parallax.jsx';
import { getIcon } from './ui/icons.js';

export default function Volunteering() {
  const { t, lang } = useApp();
  const v = t.projects.volunteer;
  const num = (n) => (lang === 'ar' ? String(n).padStart(2, '0').replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n).padStart(2, '0'));
  return (
    <div className="mt-24" aria-labelledby="volunteer-title" role="region">
      <Reveal>
        <h3 id="volunteer-title" className="flex items-center gap-3 font-display text-3xl font-bold text-ink sm:text-4xl">
          <span className="h-px w-10 bg-accent/60" aria-hidden="true" />
          {v.title}
        </h3>
      </Reveal>
      <Reveal delay={0.08}>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-mute">{v.intro}</p>
      </Reveal>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2">
        {v.items.map((item, i) => {
          const Icon = getIcon(item.icon);
          return (
            <Reveal as="li" key={item.title} delay={(i % 2) * 0.12} dir={i % 2 ? 'end' : 'start'}>
              <Parallax offset={i % 2 ? 14 : 28} className="h-full">
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="glass group relative h-full overflow-hidden p-6 hover:border-accent/60 sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-wine via-rose to-pinksoft opacity-70 transition-opacity group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -end-2 -top-3 select-none font-display text-8xl font-bold text-accent/10 transition-colors group-hover:text-accent/20"
                  >
                    {num(i + 1)}
                  </span>
                  <div className="relative flex items-start gap-4">
                    <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-wine to-burgundy text-pinksoft shadow-glow transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-110 dark:from-pinksoft dark:to-rose dark:text-burgundy">
                      <Icon size={26} aria-hidden="true" />
                    </span>
                    <div>
                      <span className="chip">{item.badge}</span>
                      <h4 className="mt-3 font-display text-xl font-bold leading-snug text-ink">{item.title}</h4>
                    </div>
                  </div>
                  <p className="relative mt-4 leading-relaxed text-mute">{item.text}</p>
                </motion.div>
              </Parallax>
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}
