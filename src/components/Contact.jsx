import { useState } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { CONTACT, LINKS } from '../config.js';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';
import { GithubIcon, InstagramIcon, LinkedinIcon } from './ui/BrandIcons.jsx';

const SOCIALS = [
  { key: 'GitHub', url: LINKS.github, Icon: GithubIcon, handle: 'elhammot3eab' },
  { key: 'LinkedIn', url: LINKS.linkedin, Icon: LinkedinIcon, handle: 'elham-moteab' },
  { key: 'Instagram', url: LINKS.instagram, Icon: InstagramIcon, handle: '@elham_moteab' },
];

const field =
  'w-full rounded-2xl border border-line/20 bg-surface/40 px-4 py-3 text-ink placeholder:text-mute/70 focus:border-accent focus:outline-none';

function ContactForm({ labels }) {
  const [state, setState] = useState('idle'); // idle | sending | ok | fail
  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState('sending');
    try {
      const res = await fetch(CONTACT.formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('failed');
      e.currentTarget.reset();
      setState('ok');
    } catch (err) {
      setState('fail');
    }
  }
  return (
    <form onSubmit={submit} className="mt-8 space-y-4">
      <label className="block">
        <span className="sr-only">{labels.name}</span>
        <input name="name" required placeholder={labels.name} autoComplete="name" className={field} />
      </label>
      <label className="block">
        <span className="sr-only">{labels.email}</span>
        <input name="email" type="email" required placeholder={labels.email} autoComplete="email" className={field} dir="ltr" />
      </label>
      <label className="block">
        <span className="sr-only">{labels.message}</span>
        <textarea name="message" required rows={4} placeholder={labels.message} className={field} />
      </label>
      <button type="submit" disabled={state === 'sending'} className="btn btn-primary disabled:opacity-60">
        {state === 'sending' ? labels.sending : labels.send}
      </button>
      <p role="status" className="text-sm text-mute">
        {state === 'ok' && labels.ok}
        {state === 'fail' && labels.fail}
      </p>
    </form>
  );
}

export default function Contact() {
  const { t } = useApp();
  const c = t.contact;
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="container-x">
        <SectionHeading id="contact-title" eyebrow={c.eyebrow} title={c.title} subtitle={c.text} />

        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <Reveal dir="start">
            <div className="glass h-full p-6 sm:p-8">
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <LinkedinIcon width={18} height={18} />
                {c.cta}
              </a>

              <div className="mt-8 flex items-start gap-4 rounded-2xl border border-line/15 bg-surface/30 p-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
                  <Mail size={20} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm text-mute">{c.emailLabel}</p>
                  {CONTACT.emailConfirmed ? (
                    <a href={`mailto:${CONTACT.email}`} dir="ltr" className="block break-all font-semibold text-ink hover:text-accent">
                      {CONTACT.email}
                    </a>
                  ) : (
                    <>
                      <p dir="ltr" className="break-all font-semibold text-ink/60">
                        {CONTACT.email}
                      </p>
                      <p className="mt-1 text-sm text-mute">{c.emailPending}</p>
                    </>
                  )}
                </div>
              </div>

              {CONTACT.formEndpoint && <ContactForm labels={c.form} />}
            </div>
          </Reveal>

          <Reveal dir="end">
            <div className="glass h-full p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold text-ink">{c.socials}</h3>
              <ul className="mt-6 space-y-3">
                {SOCIALS.map(({ key, url, Icon, handle }) => (
                  <li key={key}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${key} ${handle}`}
                      className="group flex items-center gap-4 rounded-2xl border border-line/15 bg-surface/30 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-accent/10"
                    >
                      <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-wine to-burgundy text-pinksoft transition group-hover:scale-110 dark:from-pinksoft dark:to-rose dark:text-burgundy">
                        <Icon />
                      </span>
                      <span className="flex-1">
                        <span className="block font-semibold text-ink">{key}</span>
                        <span className="block text-sm text-mute" dir="ltr">
                          {handle}
                        </span>
                      </span>
                      <ArrowUpRight size={20} className="text-accent transition group-hover:-translate-y-0.5 rtl:-scale-x-100" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
