import { GraduationCap, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import Reveal from './ui/Reveal.jsx';
import Parallax from './ui/Parallax.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

export default function About() {
  const { t, lang } = useApp();
  const a = t.about;
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-x">
        <SectionHeading id="about-title" eyebrow={a.eyebrow} title={a.title} />

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <Reveal dir="start">
            <Parallax offset={26} className="h-full">
            <div className="glass relative flex h-full flex-col items-center justify-center gap-6 overflow-hidden p-8 text-center">
              <div className="relative grid size-44 place-items-center">
                <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-accent/50" />
                <div className="absolute inset-3 rounded-full bg-gradient-to-br from-wine to-burgundy opacity-90 blur-xl" />
                <div className="relative grid size-36 place-items-center rounded-full bg-gradient-to-br from-wine to-burgundy font-display text-5xl font-bold text-pinksoft shadow-glow">
                  {lang === 'ar' ? 'إ م' : 'EM'}
                </div>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-ink">{t.hero.nameLines.join(' ')}</p>
                <p className="mt-1 text-mute">{t.hero.title}</p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="chip gap-1.5">
                  <GraduationCap size={14} aria-hidden="true" />
                  {a.badgeLevel}
                </span>
                <span className="chip">{a.badgeMajor}</span>
                <span className="chip gap-1.5">
                  <MapPin size={14} aria-hidden="true" />
                  {t.hero.place}
                </span>
              </div>
            </div>
            </Parallax>
          </Reveal>

          <div className="space-y-5 text-lg leading-relaxed text-mute">
            {a.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
