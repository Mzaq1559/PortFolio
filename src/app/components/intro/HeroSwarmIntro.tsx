import { useLayoutEffect } from 'react';

type Point = { x: number; y: number };
type Target = { element: Element; count: number };
type Worker = {
  startAt: number;
  duration: number;
  firstLeg: number;
  points: [Point, Point, Point, Point, Point, Point, Point];
  color: string;
  width: number;
  phase: number;
  previous: Point | null;
  rippleFired: boolean;
  makeRipple: boolean;
};

type Ripple = { x: number; y: number; born: number; color: string };

const COLORS = [
  '#4dbfb0', '#f4a8b8', '#58c4d8', '#a78bfa',
  '#f6bd60', '#ff8f76', '#7da8ff', '#77d7b0',
];

const STORAGE_KEY = 'portfolio-hero-swarm-seen-v1';
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const random = (min: number, max: number) => min + Math.random() * (max - min);
const smooth = (t: number) => {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
};

function pointOnEdge(width: number, height: number): Point {
  const edge = Math.floor(Math.random() * 4);
  if (edge === 0) return { x: random(0, width), y: -random(8, 34) };
  if (edge === 1) return { x: width + random(8, 34), y: random(0, height) };
  if (edge === 2) return { x: random(0, width), y: height + random(8, 34) };
  return { x: -random(8, 34), y: random(0, height) };
}

function cubic(points: [Point, Point, Point, Point], t: number): Point {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return {
    x: a * points[0].x + b * points[1].x + c * points[2].x + d * points[3].x,
    y: a * points[0].y + b * points[1].y + c * points[2].y + d * points[3].y,
  };
}

function makeWorker(target: Target, heroRect: DOMRect, index: number): Worker {
  const rect = target.element.getBoundingClientRect();
  const box = {
    left: rect.left - heroRect.left,
    top: rect.top - heroRect.top,
    right: rect.right - heroRect.left,
    bottom: rect.bottom - heroRect.top,
    width: rect.width,
    height: rect.height,
  };

  const horizontal = box.width >= box.height;
  const entry: Point = horizontal
    ? { x: box.left - random(4, 18), y: random(box.top, Math.max(box.top + 1, box.bottom)) }
    : { x: random(box.left, Math.max(box.left + 1, box.right)), y: box.top - random(4, 18) };
  const exit: Point = horizontal
    ? { x: box.right + random(4, 18), y: random(box.top, Math.max(box.top + 1, box.bottom)) }
    : { x: random(box.left, Math.max(box.left + 1, box.right)), y: box.bottom + random(4, 18) };

  const start = pointOnEdge(heroRect.width, heroRect.height);
  const dx = entry.x - start.x;
  const dy = entry.y - start.y;
  const distance = Math.max(1, Math.hypot(dx, dy));
  const normal = { x: -dy / distance, y: dx / distance };
  const approachBend = random(-0.2, 0.2) * distance;

  const sweepDx = exit.x - entry.x;
  const sweepDy = exit.y - entry.y;
  const sweepDistance = Math.max(1, Math.hypot(sweepDx, sweepDy));
  const sweepNormal = { x: -sweepDy / sweepDistance, y: sweepDx / sweepDistance };
  const sweepBend = random(-0.12, 0.12) * Math.min(sweepDistance, 180);

  const p1 = {
    x: start.x + dx * 0.32 + normal.x * approachBend,
    y: start.y + dy * 0.32 + normal.y * approachBend,
  };
  const p2 = {
    x: entry.x - dx * 0.22 + normal.x * approachBend * 0.45,
    y: entry.y - dy * 0.22 + normal.y * approachBend * 0.45,
  };
  const p3 = {
    x: entry.x + sweepDx * 0.3 + sweepNormal.x * sweepBend,
    y: entry.y + sweepDy * 0.3 + sweepNormal.y * sweepBend,
  };
  const p4 = {
    x: exit.x - sweepDx * 0.3 + sweepNormal.x * sweepBend * 0.5,
    y: exit.y - sweepDy * 0.3 + sweepNormal.y * sweepBend * 0.5,
  };

  return {
    startAt: random(0, 2.35) + index * 0.0008,
    duration: random(2.0, 3.15),
    firstLeg: random(0.34, 0.46),
    points: [start, p1, p2, entry, p3, p4, exit],
    color: COLORS[index % COLORS.length],
    width: random(13, 19),
    phase: random(0, Math.PI * 2),
    previous: null,
    rippleFired: false,
    makeRipple: index % 4 === 0,
  };
}

function collectTargets(hero: HTMLElement, mobile: boolean): Target[] {
  const definitions: Array<[Element | null, number]> = [
    [hero.querySelector('p.font-mono'), mobile ? 2 : 5],
    [hero.querySelector('h1 > span:first-child'), mobile ? 4 : 14],
    [hero.querySelector('h1 > span:nth-child(2)'), mobile ? 3 : 12],
    [hero.querySelector('h2'), mobile ? 2 : 10],
    [hero.querySelector('p.max-w-2xl'), mobile ? 4 : 16],
    [hero.querySelector('button'), mobile ? 3 : 7],
    [hero.querySelector('a[href*="cv/"]'), mobile ? 2 : 7],
    [hero.querySelector('a[aria-label]')?.parentElement ?? null, mobile ? 1 : 9],
    [hero.querySelector('.relative.z-10 .grid > div:nth-child(2) > div'), mobile ? 3 : 20],
  ];

  return definitions
    .filter((entry): entry is [Element, number] => Boolean(entry[0]))
    .map(([element, count]) => ({ element, count }))
    .filter(({ element }) => {
      const rect = element.getBoundingClientRect();
      return rect.width > 2 && rect.height > 2;
    });
}

function drawPointer(ctx: CanvasRenderingContext2D, worker: Worker, point: Point, angle: number) {
  ctx.save();
  ctx.translate(point.x, point.y);
  ctx.rotate(angle * 0.12);
  ctx.shadowColor = worker.color;
  ctx.shadowBlur = 10;
  ctx.fillStyle = worker.color;
  ctx.strokeStyle = 'rgba(255,255,255,0.92)';
  ctx.lineWidth = 1.2;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 13);
  ctx.lineTo(4, 9.5);
  ctx.lineTo(7.5, 16);
  ctx.lineTo(10, 14.6);
  ctx.lineTo(6.8, 8.4);
  ctx.lineTo(13, 8.2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawBackdrop(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, 'rgba(7, 13, 25, 0.985)');
  gradient.addColorStop(0.55, 'rgba(10, 16, 30, 0.985)');
  gradient.addColorStop(1, 'rgba(13, 17, 31, 0.985)');
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = 'rgba(155, 180, 220, 0.055)';
  ctx.lineWidth = 1;
  const gap = 42;
  for (let x = 0; x < width; x += gap) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += gap) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  const glow = ctx.createRadialGradient(width * 0.52, height * 0.45, 8, width * 0.52, height * 0.45, width * 0.65);
  glow.addColorStop(0, 'rgba(77, 191, 176, 0.10)');
  glow.addColorStop(0.55, 'rgba(130, 120, 210, 0.035)');
  glow.addColorStop(1, 'rgba(5, 10, 20, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);
}

export function HeroSwarmIntro() {
  useLayoutEffect(() => {
    const hero = document.querySelector<HTMLElement>('#hero');
    if (!hero) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      // Storage can be unavailable in private browsing; the intro still works.
    }
    const forceReplay = new URLSearchParams(window.location.search).has('replayHeroIntro');
    if (reducedMotion || (alreadySeen && !forceReplay)) return;

    const heroRect = hero.getBoundingClientRect();
    if (heroRect.width < 1 || heroRect.height < 1) return;

    const root = document.createElement('div');
    root.setAttribute('role', 'presentation');
    root.style.cssText = 'position:absolute;inset:0;z-index:40;overflow:hidden;pointer-events:none;';

    const maskCanvas = document.createElement('canvas');
    const cursorCanvas = document.createElement('canvas');
    for (const canvas of [maskCanvas, cursorCanvas]) {
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;';
    }

    const controls = document.createElement('button');
    controls.type = 'button';
    controls.textContent = 'Skip intro';
    controls.setAttribute('aria-label', 'Skip animation and access the portfolio immediately');
    controls.style.cssText = [
      'position:absolute', 'top:max(18px, env(safe-area-inset-top))', 'right:20px',
      'z-index:2', 'pointer-events:auto', 'border:1px solid rgba(255,255,255,.2)',
      'border-radius:999px', 'padding:10px 16px', 'background:rgba(14,20,34,.72)',
      'backdrop-filter:blur(12px)', 'color:#f4f7fb', 'font:500 12px/1.2 ui-sans-serif,system-ui,sans-serif',
      'letter-spacing:.08em', 'text-transform:uppercase', 'cursor:pointer',
      'box-shadow:0 8px 28px rgba(0,0,0,.24)',
    ].join(';');

    root.append(maskCanvas, cursorCanvas, controls);
    hero.append(root);

    const maskCtx = maskCanvas.getContext('2d');
    const cursorCtx = cursorCanvas.getContext('2d');
    if (!maskCtx || !cursorCtx) {
      root.remove();
      return;
    }

    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    let width = hero.clientWidth;
    let height = hero.clientHeight;
    const resizeCanvases = () => {
      width = hero.clientWidth;
      height = hero.clientHeight;
      for (const canvas of [maskCanvas, cursorCanvas]) {
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        canvas.style.width = '100%';
        canvas.style.height = '100%';
      }
      maskCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
      cursorCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
      drawBackdrop(maskCtx, width, height);
    };
    resizeCanvases();

    // The portfolio has its own single-dot pointer; hide it temporarily so the swarm is the only cursor layer.
    const siteCursor = document.querySelector<HTMLElement>('.custom-cursor');
    const previousCursorOpacity = siteCursor?.style.opacity ?? '';
    const previousCursorPriority = siteCursor?.style.getPropertyPriority('opacity') ?? '';
    siteCursor?.style.setProperty('opacity', '0', 'important');

    const mobile = window.matchMedia('(max-width: 700px), (pointer: coarse)').matches;
    let workers: Worker[] = [];
    let animationFrame = 0;
    let startTimer: number | undefined;
    let removed = false;
    let fading = false;
    const ripples: Ripple[] = [];
    let startedAt = 0;
    let finishAt = 0;

    const remember = () => {
      try {
        sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {
        // Ignore unavailable storage.
      }
    };

    const remove = (rememberVisit: boolean) => {
      if (removed) return;
      removed = true;
      cancelAnimationFrame(animationFrame);
      window.clearTimeout(startTimer);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      if (rememberVisit) remember();
      if (siteCursor) {
        if (previousCursorOpacity) {
          siteCursor.style.setProperty('opacity', previousCursorOpacity, previousCursorPriority);
        } else {
          siteCursor.style.removeProperty('opacity');
        }
      }
      root.remove();
    };

    const finish = () => {
      if (fading || removed) return;
      fading = true;
      remember();
      root.style.transition = 'opacity 720ms cubic-bezier(.22,.8,.25,1)';
      root.style.opacity = '0';
      window.setTimeout(() => remove(false), 760);
    };

    const skip = () => remove(true);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') skip();
    };
    const onResize = () => skip();

    controls.addEventListener('click', skip);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });

    const frame = (now: number) => {
      if (removed || fading) return;
      const elapsed = (now - startedAt) / 1000;
      cursorCtx.clearRect(0, 0, width, height);

      for (const worker of workers) {
        const local = (elapsed - worker.startAt) / worker.duration;
        if (local < 0 || local > 1.08) continue;

        const firstLeg = worker.firstLeg;
        let point: Point;
        if (local <= firstLeg) {
          point = cubic(
            [worker.points[0], worker.points[1], worker.points[2], worker.points[3]],
            smooth(local / firstLeg),
          );
        } else {
          point = cubic(
            [worker.points[3], worker.points[4], worker.points[5], worker.points[6]],
            smooth((local - firstLeg) / (1 - firstLeg)),
          );
        }

        point.x += Math.sin(elapsed * 6.2 + worker.phase) * 1.05;
        point.y += Math.cos(elapsed * 5.4 + worker.phase * 1.3) * 0.85;

        maskCtx.save();
        maskCtx.globalCompositeOperation = 'destination-out';
        maskCtx.lineCap = 'round';
        maskCtx.lineJoin = 'round';
        maskCtx.lineWidth = worker.width;
        maskCtx.beginPath();
        if (worker.previous) {
          maskCtx.moveTo(worker.previous.x, worker.previous.y);
          maskCtx.lineTo(point.x, point.y);
        } else {
          maskCtx.arc(point.x, point.y, worker.width * 0.52, 0, Math.PI * 2);
        }
        maskCtx.strokeStyle = 'rgba(0,0,0,1)';
        maskCtx.stroke();
        maskCtx.restore();

        const angle = worker.previous
          ? Math.atan2(point.y - worker.previous.y, point.x - worker.previous.x)
          : 0;
        drawPointer(cursorCtx, worker, point, angle);
        worker.previous = point;

        if (worker.makeRipple && !worker.rippleFired && local >= firstLeg) {
          worker.rippleFired = true;
          ripples.push({ x: worker.points[3].x, y: worker.points[3].y, born: now, color: worker.color });
        }
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const ripple = ripples[i];
        if (!ripple) continue;
        const age = (now - ripple.born) / 700;
        if (age >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        cursorCtx.beginPath();
        cursorCtx.arc(ripple.x, ripple.y, 7 + age * 25, 0, Math.PI * 2);
        cursorCtx.strokeStyle = ripple.color;
        cursorCtx.globalAlpha = (1 - age) * 0.65;
        cursorCtx.lineWidth = 1.4;
        cursorCtx.stroke();
        cursorCtx.globalAlpha = 1;
      }

      if (elapsed >= finishAt + 0.28) {
        finish();
        return;
      }
      animationFrame = requestAnimationFrame(frame);
    };

    // Let the original Motion entrance settle behind the mask, then measure the real final DOM.
    // This keeps the cursor paths aligned with the actual heading, copy, buttons, and Bento panel.
    void document.fonts.ready.then(() => {
      if (removed) return;
      startTimer = window.setTimeout(() => {
        if (removed) return;
        resizeCanvases();
        const settledHeroRect = hero.getBoundingClientRect();
        const targets = collectTargets(hero, mobile);
        let workerIndex = 0;
        workers = targets.flatMap((target) =>
          Array.from({ length: target.count }, () => makeWorker(target, settledHeroRect, workerIndex++)),
        );
        finishAt = workers.reduce((latest, worker) => Math.max(latest, worker.startAt + worker.duration), 0);
        startedAt = performance.now();
        animationFrame = requestAnimationFrame(frame);
      }, 1150);
    });

    return () => remove(false);
  }, []);

  return null;
}
