# Upstream Labs website — design refresh spec

**For:** the coding agents implementing the refresh
**Reviewed:** local build at `http://127.0.0.1:4323/en/` on 30 Nov 2026 (Home, About, Projects, Contact; 1440px and 375px; light and dark; `/cn` spot-checked)
**Repo:** `~/WORKING/Upstream Labs/website/website` — Astro (AstroWind base) + Tailwind
**Companion file:** `upstream-design-refresh.html` — open it in a browser to see every component running. The code in this file is the same code as in that page's "Code" panels.

## How to use this spec

0. **Do not change the logo.** `src/components/Logo.astro`, `public/images/upstream/upstream-white-logo.svg`, `src/assets/favicons/*` and the logo's dark-mode colours stay exactly as they are. No recolouring, no animation, no re-drawing, no resizing. New work is placed around it.
1. Work phase by phase: **A → B → C → D**. Tickets inside a phase are independent and can run in parallel.
2. Every copy change goes into both `/en` and `/cn`.
3. Every animation lives inside `@media (prefers-reduced-motion: no-preference)`. The still frame must look finished.
4. Don't change copy unless a ticket says so. Text marked *suggested copy* needs sign-off from Haochen before shipping.
5. Before closing a ticket, check its **Done when** line at 375, 768, 1024 and 1440px, in light and dark.

---

## 1. What's wrong today (measured)

| ID | Problem | Measurement |
|---|---|---|
| A1 | Contact page is a dead end | `main` contains **0 links**. Email is plain text, "Follow us on X" isn't linked, the six help cards aren't clickable. Join Us, Get in touch, Join our programs and Become a Mentor all lead here. |
| A2 | Five different left edges | At 1440px: copyright 97px, header logo 68px, content 169px, footer logo 247px, footer columns 518px. Content uses `.reading-width` (68rem); `Footer.astro` uses `max-w-7xl mx-auto px-4 sm:px-6` with `lg:text-center` on the logo column; the header row spans the full window. |
| A3 | "Flows Open" turns violet | `.text-gradient` = `linear-gradient(135deg, start, end)` = blue → orange; the sRGB midpoint is greyed violet. `--aw-gradient-mid` (teal) is defined and unused. |
| A4 | Button labels fail contrast | White on the teal end of `.btn-primary` (`#0FB79A`) = **2.54:1**. Dark mode: white on `#60A5FA` = 2.54:1, on `#34D399` = **1.92:1**. `.header-cta-btn` / `.floating-cta-btn` use `rgba(0,200,168,.85)` under white text: same problem. |
| A5 | Muted text below AA | `--aw-color-text-muted: rgb(56 72 98 / 72%)` = **4.11:1** on `#F5F7FC`, used for 14px footer links. |
| A6 | About "values" drawing illegible | Inline SVG in `src/pages/en/about.astro` with 10px text; the Open collaboration card overlaps the "VALUE SYSTEM" label; "Products should expand shared acc…" is clipped; content duplicates the list beside it. |

Also found (P1–P2, covered by tickets below):

- Home's right column is a paragraph and a button floating next to the headline; the page has no picture at all. (C1)
- Home lists all 12 projects in three plain lists, then links to `/projects`, which lists the same 12 again. (C3)
- Stats disagree: Home "12 / 15k+"; About and Projects both repeat "15,000+ / 1,200+ / 12,000+ / 30+". (C2)
- About hero leaves ~45% of the first screen empty. (C6)
- Mobile: the menu button is a solid blue 48px square, the heaviest thing in the header; the two stats stack in one column. (C8)
- Active nav link has no `aria-current`. The `https://camp.upstreamlabs.org` link has three names: "Upstream 2025" (EN header + footer), "源起之道" (CN header), "Upstream 训练营" (CN footer). (B2, C9)
- Every page loads Noto Serif SC from `fonts.googleapis.com` as a render-blocking stylesheet; no element uses it, and Google Fonts is unreliable in mainland China. `@fontsource-variable/inter` is imported and unused. (D1)
- English h1 tracking is −0.058em at 80px; letters in "Flows" touch. (D2)

---

## 2. The motif: water that rises

The logo is a **channel** (a U with a tall left arm and a short right arm) and a **droplet, tip up**, lifting off the short arm. Water moving up is the meaning of "upstream". Every motif below is cut from that mark, and every motion goes **up or outward, never down**.

### Geometry (measured from `public/images/upstream/upstream-white-logo.svg` — reference for the motif only; the logo file is not edited)

```
Channel  M36,72c19.883,0,36-16.117,36-36h-18c0,9.941-8.059,18-18,18s-18-8.059-18-18v-36h-18v36C0,55.883,16.117,72,36,72z
Droplet  M54,18C54,22.971,58.029,27,63,27S72,22.971,72,18C72,9,63,0,63,0S54,9,54,18Z
Droplet, normalised to 18×27 (for icons/masks):  M0 18C0 22.971 4.029 27 9 27S18 22.971 18 18C18 9 9 0 9 0S0 9 0 18Z
Basin (inside of the U, for clipping water):    M18 -10V36A18 18 0 0 0 54 36V-10Z
```

Channel stroke = 18 units, droplet = 18×27, 9 units of air between droplet and short arm.

### The six parts

| Part | What it is | Where it's allowed |
|---|---|---|
| Channel | The U as a container | Rounded Join panel, project logo tiles |
| Droplet | 2:3 teardrop, tip up — the only icon the site invents | Active nav marker, list bullets, chips, loading, back-to-top |
| Rise | Droplets lift and fade | Join panel background only. Max 12 |
| Ripple | Rings that spread and fade | Button press, tile/card hover; idle only on the main Join button |
| Wave | A drifting edge | Only directly above deep sections (Join panel/footer) |
| Flow line | Dashes travelling along a path | Diagrams: Mission water cycle, Training Camp route |

### Rules

- **Water only rises.** No falling drops, drips or pouring loaders.
- **One large water moment per page.** Home: the water cycle (C4). About: the Camp route. Projects/Contact: none.
- **Ripples answer people.** The only idle ripple is on the main Join button.
- **Deep water is a place.** `#07111F` is reserved for the Join panel and the footer, so each page ends "at the source".

### Placement on Home (top → bottom)

| Section | Motif | Ticket |
|---|---|---|
| Header | Logo stays exactly as it is; a small droplet marks the current page | B2 |
| Hero | A decorative halftone river spans the hero background; "Flows Open" blue → teal | C1, A3 |
| Metrics | One stats set, counts up once | C2 |
| Projects | Six individual project cards in a responsive grid with a link to the full directory | C3 |
| Mission | Build → Connect → Sustain as a water cycle | C4 |
| Join | Deep-water panel, rising droplets, idle ring on the button | C5 |
| Footer | Wave edge into the deep pool; add GitHub | C5, A2 |

---

## 3. Tickets

### Phase A — fix first (P0)

#### A1 · Contact page actions
- **Files:** contact page under `src/pages/en/` and `src/pages/cn/`, `src/components/widgets/FeaturesCards.astro` (let items take an `href`)
- **Change:**
  - Program Applications → `https://camp.upstreamlabs.org` (or `mailto:info@upstreamlabs.org?subject=Program%20application`)
  - Become a Mentor → `mailto:info@upstreamlabs.org?subject=Mentoring`
  - Partnership Opportunities → `mailto:info@upstreamlabs.org?subject=Partnership`
  - Media Inquiries → `mailto:info@upstreamlabs.org?subject=Media%20inquiry`
  - Email → `mailto:info@upstreamlabs.org`, keep the address visible as text, add a Copy button
  - Social → `https://x.com/UpstreamLabs_X` (+ GitHub org once the URL is confirmed)
  - Whole card clickable (stretched link, same pattern as `.pcard-link::after` in C3), visible focus ring.
- **Done when:** `main` has ≥ 7 working links; every card has exactly one action; keyboard focus is visible on each.

#### A2 · One container
- **Files:** `src/components/widgets/HeaderNew.astro`, `src/components/widgets/Footer.astro`, `src/assets/styles/tailwind.css`
- **Change:** header row, `main` and footer all use `.reading-width` (`width: calc(100% - 2 * clamp(1.5rem, 5vw, 4.5rem)); max-width: min(64rem, 1088px); margin-inline: auto`). In `Footer.astro` replace `max-w-7xl mx-auto px-4 sm:px-6` with `reading-width`, and remove `lg:text-center` / `lg:justify-center` from the logo column.
- **Note:** only the containers change. `Logo.astro` is not edited, so the logo keeps the spacing it has inside its own box today.
- **Done when:** header row, content, first footer column and copyright share one left edge (±1px) at 375, 1024 and 1440px; right edges of the Join button and the last footer item also line up.

#### A3 · Headline gradient
- **Files:** `src/assets/styles/tailwind.css`
- **Code:**

```css
/* src/assets/styles/tailwind.css — replaces the blue → orange version */
.text-gradient {
  --g1: var(--aw-gradient-start);
  --g3: var(--aw-gradient-mid);
  --g2: color-mix(in oklab, var(--g1), var(--g3));
  background: linear-gradient(100deg, var(--g1), var(--g3));                         /* fallback */
  background: linear-gradient(100deg in oklab, var(--g1) 0%, var(--g2) 25%, var(--g3) 50%, var(--g2) 75%, var(--g1) 100%);
  background-size: 200% 100%;
  -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
}
@media (prefers-reduced-motion: no-preference) {
  .text-gradient { animation: text-flow 9s ease-in-out infinite alternate; }
}
@keyframes text-flow { to { background-position: 100% 0; } }

/* HomePage.astro (D2): letter-spacing -0.058em → -0.04em on the English h1 */
```

- **Done when:** "Flows Open" and "开放流动" show blue → teal with no violet midpoint, in light and dark.

#### A4 · Button contrast (+ B1 tokens, B3 ripple CSS)
- **Files:** `src/assets/styles/tailwind.css`, `src/components/widgets/HeaderNew.astro` (`.header-cta-btn`, `.floating-cta-btn` only)
- **Code:**

```css
/* src/assets/styles/tailwind.css */
.btn-primary {
  /* replace bg-gradient-to-r from-primary to-secondary */
  background-image: var(--grad-button);          /* #2563EB → #0E7490, white text ≥ 5.17:1 */
  color: #fff;
}
.dark .btn-primary { color: #07111F; }            /* dark --grad-button: #93C5FD → #5EEAD4 */

/* HeaderNew.astro: .header-cta-btn and .floating-cta-btn use
   rgba(0,200,168,.85) under white text (≈2:1) — switch both to var(--grad-button). */

.btn-primary, .btn-secondary, [data-ripple] { position: relative; overflow: hidden; isolation: isolate; }
.ripple {
  position: absolute; z-index: -1; border-radius: 50%; pointer-events: none;
  background: radial-gradient(closest-side, color-mix(in oklab, currentColor 38%, transparent), transparent);
  transform: scale(0);
}
@media (prefers-reduced-motion: no-preference) {
  .ripple { animation: ripple 650ms var(--ease-rise) forwards; }
}
@keyframes ripple { to { transform: scale(1); opacity: 0; } }

/* B1 tokens — add next to the --aw-* variables (AstroWind keeps them in src/components/CustomStyles.astro) */
:root {
  --water-50: #EFF6FF;  --water-100: #DBEAFE;  --water-300: #7DD3FC;  --water-400: #38BDF8;
  --water-600: #2563EB; /* = --aw-color-primary */
  --water-700: #0E7490; /* text-safe gradient end */
  --water-teal: #0FB79A; /* = --aw-color-secondary, decoration only */
  --deep-800: #0B1F3A;  --deep-900: #07111F; /* = --aw-color-bg-page-dark */
  --grad-flow: linear-gradient(100deg, #2563EB 0%, #0891B2 55%, #0FB79A 100%);
  --grad-button: linear-gradient(100deg, #2563EB, #0E7490);
  --grad-deep: linear-gradient(165deg, #0B2A5B 0%, #0B1F3A 45%, #07111F 100%);
  --ease-rise: cubic-bezier(.22, .61, .36, 1);
  --ease-spring: cubic-bezier(.34, 1.56, .64, 1);
}
.dark { --grad-button: linear-gradient(100deg, #93C5FD, #5EEAD4); }
```

- **Done when:** every button label is ≥ 4.5:1 across its full gradient in light and dark (white on `#0E7490` = 5.36:1; `#07111F` on `#93C5FD` = 7.4:1).

#### A5 · Muted text contrast
- **Files:** where `--aw-color-text-muted` is defined (AstroWind keeps the `--aw-*` tokens in `src/components/CustomStyles.astro`)
- **Change:** `--aw-color-text-muted: #4F5D75;` (solid, 6.21:1 on `#F5F7FC`, 6.66:1 on white). Leave dark mode (already 6.98:1).
- **Done when:** footer links and stat labels are ≥ 4.5:1.

#### A6 · Replace the About values drawing
- **Files:** `src/pages/en/about.astro`, `src/pages/cn/about.astro`
- **Change:** delete the inline values SVG (the one containing "VALUE SYSTEM" / "Build trust in the open"). Give the three values (Open Collaboration, Public Goods First, Sustainable Growth) the full width as three cards, or reuse the C4 water-cycle component.
- **Done when:** no text under 14px; nothing overlaps; each value appears once.

### Phase B — motif foundation (P1)

#### B1 · Water tokens
- **Files:** `src/components/CustomStyles.astro` (or `:root` in `tailwind.css`)
- **Code:** the `:root` token block in A4 above, plus:

```css
:root {
  --droplet: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 27'%3E%3Cpath d='M0 18C0 22.971 4.029 27 9 27S18 22.971 18 18C18 9 9 0 9 0S0 9 0 18Z'/%3E%3C/svg%3E");
}
```

- **Done when:** all new components use tokens; no hard-coded hex outside the token block.

#### B2 · Nav droplet + `aria-current`
- **Files:** `src/components/widgets/HeaderNew.astro` — nav links only; the logo markup and styles are not touched
- **Code:**

```css
/* HeaderNew.astro — remove the current active underline, then: */
.nav-link { position: relative; }
.nav-link::after {
  content: ""; position: absolute; left: 50%; bottom: -0.2rem;
  width: 0.5rem; height: 0.75rem;
  translate: -50% 4px; scale: 0.2; opacity: 0; transform-origin: 50% 100%;
  background: linear-gradient(180deg, var(--water-300), var(--water-600));
  -webkit-mask: var(--droplet) center / contain no-repeat;
          mask: var(--droplet) center / contain no-repeat;
}
@media (prefers-reduced-motion: no-preference) {
  .nav-link::after { transition: translate 350ms var(--ease-spring), scale 350ms var(--ease-spring), opacity 180ms; }
}
.nav-link:hover::after, .nav-link:focus-visible::after { opacity: .45; scale: .7; translate: -50% 0; }
.nav-link[aria-current="page"] { color: var(--aw-color-primary); }
.nav-link[aria-current="page"]::after { opacity: 1; scale: 1; translate: -50% -2px; }

/* markup: set aria-current on the active top-level link (and its dropdown parent) */
<a class="nav-link" href={href} aria-current={isActive(href) ? 'page' : undefined}>{text}</a>

/* tokens it uses (B1) */
--droplet: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 27'%3E%3Cpath d='M0 18C0 22.971 4.029 27 9 27S18 22.971 18 18C18 9 9 0 9 0S0 9 0 18Z'/%3E%3C/svg%3E");
```

- **Done when:** the old underline is gone; the active top-level link has `aria-current="page"` and a droplet; hover/focus shows a faint preview.

#### B3 · Ripple feedback + `water.ts`
- **Files:** `tailwind.css` (CSS in A4), new `src/scripts/water.ts`, `src/layouts/Layout.astro` (import it)
- **Code:**

```ts
// src/scripts/water.ts — import once from src/layouts/Layout.astro
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

// 1. Ripple from the pointer on buttons
document.addEventListener('pointerdown', (e) => {
  const el = (e.target as Element).closest<HTMLElement>('.btn-primary, .btn-secondary, [data-ripple]');
  if (!el || reduce.matches) return;
  const r = el.getBoundingClientRect();
  const size = Math.max(r.width, r.height) * 2;
  const dot = document.createElement('span');
  dot.className = 'ripple';
  dot.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
  el.append(dot);
  dot.addEventListener('animationend', () => dot.remove());
});

// 2. Pause decorative loops while off screen
const io = new IntersectionObserver((entries) => {
  for (const en of entries) en.target.classList.toggle('is-offscreen', !en.isIntersecting);
});

// ClientRouter fires this on first load and after every navigation
document.addEventListener('astro:page-load', () => {
  document.querySelectorAll('[data-water-loop]').forEach((el) => io.observe(el));
});

/* tailwind.css
.is-offscreen, .is-offscreen * { animation-play-state: paused !important; } */
```

- **Done when:** ripple starts under the pointer on `.btn-primary`, `.btn-secondary`, `[data-ripple]`; no layout shift; nothing under reduced motion; loops with `data-water-loop` pause off screen.

#### B4 · Water primitives
- **Files:** new `src/components/water/WaveEdge.astro`, `src/components/water/RisingDroplets.astro`, `src/components/water/Droplet.astro` (inline SVG of the 18×27 droplet, `aria-hidden`, `currentColor`)
- **Code:**

```astro
---
// src/components/water/WaveEdge.astro — put directly above a deep section
interface Props { color?: string }
const { color = 'var(--deep-900)' } = Astro.props;
---
<div class="wave" aria-hidden="true" style={`color:${color}`} data-water-loop>
  <svg viewBox="0 0 2880 80" preserveAspectRatio="none">
    <path class="w2" d="M0 40C240 12 480 12 720 40S1200 68 1440 40 1920 12 2160 40 2640 68 2880 40V80H0Z" />
    <path class="w1" d="M0 50C240 26 480 26 720 50S1200 74 1440 50 1920 26 2160 50 2640 74 2880 50V80H0Z" />
  </svg>
</div>
<style>
  .wave { position: relative; height: clamp(36px, 5vw, 64px); overflow: hidden; margin-bottom: -1px; }
  .wave svg { position: absolute; inset: 0 auto 0 0; width: 200%; height: 100%; }   /* 2 tiles of 1440 */
  .wave path { fill: currentColor; transform-box: fill-box; }
  .w2 { opacity: .35; }
  @media (prefers-reduced-motion: no-preference) {
    .w1 { animation: drift 22s linear infinite; }
    .w2 { animation: drift 34s linear infinite reverse; }
  }
  @keyframes drift { to { transform: translateX(-50%); } }
</style>

---
// src/components/water/RisingDroplets.astro — inside any position:relative deep panel
interface Props { count?: number; seed?: number }
const { count = 10, seed = 7 } = Astro.props;
let s = seed;
const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
const drops = Array.from({ length: count }, () => ({
  x: (4 + rnd() * 92).toFixed(1), d: (6 + rnd() * 6).toFixed(1), dl: (-rnd() * 12).toFixed(1),
  s: (0.5 + rnd() * 0.8).toFixed(2), sw: Math.round((rnd() - 0.5) * 24),
}));
---
<div class="drops" aria-hidden="true" data-water-loop>
  {drops.map((d) => <i style={`--x:${d.x}%;--d:${d.d}s;--dl:${d.dl}s;--s:${d.s};--sw:${d.sw}px`}></i>)}
</div>
<style>
  .drops { position: absolute; inset: 0; overflow: hidden; pointer-events: none; container-type: size; }
  .drops i { position: absolute; left: var(--x); bottom: -24px; width: calc(10px * var(--s)); height: calc(15px * var(--s));
            background: linear-gradient(180deg, var(--water-300), var(--water-600)); opacity: 0;
            -webkit-mask: var(--droplet) center / contain no-repeat; mask: var(--droplet) center / contain no-repeat; }
  @media (prefers-reduced-motion: no-preference) {
    .drops i { animation: rise var(--d) linear var(--dl) infinite; }
  }
  @keyframes rise {
    0%   { transform: translate(0, 0); opacity: 0; }
    12%  { opacity: .55; }
    50%  { transform: translate(var(--sw), -55cqh); }
    85%  { opacity: .3; }
    100% { transform: translate(0, calc(-100cqh - 24px)); opacity: 0; }
  }
</style>

/* Join panel (HomePage.astro .join / CallToAction.astro): background var(--grad-deep); border-radius 1.5rem;
   text #EAF2FF / #B9C8DE; button = .btn-primary (dark variant) wrapped for the idle ring:
   .ring-cta::before, .ring-cta::after { content:""; position:absolute; inset:-2px; border-radius:inherit;
     border:1.5px solid var(--water-300); opacity:0; animation: ring 3.2s var(--ease-rise) infinite; }
   .ring-cta::after { animation-delay: 1.6s; }
   Footer.astro: <WaveEdge /> above; render <Footer theme="dark" /> (existing prop) so the logo uses its
   current dark-mode version; footer background var(--deep-900); container .reading-width. Logo.astro unchanged. */
```

- **Done when:** each renders standalone, is `aria-hidden`, animates with CSS only, and pauses off screen (`data-water-loop`).

### Phase C — pages (P1–P2)

#### C1 · Full-width halftone river behind the Home hero (C1d)

A broad current winds from the lower hero to a narrow teal source. A tributary meets the main channel around mid-height. Rows of dots form chevrons that travel upstream. The existing “Explore the projects” button links to Featured projects below.

- **Implementation.** `HeroRiver.astro` places a transparent, decorative canvas behind the shared Home content. `hero-river.ts` sizes the channel and its two bends to the canvas and spaces the dot grid for the available width and height.
- **Layout.** At all widths the canvas covers the entire hero. Align the foreground with Featured projects. Set “Where Innovation” / “Flows Open” and “让创新” / “开放流动” on two lines. Give the introduction its own reading measure, followed by the button and the compact two-column metrics.
- **Appearance.** Preserve the light and dark river palettes. Keep the current faint beneath the copy. Reduce dot opacity and radius near the edges, leaving a fully transparent margin before the final row so the current dissolves into the page.

- **Lifecycle and accessibility.** Hide the river from assistive technology. Run one animation loop while motion is allowed, the canvas is in view and the tab is visible. Draw the time-zero frame for reduced motion. Redraw on resize and theme changes. Dispose of observers, listeners and pending frames before each ClientRouter swap.
- **Done when.** Check 375, 768, 1024 and 1440px in both themes and locales. Verify motion preferences, pause and resume, theme changes and navigation away and back. Run Lighthouse on Home for accessibility, CLS and TBT, and check the protected logo and favicon paths.

#### C2 · One stats set
- **Files:** new `src/data/stats.ts` (values + "as of" date), `src/components/widgets/Stats.astro`, `HomePage.astro`, `src/pages/en/about.astro`, `src/pages/en/projects.astro` (+ `/cn`)
- **Change:** one source; render final numbers in HTML; count up over 1.2s once when 60% visible; `font-variant-numeric: tabular-nums`. Show the block once per page (About *or* Projects carries the full set, not both). Phone: 2 columns.
- **Code:**

```ts
// src/components/widgets/Stats.astro — numbers render final in HTML; script only animates
// <b data-count="1200" data-suffix="+">1,200+</b>
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = new Intl.NumberFormat(document.documentElement.lang);
const run = (el: HTMLElement) => {
  const to = Number(el.dataset.count), suf = el.dataset.suffix ?? '';
  const t0 = performance.now();
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / 1200), e = 1 - (1 - k) ** 3;
    el.textContent = fmt.format(Math.round(to * e)) + suf;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
if (!reduce) {
  const io = new IntersectionObserver((list) => list.forEach((en) => {
    if (en.isIntersecting) { run(en.target as HTMLElement); io.unobserve(en.target); }
  }), { threshold: 0.6 });
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => io.observe(el));
}
/* CSS: dd { font-variant-numeric: tabular-nums; white-space: nowrap; } */
```

- **Done when:** the same numbers appear everywhere; no width jump during counting.

#### C3 · Project cards
- **Files:** new `src/components/ui/ProjectCard.astro`, `src/components/widgets/ProjectDirectory.astro`, `src/components/ui/FeatureItem.astro` (remove project/Rapier special cases), `src/data/portfolio.ts`, new `src/data/github-stars.ts`
- **Change:** Home shows all six featured projects as individual cards in editorial order. Use one column on phones, two from 42rem and three from 64rem. Each summary, website link and GitHub link is directly accessible. Keep the link to the complete Projects directory. `portfolio.ts` gains `id`, `repo` (main repo for org URLs like `octos-org`, `hagency-org`), `tags` (from each project's own description, e.g. Dora: Robotics, Rust, ROS 2), and build-time `stars`. Get a square Rapier mark instead of the wordmark image.
- **Code:**

```astro
---
// src/components/ui/ProjectCard.astro  (used by ProjectDirectory.astro on Home and /projects)
import { Icon } from 'astro-icon/components';
interface Props { project: { id: string; title: string; summary: string; logo: string;
  github: string; website?: string; tags?: string[]; stars?: number } }
const { project: p } = Astro.props;
const k = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : `${n}`);
---
<article class="pcard" id={p.id}>
  <span class="ptile"><img src={p.logo} alt="" width="34" height="34" decoding="async" /></span>
  <h3><a class="pcard-link" href={p.website ?? p.github} target="_blank" rel="noopener noreferrer">{p.title}</a></h3>
  <p>{p.summary}</p>
  <div>
    {p.tags && <ul class="tags" role="list">{p.tags.map((t) => <li>{t}</li>)}</ul>}
    <div class="pfoot">
      <a href={p.github} target="_blank" rel="noopener noreferrer"><Icon name="tabler:brand-github" aria-hidden="true" /> GitHub<span class="sr-only"> · {p.title}</span></a>
      {p.stars ? <span class="stars"><Icon name="tabler:star" aria-hidden="true" /> {k(p.stars)}</span> : null}
    </div>
  </div>
</article>

<style>
  .pcard { position: relative; display: grid; grid-template-rows: auto auto 1fr auto; gap: .65rem;
           padding: 1.25rem; border-radius: 1.15rem; background: rgb(255 255 255 / .8);
           border: 1px solid rgb(37 99 235 / .12); }
  :global(.dark) .pcard { background: rgb(255 255 255 / .03); border-color: rgb(148 163 184 / .16); }
  .pcard-link::after { content: ""; position: absolute; inset: 0; border-radius: inherit; } /* whole card clickable */
  .pfoot a { position: relative; z-index: 1; min-height: 44px; display: inline-flex; align-items: center; gap: .35rem; }
  .ptile { position: relative; display: grid; place-items: center; width: 3.25rem; height: 3.25rem;
           border-radius: .95rem; background: var(--water-50); }
  :global(.dark) .ptile { background: rgb(96 165 250 / .1); }
  .ptile img { width: 2.1rem; height: 2.1rem; object-fit: contain; }
  .ptile::before, .ptile::after { content: ""; position: absolute; inset: 0; border-radius: inherit;
           border: 1.5px solid var(--water-600); opacity: 0; }
  @media (prefers-reduced-motion: no-preference) {
    .pcard { transition: translate 350ms var(--ease-rise), border-color 350ms, box-shadow 350ms; }
    .pcard:hover .ptile::before { animation: ring 1.2s var(--ease-rise); }
    .pcard:hover .ptile::after  { animation: ring 1.2s var(--ease-rise) .25s; }
  }
  .pcard:hover, .pcard:focus-within { translate: 0 -3px; border-color: rgb(37 99 235 / .4);
           box-shadow: 0 14px 30px -18px rgb(37 99 235 / .55); }
  @keyframes ring { from { opacity: .6; scale: 1; } to { opacity: 0; scale: 1.8; } }
</style>

/* grid wrapper in ProjectDirectory.astro */
ul { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr)); }

/* src/data/portfolio.ts — add per project:  id, repo: 'dora-rs/dora', tags: ['Robotics','Rust','ROS 2']
   src/data/github-stars.ts — fetched at build, falls back to the last known number */
export async function getStars(repo: string, fallback = 0) {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: import.meta.env.GITHUB_TOKEN ? { Authorization: `Bearer ${import.meta.env.GITHUB_TOKEN}` } : {},
    });
    if (!res.ok) throw new Error(String(res.status));
    return (await res.json()).stargazers_count as number;
  } catch { return fallback; }
}
```

- **Done when:** all logos sit in identical 52px tiles; the card and its GitHub link are both reachable by keyboard; star counts come from GitHub at build with a fallback.

#### C4 · Mission as a water cycle
- **Files:** `HomePage.astro` (`#mission`)
- **Change:** Build ("the spring") → Connect ("the stream") → Sustain ("the return"), with a return path "all commits return upstream" back to Build; a droplet travels the loop. Arrow labels and stage names are *suggested copy*. The existing three descriptions stay in HTML under the drawing. Horizontal ≥ 640px, vertical below.
- **Code:**

```html
<!-- HomePage.astro #mission: horizontal ≥640px -->
<svg class="cycle" viewBox="0 0 960 300" role="img" aria-label="Water cycle: Build flows to Connect, Connect flows to Sustain, and all commits return from Sustain to Build">
  <defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker><path id="cdp" d="M0 18C0 22.971 4.029 27 9 27S18 22.971 18 18C18 9 9 0 9 0S0 9 0 18Z"/></defs>
  <g fill="none" stroke="currentColor" stroke-opacity=".55" stroke-width="2">
    <path class="flow" d="M204 112H424" marker-end="url(#ah)"/>
    <path class="flow" d="M534 112H754" marker-end="url(#ah)"/>
    <path class="flow" d="M810 166C810 248 700 262 480 262S150 248 150 172" marker-end="url(#ah)"/>
  </g>
  <text class="a" x="314" y="98" text-anchor="middle">projects meet people</text>
  <text class="a" x="644" y="98" text-anchor="middle">people become partners</text>
  <text class="a" x="480" y="290" text-anchor="middle">all commits return upstream</text>
  <use href="#cdp" x="-9" y="-13.5" fill="#2563EB"><animateMotion dur="10s" repeatCount="indefinite" path="M150 112H810C810 248 700 262 480 262S150 248 150 112"/></use>
  <circle cx="150" cy="112" r="52" fill="var(--node)" stroke="currentColor" stroke-opacity=".28" stroke-width="1.5"/><text class="n" x="150" y="115" text-anchor="middle">Build</text><text class="t" x="150" y="134" text-anchor="middle">the spring</text><circle cx="480" cy="112" r="52" fill="var(--node)" stroke="currentColor" stroke-opacity=".28" stroke-width="1.5"/><text class="n" x="480" y="115" text-anchor="middle">Connect</text><text class="t" x="480" y="134" text-anchor="middle">the stream</text><circle cx="810" cy="112" r="52" fill="var(--node)" stroke="currentColor" stroke-opacity=".28" stroke-width="1.5"/><text class="n" x="810" y="115" text-anchor="middle">Sustain</text><text class="t" x="810" y="134" text-anchor="middle">the return</text>
</svg>

<!-- vertical <640px -->
<svg class="cycle" viewBox="0 0 340 540" role="img" aria-label="Water cycle: Build flows to Connect, Connect flows to Sustain, and all commits return from Sustain to Build">
  <defs><marker id="ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker><path id="cdp2" d="M0 18C0 22.971 4.029 27 9 27S18 22.971 18 18C18 9 9 0 9 0S0 9 0 18Z"/></defs>
  <g fill="none" stroke="currentColor" stroke-opacity=".55" stroke-width="2">
    <path class="flow" d="M80 126V214" marker-end="url(#ah2)"/>
    <path class="flow" d="M80 316V404" marker-end="url(#ah2)"/>
    <path class="flow" d="M126 460C270 460 300 410 300 270S270 80 130 80" marker-end="url(#ah2)"/>
  </g>
  <text class="a" x="96" y="174">projects meet people</text>
  <text class="a" x="96" y="364">people become partners</text>
  <text class="a" transform="rotate(-90 328 270)" x="328" y="270" text-anchor="middle">all commits return upstream</text>
  <use href="#cdp2" x="-9" y="-13.5" fill="#2563EB"><animateMotion dur="10s" repeatCount="indefinite" path="M80 80V460C270 460 300 410 300 270S270 80 80 80"/></use>
  <circle cx="80" cy="80" r="46" fill="var(--node)" stroke="currentColor" stroke-opacity=".28" stroke-width="1.5"/><text class="n" x="80" y="83" text-anchor="middle">Build</text><text class="t" x="80" y="102" text-anchor="middle">the spring</text><circle cx="80" cy="270" r="46" fill="var(--node)" stroke="currentColor" stroke-opacity=".28" stroke-width="1.5"/><text class="n" x="80" y="273" text-anchor="middle">Connect</text><text class="t" x="80" y="292" text-anchor="middle">the stream</text><circle cx="80" cy="460" r="46" fill="var(--node)" stroke="currentColor" stroke-opacity=".28" stroke-width="1.5"/><text class="n" x="80" y="463" text-anchor="middle">Sustain</text><text class="t" x="80" y="482" text-anchor="middle">the return</text>
</svg>

/* CSS */
.cycle .flow{stroke-dasharray:3 9}
@media (prefers-reduced-motion: no-preference){.cycle .flow{animation:dash 1.4s linear infinite}}
@keyframes dash{to{stroke-dashoffset:-12}}
/* reduced motion: hide the <use> that carries <animateMotion> */
```

- **Variables in the snippet:** `--node` = node fill (light `#EFF6FF`, dark `#12213A`); `--muted` = `var(--aw-color-text-muted)`. Text classes: `.n` 19px/750 currentColor, `.t` 12.5px/600 muted, `.a` 13.5px/500 muted. Show `.cyH` above 640px and `.cyV` below.
- **Done when:** labels never overlap from 360 to 1440px; travelling droplet hidden under reduced motion.

#### C5 · Join panel + footer in deep water
- **Files:** `HomePage.astro` (`.join`), `src/components/widgets/CallToAction.astro` (About/Projects CTAs), `Footer.astro`, `src/navigation.ts`
- **Change:** Join/CTA becomes a deep panel (`var(--grad-deep)`, radius 1.5rem, text `#EAF2FF` / `#B9C8DE`) with `<RisingDroplets />` behind the text and a slow idle ring around the button (`.ring-cta`, see B4 code). `<WaveEdge />` sits directly above the footer; render `<Footer theme="dark" />` (the prop already exists) so the logo shows its current dark-mode version, unchanged; footer background `--deep-900`, text `#C9D6EA`, links `#A9B9D1`. Add the GitHub org link next to X in `socialLinks`.
- **Done when:** panel text ≥ 4.5:1; the wave loops without a seam; footer edges match A2; no edits to the logo.

#### C6 · About: Training Camp route + hero height
- **Files:** `src/pages/en/about.astro`, `/cn`, `src/components/widgets/Steps.astro` / `src/components/ui/Timeline.astro` as needed
- **Change:** draw Upstream Training Camp as a river climbing a mountain: Base Camp (river mouth) → Ascend Camp → Summit Camp (the spring, with the brand droplet). Dashes flow down; a droplet climbs up. Stage descriptions come from camp.upstreamlabs.org (none are invented here). Below 600px hide the SVG labels and show the three names as an HTML row. Make the About hero height follow its content.
- **Code:**

```html
<!-- about.astro, Events & programs → Upstream Training Camp -->
<svg class="cycle route" viewBox="0 0 960 380" role="img" aria-label="Upstream Training Camp as a river climbing a mountain: Base Camp at the river mouth, Ascend Camp halfway up, Summit Camp at the spring">
  <defs><path id="rdp" d="M0 18C0 22.971 4.029 27 9 27S18 22.971 18 18C18 9 9 0 9 0S0 9 0 18Z"/><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7DD3FC"/><stop offset="1" stop-color="#2563EB"/></linearGradient></defs>
  <path d="M0 380V250C110 220 190 168 290 176S500 104 600 92S740 40 812 46S920 112 960 132V380Z" fill="var(--ridge1)"/>
  <path d="M0 380V312C150 292 290 262 410 254S630 214 750 188S900 204 960 222V380Z" fill="var(--ridge2)"/>
  <path d="M70 346C170 338 236 300 300 274S420 230 470 214S590 160 640 130S750 82 800 70" fill="none" stroke="#7DD3FC" stroke-opacity=".55" stroke-width="12" stroke-linecap="round"/>
  <path class="flow" d="M70 346C170 338 236 300 300 274S420 230 470 214S590 160 640 130S750 82 800 70" fill="none" stroke="#2563EB" stroke-width="2.5" stroke-linecap="round"/>
  <use href="#rdp" x="-9" y="-13.5" fill="url(#rg)" transform="scale(.7)"><animateMotion dur="7s" repeatCount="indefinite" path="M70 346C170 338 236 300 300 274S420 230 470 214S590 160 640 130S750 82 800 70"/></use>
  <g class="f-bob"><use href="#rdp" x="791" y="22" fill="url(#rg)"/></g>
  <g fill="var(--bg)" stroke="#2563EB" stroke-width="3"><circle cx="70" cy="346" r="8"/><circle cx="470" cy="214" r="8"/><circle cx="800" cy="70" r="8"/></g>
  <text class="lbl" x="56" y="318">Base Camp</text>
  <text class="lbl" x="486" y="242">Ascend Camp</text>
  <text class="lbl" x="824" y="76">Summit Camp</text><text class="lbl2" x="824" y="95">the source</text>
</svg>

/* the stream flows down (dashes run toward the mouth), the droplet climbs up */
.route .flow{animation-direction:reverse}
/* summit droplet bob, motion-safe only */
@media (prefers-reduced-motion: no-preference){.f-bob{animation:f-bob 3.2s ease-in-out infinite alternate}}
@keyframes f-bob{to{transform:translateY(-3px)}}
```

- **Variables in the snippet:** `--ridge1` (light `#DCEBFF`, dark `#11223B`), `--ridge2` (light `#EEF5FF`, dark `#0C1A2E`), `--bg` = page background. `.lbl` 15px/700 heading colour, `.lbl2` 13px/500 muted. `.f-bob` (summit droplet bob) is defined in the snippet's CSS.
- **Done when:** no first screen is more than ~20% empty; labels readable at every width.

#### C7 · Projects page
- **Files:** `src/pages/en/projects.astro`, `/cn`
- **Change:** use C3 cards; add filter chips All / Infrastructure / Applications with counts (`<button aria-pressed>`); replace the underlined "Featured projects" links with logo chips.
- **Done when:** filters work by keyboard; counts match `portfolio.ts`.

#### C8 · Mobile header
- **Files:** `HeaderNew.astro`, `HomePage.astro`
- **Change:** menu button becomes a 44px ghost button (transparent, 1.5px border, two-line icon); metrics in two columns. Logo untouched.
- **Done when:** at 375px the menu button no longer outweighs the logo; the two stats sit side by side.

#### C9 · Nav labels and links
- **Files:** `src/navigation.ts`, `HomePage.astro`
- **Change:** one name for the camp link: EN "Upstream Training Camp", CN "Upstream 训练营" in both header dropdown and footer (today: "Upstream 2025" / "源起之道" / "Upstream 训练营" — confirm the final names with the team).
- **Done when:** header and footer, EN and CN, name the camp the same way.

### Phase D — polish (P2)

| ID | Change | Files | Done when |
|---|---|---|---|
| D1 | Remove the unused Noto Serif SC Google Fonts stylesheet and the Inter import; add CJK fallbacks: `'Manrope Variable', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', ui-sans-serif, system-ui, sans-serif` | `src/layouts/Layout.astro` / `CommonMeta`, `tailwind.css` | No request to fonts.googleapis.com; CN pages use a CJK sans |
| D2 | English h1 `letter-spacing: -0.058em` → `-0.04em` (CN keeps −0.025em) | `HomePage.astro` | No touching letters in "Flows" |
| D3 | Motion audit: every keyframe behind `no-preference`; every loop carries `data-water-loop` | all water components | OS reduced motion: nothing moves; CLS unchanged |

---

## 4. Rules every ticket follows

- **Reduced motion:** all keyframes inside `@media (prefers-reduced-motion: no-preference)`; SMIL `<animateMotion>` elements hidden under `reduce`.
- **Cheap motion:** transform and opacity only (the headline's `background-position` is the one exception). No animated blur/filters. Loops pause off screen.
- **Contrast:** 4.5:1 text, 3:1 large text and icons. Teal `#0FB79A` is decoration only, never behind text.
- **Decoration is silent:** droplets and waves are `aria-hidden="true"`. Diagrams get `role="img"`, an `aria-label`, and their words repeated in HTML.
- **Touch:** targets ≥ 44px; hover effects also on `:focus-visible`.
- **The logo is off limits:** no edits to `Logo.astro`, `upstream-white-logo.svg`, the favicons or the logo's dark-mode colours.
- **Both languages:** check every component with CN text lengths.

### Reading layout

- Home pairs the mission diagram with its stage descriptions on desktop. The diagram selects its orientation from its own available width. In the vertical drawing the nodes are 88 units across and their centres are 200 units apart. All three connecting captions fit on single lines in both languages. The return path runs outside the captions.
- About focus areas, Programs offerings and FAQ answers use native disclosures. The first topic is expanded on load. Contact actions and the full project directory remain directly available.
- Legal pages keep the full text visible, with stable section anchors and a local table of contents.

### QA before merging each phase

1. 375, 768, 1024, 1440px × light/dark × `/en` and `/cn`.
2. OS reduced motion on: nothing moves; nothing meaningful disappears.
3. Keyboard only: visible focus everywhere; stretched card links don't swallow the GitHub link.
4. Lighthouse: accessibility 100; no new layout shift; TBT no worse.
5. Left edges of header row, content and footer aligned (±1px) at each width.
6. `git diff --stat` shows no changes under `src/components/Logo.astro`, `public/images/upstream/` or `src/assets/favicons/`.
