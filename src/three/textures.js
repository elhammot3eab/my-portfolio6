import * as THREE from 'three';

const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace';

/** Draws text on a canvas and returns a texture (no external font files needed). */
export function makeTextTexture(text, { color = '#F4B6C2', fontPx = 96, weight = 600, glow = 22 } = {}) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const font = `${weight} ${fontPx}px ${MONO}`;
  ctx.font = font;
  const pad = fontPx * 0.5;
  const w = Math.ceil(ctx.measureText(text).width + pad * 2);
  const h = Math.ceil(fontPx * 1.9);
  canvas.width = w;
  canvas.height = h;
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = color;
  ctx.shadowBlur = glow;
  ctx.fillStyle = color;
  ctx.fillText(text, w / 2, h / 2);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return { tex, aspect: w / h };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** A small "code editor window" used in the hero illustration. */
export function makeCodeTexture(isDark) {
  const W = 1024;
  const H = 640;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  roundRect(ctx, 8, 8, W - 16, H - 16, 40);
  ctx.fillStyle = isDark ? 'rgba(60, 12, 32, 0.78)' : 'rgba(255, 245, 247, 0.9)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = isDark ? 'rgba(244, 182, 194, 0.55)' : 'rgba(139, 41, 72, 0.55)';
  ctx.stroke();

  ['#D98FA3', '#F4B6C2', '#8B2948'].forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(64 + i * 40, 62, 12, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  const kw = isDark ? '#F4B6C2' : '#8B2948';
  const id = isDark ? '#FFF0F3' : '#641D36';
  const str = isDark ? '#D98FA3' : '#B04A6A';
  const dim = isDark ? 'rgba(255,240,243,0.55)' : 'rgba(100,29,54,0.55)';

  const lines = [
    [['class ', kw], ['Developer ', id], [': ', dim], ['Student', str], [' {', dim]],
    [['    string ', kw], ['name = ', id], ['"Elham"', str], [';', dim]],
    [['    void ', kw], ['Build', id], ['() {', dim]],
    [['        Design', id], ['();', dim]],
    [['        Code', id], ['();', dim]],
    [['        Test', id], ['();', dim]],
    [['    }', dim]],
    [['}', dim]],
  ];
  ctx.font = `600 44px ${MONO}`;
  ctx.textBaseline = 'alphabetic';
  lines.forEach((parts, i) => {
    let x = 70;
    const y = 160 + i * 58;
    parts.forEach(([txt, col]) => {
      ctx.fillStyle = col;
      ctx.fillText(txt, x, y);
      x += ctx.measureText(txt).width;
    });
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
