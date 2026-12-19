import { useApp } from '../context/AppContext.jsx';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';
import { getIcon } from './ui/icons.js';

export default function SoftSkills() {
  const { t } = useApp();
  const s = t.soft;
  return (
    <section id="softskills" aria-labelledby="soft-title" className="section">
      <div className="container-x">
        <SectionHeading id="soft-title" eyebrow={s.eyebrow} title={s.title} />
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {s.items.map((item, i) => {
            const Icon = getIcon(item.icon);
            return (
              <Reveal as="li" key={item.label} delay={i * 0.06} dir="scale">
                <div
                  className="glass flex h-full animate-floaty flex-col items-center gap-3 p-6 text-center transition hover:border-accent/60 hover:shadow-glow"
                  style={{ animationDelay: `${(i % 4) * -1.2}s` }}
                >
                  <span className="grid size-14 place-items-center rounded-full bg-accent/15 text-accent">
                    <Icon size={26} aria-hidden="true" />
                  </span>
                  <span className="font-semibold leading-snug text-ink">{item.label}</span>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
