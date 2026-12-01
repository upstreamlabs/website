type RGB = [number, number, number];

const hex = (h: string): RGB => {
  const n = parseInt(h.trim().replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (a: RGB, b: RGB, k: number) =>
  a.map((v, i) => Math.round(v + (b[i] - v) * k)) as RGB;

export function mountRiver(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const start = performance.now();
  let W = 0, H = 0, raf = 0, visible = false;
  let deep: RGB = [37, 99, 235], source: RGB = [15, 183, 154], bank = 'rgba(148,163,184,.35)';
  const now = () => motion.matches ? (performance.now() - start) / 1000 : 0;
  const readColors = () => {
    const cs = getComputedStyle(canvas);
    deep = hex(cs.getPropertyValue('--river-deep'));
    source = hex(cs.getPropertyValue('--river-source'));
    bank = cs.getPropertyValue('--river-bank').trim();
  };
  const center = (y: number, t: number) =>
    W * 0.5 + W * 0.17 * Math.sin(y * 0.012 + t * 0.25) + W * 0.07 * Math.sin(y * 0.031 - t * 0.4);

  const draw = (t: number) => {
    ctx.clearRect(0, 0, W, H);
    const g = Math.max(6.5, W / 30);
    for (let y = g / 2; y < H; y += g) {
      const v = y / H, cx = center(y, t), wid = W * (0.06 + 0.13 * v);
      const jn = 0.48, tw = W * 0.05;
      const tcx = v > jn ? cx + (W * 0.08 - cx) * Math.pow((v - jn) / (1 - jn), 1.4) : null;
      for (let x = g / 2; x < W; x += g) {
        const d = (x - cx) / wid;
        let ins = Math.max(0, 1 - d * d);
        if (tcx !== null) {
          const d2 = (x - tcx) / tw;
          ins = Math.max(ins, Math.max(0, 1 - d2 * d2) * 0.85);
        }
        const near = tcx !== null && Math.abs(x - tcx) < Math.abs(x - cx) ? tcx : cx;
        const wave = 0.5 + 0.5 * Math.sin(y * 0.085 + t * 3.2 - Math.abs(x - near) * 0.06);
        const I = ins * (0.3 + 0.7 * wave);
        ctx.beginPath();
        if (I < 0.03) {
          ctx.fillStyle = bank;
          ctx.arc(x, y, 0.8, 0, Math.PI * 2);
        } else {
          const c = mix(deep, source, 1 - v);
          ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${0.35 + 0.6 * I})`;
          ctx.arc(x, y, 0.7 + g * 0.44 * I, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    }
  };

  const resize = () => {
    const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    const width = Math.round(r.width * d), height = Math.round(r.height * d);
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
  const onVis = () => document.hidden ? pause() : play();

  readColors();
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    visible ? play() : pause();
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
