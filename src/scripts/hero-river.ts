type RGB = [number, number, number];

const readHex = (value: string, fallback: RGB): RGB => {
  const match = /^#([0-9a-f]{6})$/i.exec(value.trim());
  if (!match) return fallback;
  const n = parseInt(match[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (a: RGB, b: RGB, k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k)) as RGB;

const smoothstep = (value: number) => {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
};

export function mountRiver(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const start = performance.now();
  let W = 0,
    H = 0,
    raf = 0,
    visible = false;
  let deep: RGB = [37, 99, 235],
    source: RGB = [15, 183, 154],
    bank = 'rgba(148,163,184,.35)';
  const now = () => (motion.matches ? (performance.now() - start) / 1000 : 0);
  const readColors = () => {
    const cs = getComputedStyle(canvas);
    const dark = document.documentElement.classList.contains('dark');
    deep = readHex(cs.getPropertyValue('--river-deep'), dark ? [96, 165, 250] : [37, 99, 235]);
    source = readHex(cs.getPropertyValue('--river-source'), dark ? [52, 211, 153] : [15, 183, 154]);
    bank = cs.getPropertyValue('--river-bank').trim();
  };
  // The channel sweeps across the lower hero, with a tributary entering from the right.
  const center = (v: number, t: number) =>
    W *
    (0.83 -
      0.42 * v +
      0.14 * Math.sin(v * 6.28 - 0.75) +
      0.048 * Math.sin(v * 9 + 0.7 + t * 0.32) +
      0.025 * Math.sin(v * 6 - t * 0.26));

  const draw = (t: number) => {
    ctx.clearRect(0, 0, W, H);
    const pitch = Math.max(8, W / 96, H / 74);
    for (let y = pitch; y < H - pitch; y += pitch) {
      const v = y / H;
      const mainX = center(v, t);
      const mainWidth = Math.max(4 * pitch, W * (0.035 + 0.13 * v));
      const join = Math.max(0, (v - 0.48) / 0.52);
      const branchX = mainX + W * 0.56 * join ** 1.35;
      const branchWidth = mainWidth * (0.28 + 0.12 * join);
      const color = mix(deep, source, 1 - v);
      const water = `rgb(${color.join(',')})`;

      // A transparent margin plus a gradual loss of both ink and dot size
      // lets individual dots disappear before any side of the canvas.
      const verticalFade = smoothstep((v - 0.08) / 0.17) * smoothstep((H - pitch - y) / (H * 0.23));
      const bankWidth = mainWidth + 4 * pitch;
      const startX = Math.max(pitch, Math.floor((mainX - bankWidth) / pitch) * pitch);
      const endX = Math.min(W - pitch, Math.max(mainX + bankWidth, branchX + branchWidth + 4 * pitch));
      for (let x = startX; x < endX; x += pitch) {
        const mainDistance = Math.abs(x - mainX);
        const branchDistance = Math.abs(x - branchX);
        const main = 1 - (mainDistance / mainWidth) ** 2;
        const branch = join > 0 ? 0.82 * (1 - (branchDistance / branchWidth) ** 2) : 0;
        const strength = Math.max(0, main, branch);
        const bankDistance = Math.min(mainDistance - mainWidth, join > 0 ? branchDistance - branchWidth : Infinity);
        const bankFade = smoothstep(1 - bankDistance / (4 * pitch));
        if (!bankFade) continue;

        const fade = verticalFade * smoothstep((Math.min(x, W - x) - pitch) / (W * 0.08));
        const distance = branch > main && branch > 0 ? branchDistance : mainDistance;
        const crest = 0.5 + 0.5 * Math.cos((y / pitch) * 0.62 - (distance / pitch) * 0.32 + t * 2.8);
        const ink = strength * (0.27 + 0.73 * crest);
        ctx.fillStyle = ink > 0.02 ? water : bank;
        ctx.globalAlpha = fade * bankFade * (ink > 0.02 ? 0.28 + 0.67 * ink : 1);
        ctx.beginPath();
        ctx.arc(x, y, (0.75 + pitch * 0.44 * ink) * Math.sqrt(fade), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  };

  const resize = () => {
    const r = canvas.getBoundingClientRect(),
      d = Math.min(2, devicePixelRatio || 1);
    const width = Math.round(r.width * d),
      height = Math.round(r.height * d);
    if (W === r.width && H === r.height && canvas.width === width && canvas.height === height) return;
    W = r.width;
    H = r.height;
    canvas.width = width;
    canvas.height = height;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    draw(now());
  };
  const loop = () => {
    draw(now());
    raf = requestAnimationFrame(loop);
  };
  const play = () => {
    if (motion.matches && visible && !document.hidden && !raf) raf = requestAnimationFrame(loop);
  };
  const pause = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const onMotion = () => {
    if (motion.matches) play();
    else {
      pause();
      draw(0);
    }
  };
  const onVis = () => (document.hidden ? pause() : play());

  readColors();
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) play();
    else pause();
  });
  io.observe(canvas);
  const mo = new MutationObserver(() => {
    readColors();
    if (!raf) draw(now());
  });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  motion.addEventListener('change', onMotion);
  document.addEventListener('visibilitychange', onVis);
  return () => {
    pause();
    ro.disconnect();
    io.disconnect();
    mo.disconnect();
    motion.removeEventListener('change', onMotion);
    document.removeEventListener('visibilitychange', onVis);
  };
}
