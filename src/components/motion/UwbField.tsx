import {useEffect, useRef} from 'react';

/**
 * A live, stylised view of Ultra-Wideband (UWB) ranging — the core idea behind the
 * UWB Rover project. Four anchor nodes send out range pulses; each pulse expands until
 * it reaches the rover, "locks" a dashed range line, and updates the measured distance.
 * When the visitor hovers over the field, the rover follows their cursor.
 *
 * - Pauses itself when scrolled off-screen.
 * - Draws a single static frame when the visitor prefers reduced motion.
 * - Purely decorative: hidden from assistive tech and never captures pointer events.
 */

interface UwbFieldProps {
  /** "hero" = full-strength HUD over a photo, "calm" = quieter background treatment. */
  variant?: 'hero' | 'calm';
  className?: string;
}

interface Bounds {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

const BOUNDS: Record<NonNullable<UwbFieldProps['variant']>, Bounds> = {
  hero: {xMin: 0.08, xMax: 0.92, yMin: 0.14, yMax: 0.82},
  // Calm variant sits in the lower-right so headings, copy and counters stay clean.
  calm: {xMin: 0.66, xMax: 0.96, yMin: 0.36, yMax: 0.86},
};

const ANCHOR_IDS = ['A1', 'A2', 'A3', 'A4'] as const;
/** Visual scale: the anchor rectangle is treated as 8 metres wide. */
const AREA_METERS = 8;
/** Seconds for one full ranging cycle per anchor (anchors are staggered by a quarter). */
const CYCLE = 3.6;
/** Fraction of each cycle spent expanding the pulse before it "hits" the rover. */
const TRAVEL = 0.34;
const TRAIL_LENGTH = 70;
const MONO = '10px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';

const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function UwbField({variant = 'hero', className = ''}: UwbFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const b = BOUNDS[variant];
    const gain = variant === 'calm' ? 0.7 : 1;

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    let last = 0;
    let clock = 0;

    const rover = {x: 0, y: 0, heading: 0, ready: false};
    const pointer = {x: 0, y: 0, at: -Infinity};
    const trail: {x: number; y: number}[] = [];
    const latched = ANCHOR_IDS.map(() => ({cycle: -999, meters: 0}));

    const anchorPos = (i: number) => {
      const right = i === 1 || i === 2;
      const bottom = i === 2 || i === 3;
      return {
        x: (right ? b.xMax : b.xMin) * w,
        y: (bottom ? b.yMax : b.yMin) * h,
        dx: right ? -1 : 1,
        dy: bottom ? -1 : 1,
      };
    };

    const autoPos = (t: number) => {
      const cx = ((b.xMin + b.xMax) / 2) * w;
      const cy = ((b.yMin + b.yMax) / 2) * h;
      const hx = ((b.xMax - b.xMin) / 2) * w;
      const hy = ((b.yMax - b.yMin) / 2) * h;
      return {
        x: cx + hx * (0.6 * Math.sin(t * 0.21) + 0.2 * Math.sin(t * 0.53 + 1.3)),
        y: cy + hy * (0.58 * Math.sin(t * 0.29 + 0.9) + 0.18 * Math.sin(t * 0.71)),
      };
    };

    const update = (dt: number) => {
      const auto = autoPos(clock);
      if (!rover.ready) {
        rover.x = auto.x;
        rover.y = auto.y;
        rover.ready = true;
      }

      const live = clock - pointer.at < 2.2;
      const tx = live ? pointer.x : auto.x;
      const ty = live ? pointer.y : auto.y;
      const k = 1 - Math.exp(-dt * (live ? 5 : 2.5));

      const px = rover.x;
      const py = rover.y;
      rover.x += (tx - rover.x) * k;
      rover.y += (ty - rover.y) * k;

      const vx = rover.x - px;
      const vy = rover.y - py;
      if (vx * vx + vy * vy > 0.0004) {
        const diff = Math.atan2(vy, vx) - rover.heading;
        rover.heading += Math.atan2(Math.sin(diff), Math.cos(diff)) * Math.min(1, dt * 6);
      }

      trail.push({x: rover.x, y: rover.y});
      if (trail.length > TRAIL_LENGTH) trail.shift();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const unit = (w * (b.xMax - b.xMin)) / AREA_METERS;
      const blue = (a: number) => `rgba(96,165,250,${a})`;
      const pale = (a: number) => `rgba(191,219,254,${a})`;

      // Survey boundary between the four anchors.
      ctx.save();
      ctx.setLineDash([3, 7]);
      ctx.lineWidth = 1;
      ctx.strokeStyle = pale(0.16 * gain);
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = anchorPos(i);
        if (i === 0) ctx.moveTo(a.x, a.y);
        else ctx.lineTo(a.x, a.y);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Rover path trace (fades toward the tail).
      if (trail.length > 2) {
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        for (let i = 1; i < trail.length; i++) {
          const a = (i / trail.length) * 0.5 * gain;
          ctx.strokeStyle = blue(a);
          ctx.beginPath();
          ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
          ctx.lineTo(trail[i].x, trail[i].y);
          ctx.stroke();
        }
      }

      // Anchors: pulse, range line, label.
      ctx.font = MONO;
      ANCHOR_IDS.forEach((id, i) => {
        const a = anchorPos(i);
        const dist = Math.hypot(rover.x - a.x, rover.y - a.y);

        const phaseT = (clock - (i * CYCLE) / 4) / CYCLE;
        const cycleIdx = Math.floor(phaseT);
        const p = phaseT - cycleIdx;
        const travelP = Math.min(p / TRAVEL, 1);
        const lock = p >= TRAVEL ? Math.max(0, 1 - (p - TRAVEL) / 0.4) : 0;

        if (latched[i].cycle === -999) latched[i].meters = dist / unit;
        if (p >= TRAVEL && latched[i].cycle !== cycleIdx) {
          latched[i] = {cycle: cycleIdx, meters: dist / unit};
        }

        // Range line (dashed). Brightens when the pulse "locks" onto the rover.
        ctx.save();
        ctx.setLineDash([4, 6]);
        ctx.lineWidth = 1;
        ctx.strokeStyle = blue((0.14 + 0.5 * lock) * gain);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(rover.x, rover.y);
        ctx.stroke();
        ctx.restore();

        // Expanding pulse ring that travels exactly as far as the rover.
        if (p < TRAVEL) {
          ctx.lineWidth = 1.25;
          ctx.strokeStyle = blue((0.1 + 0.3 * travelP) * gain);
          ctx.beginPath();
          ctx.arc(a.x, a.y, easeOutCubic(travelP) * dist, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Flash around the rover on a successful range.
        if (lock > 0) {
          ctx.lineWidth = 1.25;
          ctx.strokeStyle = blue(lock * 0.6 * gain);
          ctx.beginPath();
          ctx.arc(rover.x, rover.y, 8 + (1 - lock) * 22, 0, Math.PI * 2);
          ctx.stroke();

          const glow = ctx.createRadialGradient(a.x, a.y, 0, a.x, a.y, 20);
          glow.addColorStop(0, blue(lock * 0.35 * gain));
          glow.addColorStop(1, blue(0));
          ctx.fillStyle = glow;
          ctx.fillRect(a.x - 20, a.y - 20, 40, 40);
        }

        // Anchor marker.
        ctx.lineWidth = 1.25;
        ctx.strokeStyle = pale(0.85 * gain);
        ctx.strokeRect(a.x - 4.5, a.y - 4.5, 9, 9);
        ctx.fillStyle = pale((0.5 + 0.5 * lock) * gain);
        ctx.fillRect(a.x - 1.5, a.y - 1.5, 3, 3);

        // Labels (id + last measured distance).
        ctx.textAlign = a.dx === 1 ? 'left' : 'right';
        const lx = a.x - a.dx * 4;
        const [yId, yMeters] = a.dy === 1 ? [a.y + 22, a.y + 34] : [a.y - 34, a.y - 22];
        ctx.fillStyle = pale(0.85 * gain);
        ctx.fillText(id, lx, yId);
        ctx.fillStyle = pale((0.5 + 0.35 * lock) * gain);
        ctx.fillText(`${latched[i].meters.toFixed(2)} m`, lx, yMeters);
      });

      // Rover: soft halo, heading arrow, coordinate read-out.
      const pulse = 0.75 + 0.25 * Math.sin(clock * 3);
      const halo = ctx.createRadialGradient(rover.x, rover.y, 0, rover.x, rover.y, 28);
      halo.addColorStop(0, blue(0.42 * pulse * gain));
      halo.addColorStop(1, blue(0));
      ctx.fillStyle = halo;
      ctx.fillRect(rover.x - 28, rover.y - 28, 56, 56);

      ctx.save();
      ctx.translate(rover.x, rover.y);
      ctx.rotate(rover.heading);
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(-5.5, 5);
      ctx.lineTo(-2.5, 0);
      ctx.lineTo(-5.5, -5);
      ctx.closePath();
      ctx.fillStyle = 'rgba(147,197,253,0.98)';
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.stroke();
      ctx.restore();

      ctx.textAlign = 'left';
      ctx.fillStyle = pale(0.8 * gain);
      const rx = (rover.x - b.xMin * w) / unit;
      const ry = (rover.y - b.yMin * h) / unit;
      const tagX = rover.x + 14 > w - 90 ? rover.x - 14 - 74 : rover.x + 14;
      ctx.fillText(`${rx.toFixed(2)}, ${ry.toFixed(2)}`, tagX, rover.y - 12);
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      clock += dt;
      update(dt);
      draw();
      if (running) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || reduceMotion) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const renderStatic = () => {
      clock = 6.2;
      rover.ready = false;
      trail.length = 0;
      const steps = 40;
      for (let s = steps; s >= 0; s--) {
        clock = 6.2 - s * 0.08;
        update(0.016);
      }
      clock = 6.2;
      draw();
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rover.ready = false;
      trail.length = 0;
      if (reduceMotion) renderStatic();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
      const padX = (b.xMax - b.xMin) * w * 0.1;
      const padY = (b.yMax - b.yMin) * h * 0.1;
      pointer.x = clamp(x, b.xMin * w + padX, b.xMax * w - padX);
      pointer.y = clamp(y, b.yMin * h + padY, b.yMax * h - padY);
      pointer.at = clock;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    const intersection = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      {threshold: 0}
    );
    intersection.observe(canvas);

    if (!reduceMotion) window.addEventListener('pointermove', onPointerMove, {passive: true});

    return () => {
      stop();
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block w-full h-full pointer-events-none ${className}`}
    />
  );
}
