import { motion } from 'framer-motion';
import { Building2, Code2, GraduationCap, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

export default function Education() {
  const { t } = useApp();
  const e = t.education;
  const rows = [
    { icon: Building2, label: e.labels.institution, value: e.institution },
    { icon: MapPin, label: e.labels.location, value: e.location },
    { icon: Code2, label: e.labels.major, value: e.major },
    { icon: GraduationCap, label: e.labels.level, value: e.level },
  ];
  return (
    <section id="education" aria-labelledby="education-title" className="section">
      <div className="container-x">
        <SectionHeading id="education-title" eyebrow={e.eyebrow} title={e.title} />
        <div className="relative max-w-3xl ps-16">
          <span aria-hidden="true" className="absolute inset-y-2 start-[19px] w-px bg-gradient-to-b from-accent/70 to-transparent" />
          <span className="absolute start-0 top-5 grid size-10 place-items-center" aria-hidden="true">
            <motion.span
              className="absolute inset-0 rounded-full bg-accent/40"
              animate={{ scale: [1, 1.7], opacity: [0.6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
            />
            <span className="relative grid size-10 place-items-center rounded-full bg-gradient-to-br from-wine to-burgundy text-pinksoft shadow-glow">
              <GraduationCap size={18} />
            </span>
          </span>

          <Reveal dir="start">
            <div className="glass p-6 sm:p-8">
              <span className="chip">{e.now}</span>
              <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">{e.institution}</h3>
              <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                {rows.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3 rounded-2xl border border-line/10 bg-surface/30 p-4">
                    <Icon size={20} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <dt className="text-sm text-mute">{label}</dt>
                      <dd className="font-semibold text-ink">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
