import { useApp } from '../context/AppContext.jsx';
import { LINKS } from '../config.js';
import { GithubIcon, InstagramIcon, LinkedinIcon } from './ui/BrandIcons.jsx';

export default function Footer() {
  const { t } = useApp();
  const year = new Date().getFullYear();
  const links = [
    ['GitHub', LINKS.github, GithubIcon],
    ['LinkedIn', LINKS.linkedin, LinkedinIcon],
    ['Instagram', LINKS.instagram, InstagramIcon],
  ];
  return (
    <footer className="relative border-t border-line/15 px-5 py-10 sm:px-8">
      <div className="container-x flex flex-col items-center justify-between gap-5 text-center text-sm text-mute sm:flex-row sm:text-start">
        <div>
          <p>© {year} {t.hero.nameLines.join(' ')}. {t.footer.rights}</p>
          <p className="mt-1">{t.footer.built}</p>
        </div>
        <ul className="flex gap-3">
          {links.map(([name, url, Icon]) => (
            <li key={name}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="grid size-10 place-items-center rounded-full border border-line/20 text-ink transition hover:border-accent hover:bg-accent/15"
              >
                <Icon width={18} height={18} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
