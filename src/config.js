// ─────────────────────────────────────────────────────────────
//  Edit this file to update links / contact details.
// ─────────────────────────────────────────────────────────────

export const LINKS = {
  github: 'https://github.com/elhammot3eab',
  linkedin: 'https://www.linkedin.com/in/elham-moteab-399b30453/',
  instagram: 'https://www.instagram.com/elham_moteab/',
};

export const CONTACT = {
  // 1) Put the real email here …
  email: 'your.email@example.com',
  // 2) … and set this to true. Until then the email is shown as a placeholder.
  emailConfirmed: false,
  // Optional: a Formspree endpoint (https://formspree.io/f/xxxx). Leave '' to hide the form.
  formEndpoint: '',
};

// Place your CV in /public/cv/ with exactly this name.
export const CV_PATH = 'cv/Elham-Hamdan-Moteab-CV.pdf';

// Order used by presentation mode (each id is a <section id="…">).
export const SECTION_ORDER = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'softskills',
  'education',
  'contact',
];

export const NAV_IDS = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];

// Automatic scrolling speeds, in pixels per second (slow / normal / fast).
export const SCROLL_SPEEDS = [40, 75, 125];

// Background style: 'code' = code being typed, '3d' = the floating 3D shapes scene.
export const BACKGROUND = 'code';
