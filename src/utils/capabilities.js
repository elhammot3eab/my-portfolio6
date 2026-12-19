// Decides whether the heavy WebGL background should run on this device.
function detect() {
  if (typeof window === 'undefined') return { enable3D: false, lite: true };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let webgl = false;
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    webgl = !!(window.WebGLRenderingContext && gl);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch (e) {
    webgl = false;
  }
  const small = window.matchMedia('(max-width: 768px)').matches;
  const lowCpu = (navigator.hardwareConcurrency || 8) <= 2;
  const lowMem = (navigator.deviceMemory || 8) <= 2;
  return {
    enable3D: webgl && !reduced && !(lowCpu && lowMem),
    lite: small || lowCpu || lowMem,
  };
}

export const caps = detect();
