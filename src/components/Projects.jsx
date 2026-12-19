import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { LINKS } from '../config.js';
import Reveal from './ui/Reveal.jsx';
import Parallax from './ui/Parallax.jsx';
import SectionHeading from './ui/SectionHeading.jsx';
import { GithubIcon } from './ui/BrandIcons.jsx';
import Volunteering from './Volunteering.jsx';

/* Illustrations are drawn from the project descriptions only: no screenshots are claimed. */
function PreviewNetwork() {
  const nodes = [[52, 46], [268, 40], [58, 142], [266, 142], [160, 24], [160, 158]];
  const hub = [160, 91];
  return (
    <svg viewBox="0 0 320 182" className="h-full w-full" role="img" aria-hidden="true">
      {nodes.map(([x, y], i) => (
        <line key={i} x1={hub[0]} y1={hub[1]} x2={x} y2={y} className="stroke-accent/45" strokeWidth="1.5" strokeDasharray="4 5" />
      ))}
      <line x1="52" y1="46" x2="160" y2="24" className="stroke-accent/25" />
      <line x1="268" y1="40" x2="266" y2="142" className="stroke-accent/25" />
      <line x1="58" y1="142" x2="160" y2="158" className="stroke-accent/25" />
      {nodes.map(([x, y], i) => (
        <g key={`n${i}`} transform={`translate(${x} ${y})`}>
          <circle r="15" className="fill-accent/15 stroke-accent/60" strokeWidth="1.5" />
          <path d="M-5 0h10M0 -5v10" className="stroke-accent" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}
      <circle cx={hub[0]} cy={hub[1]} r="22" className="fill-accent/25 stroke-accent" strokeWidth="2" />
      <circle cx={hub[0]} cy={hub[1]} r="8" className="fill-accent" />
      {nodes.map(([x, y], i) => (
        <circle key={`p${i}`} r="3.2" className="fill-accent2">
          <animateMotion dur={`${2.6 + i * 0.35}s`} repeatCount="indefinite" path={`M${x},${y} L${hub[0]},${hub[1]}`} />
        </circle>
      ))}
    </svg>
  );
}

function PreviewApp() {
  return (
    <svg viewBox="0 0 320 182" className="h-full w-full" role="img" aria-hidden="true">
      <rect x="14" y="12" width="292" height="158" rx="14" className="fill-surface/40 stroke-accent/50" strokeWidth="1.5" />
      <line x1="14" y1="40" x2="306" y2="40" className="stroke-accent/30" />
      {[30, 46, 62].map((x, i) => (
        <circle key={x} cx={x} cy="26" r="4" className={i === 0 ? 'fill-accent' : 'fill-accent2/70'} />
      ))}
      <rect x="24" y="50" width="62" height="110" rx="8" className="fill-accent/15" />
      {[62, 80, 98].map((y) => (
        <rect key={y} x="34" y={y} width="42" height="7" rx="3.5" className="fill-accent/50" />
      ))}
      <rect x="98" y="50" width="130" height="14" rx="5" className="fill-accent/30" />
      {[72, 90, 108, 126, 144].map((y, i) => (
        <g key={y}>
          <rect x="98" y={y} width="130" height="12" rx="4" className={i % 2 ? 'fill-accent/10' : 'fill-accent/18'} />
          <rect x="104" y={y + 4} width={36 + ((i * 17) % 40)} height="4" rx="2" className="fill-accent/55" />
        </g>
      ))}
      {/* database */}
      <g transform="translate(266 84)">
        <ellipse cx="0" cy="-24" rx="24" ry="8" className="fill-accent/30 stroke-accent" strokeWidth="1.5" />
        <path d="M-24 -24v18c0 4.4 10.7 8 24 8s24-3.6 24-8v-18" className="fill-accent/15 stroke-accent" strokeWidth="1.5" />
        <path d="M-24 -6v18c0 4.4 10.7 8 24 8s24-3.6 24-8v-18" className="fill-accent/15 stroke-accent" strokeWidth="1.5" />
        <path d="M-24 12v18c0 4.4 10.7 8 24 8s24-3.6 24-8v-18" className="fill-accent/15 stroke-accent" strokeWidth="1.5" />
      </g>
      <path d="M228 96h14" className="stroke-accent" strokeWidth="2" strokeDasharray="3 3" />
    </svg>
  );
}

function PreviewRoad() {
  return (
    <svg viewBox="0 0 320 182" className="h-full w-full" role="img" aria-hidden="true">
      <path d="M-10 150 Q110 110 190 128 T340 70" className="fill-none stroke-accent/35" strokeWidth="34" strokeLinecap="round" />
      <path d="M-10 150 Q110 110 190 128 T340 70" className="fill-none stroke-accent/70" strokeWidth="2" strokeDasharray="10 10" />
      <g transform="translate(96 112)">
        <rect x="-26" y="-10" width="52" height="18" rx="6" className="fill-accent/40 stroke-accent" strokeWidth="1.5" />
        <path d="M-15 -10l7 -11h16l7 11" className="fill-accent/25 stroke-accent" strokeWidth="1.5" />
        <circle cx="-14" cy="9" r="5" className="fill-bg stroke-accent" strokeWidth="2" />
        <circle cx="14" cy="9" r="5" className="fill-bg stroke-accent" strokeWidth="2" />
      </g>
      <g transform="translate(232 54)">
        <circle r="30" className="fill-accent2/15 stroke-accent2/50" strokeWidth="1.5">
          <animate attributeName="r" values="22;34;22" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0.2;1" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <circle r="17" className="fill-accent stroke-accent" strokeWidth="1.5" />
        <text y="4" textAnchor="middle" className="fill-bg" style={{ font: '700 10px sans-serif' }}>SOS</text>
      </g>
    </svg>
  );
}

const PREVIEWS = [PreviewNetwork, PreviewRoad];

function ProjectCard({ project, index, badge, focus }) {
  const reduce = useReducedMotion();
  const Preview = PREVIEWS[index];
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [9, -9]), { stiffness: 160, damping: 16 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-9, 9]), { stiffness: 160, damping: 16 });

  const onMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Reveal delay={index * 0.15} dir={index === 0 ? 'start' : 'end'}>
      <Parallax offset={index === 0 ? 24 : 12} className="h-full [perspective:1200px]">
      <motion.article
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="glass group relative flex h-full flex-col overflow-hidden p-6 transition-colors duration-300 hover:border-accent/60 sm:p-7"
      >
        <div
          className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line/15 bg-gradient-to-br from-accent/10 to-transparent"
          style={{ transform: 'translateZ(36px)' }}
        >
          <Preview />
        </div>

        <div className="mt-6 flex flex-1 flex-col" style={{ transform: 'translateZ(22px)' }}>
          <span className="chip w-fit">{project.status || badge}</span>
          <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-ink">{project.title}</h3>
          <p className="mt-3 leading-relaxed text-mute">{project.desc}</p>

          <p className="mt-5 text-sm font-semibold text-accent">{focus}</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="chip transition group-hover:border-accent/60">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </motion.article>
      </Parallax>
    </Reveal>
  );
}

export default function Projects() {
  const { t } = useApp();
  const p = t.projects;
  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="container-x">
        <SectionHeading id="projects-title" eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />
        <div className="grid gap-8 lg:grid-cols-2">
          {p.items.map((item, i) => (
            <ProjectCard key={item.title} project={item} index={i} badge={p.badge} focus={p.focus} />
          ))}
        </div>
        <Reveal className="mt-10">
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <GithubIcon width={18} height={18} />
            {p.more}
            <ArrowUpRight size={18} aria-hidden="true" className="rtl:-scale-x-100" />
          </a>
        </Reveal>

        <Volunteering />
      </div>
    </section>
  );
}
