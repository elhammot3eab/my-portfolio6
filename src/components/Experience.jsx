import { useApp } from '../context/AppContext.jsx';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';
import { getIcon } from './ui/icons.js';

export default function Experience() {
  const { t } = useApp();
  const e = t.experience;
  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="container-x">
        <SectionHeading id="experience-title" eyebrow={e.eyebrow} title={e.title} />
        <ol className="relative max-w-3xl space-y-6">
          <span
            aria-hidden="true"
            className="absolute inset-y-2 start-[19px] w-px bg-gradient-to-b from-accent/70 via-accent/25 to-transparent"
          />
          {e.items.map((item) => {
            const Icon = getIcon(item.icon);
            return (
              <Reveal as="li" key={item.title} delay={0.05} dir="start" className="relative ps-16">
                <span className="absolute start-0 top-5 grid size-10 place-items-center rounded-full border border-accent/50 bg-bg text-accent shadow-glow">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div className="glass p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/50 sm:p-6">
                  <p className="text-sm font-semibold text-accent">{item.org}</p>
                  <h3 className="mt-1 font-display text-xl font-bold leading-snug text-ink">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-mute">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
