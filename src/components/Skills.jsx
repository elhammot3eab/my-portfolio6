import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext.jsx';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';
import { getIcon } from './ui/icons.js';

const isLatin = (s) => /^[\x00-\x7F]+$/.test(s);

function SkillCard({ item, index }) {
  const Icon = getIcon(item.icon);
  return (
    <Reveal as="li" delay={index * 0.06} dir="scale">
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        className="glass group relative flex h-full items-center gap-4 overflow-hidden p-5 hover:border-accent/50"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-wine to-burgundy text-pinksoft shadow-glow transition-transform duration-500 group-hover:rotate-[10deg] group-hover:scale-110 dark:from-pinksoft dark:to-rose dark:text-burgundy">
          <Icon size={24} aria-hidden="true" />
        </span>
        <span className="font-semibold leading-snug text-ink" dir={isLatin(item.name) ? 'ltr' : undefined}>
          {item.name}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-accent/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
      </motion.div>
    </Reveal>
  );
}

export default function Skills() {
  const { t } = useApp();
  const s = t.skills;
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="container-x">
        <SectionHeading id="skills-title" eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle} />
        <div className="space-y-12">
          {s.groups.map((g) => (
            <div key={g.title}>
              <Reveal>
                <h3 className="mb-5 flex items-center gap-3 font-display text-2xl font-bold text-ink">
                  <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
                  {g.title}
                </h3>
              </Reveal>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((item, i) => (
                  <SkillCard key={item.name} item={item} index={i} />
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Reveal className="mt-14">
          <div className="glass p-6 sm:p-8">
            <h3 className="flex items-center gap-3 font-display text-2xl font-bold text-ink">
              <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
              {s.ai.title}
            </h3>
            <p className="mt-4 max-w-3xl leading-relaxed text-mute">{s.ai.text}</p>
            <ul className="mt-6 flex flex-wrap gap-3" dir="ltr">
              {s.ai.tools.map((tool) => (
                <li key={tool} className="chip px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-accent/60">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
