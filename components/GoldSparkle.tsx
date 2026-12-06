"use client";
import { useEffect, useRef } from "react";

// Gold dust on a canvas over the page (used when the envelope's seal is tapped): hundreds of tiny glowing
// gold specks that swirl outward, hang in the air, twinkle and drift down, with a few bright four-point glints.
// Fire one from anywhere: sparkle(x, y, "burst" | "small").

type Mode = "burst" | "small";
type Fx = { x: number; y: number; mode?: Mode };
export const sparkle = (x: number, y: number, mode: Mode = "burst") =>
  window.dispatchEvent(new CustomEvent<Fx>("wedding:sparkle", { detail: { x, y, mode } }));

type Dust = { x: number; y: number; vx: number; vy: number; r: number; life: number; ttl: number; tw: number; ph: number; spin: number; cx: number; cy: number; glint: boolean; tone: number };

// gold tones from pale champagne to deep antique gold
const TONES = ["255,246,214", "255,232,160", "246,214,128", "233,196,106", "212,164,64"];

/** A soft glowing dot, drawn once and stamped (much faster than shadowBlur on hundreds of particles). */
function glowSprite(rgb: string) {
  const c = document.createElement("canvas"); c.width = c.height = 32;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grd.addColorStop(0, "rgba(255,255,240,1)"); grd.addColorStop(0.18, `rgba(${rgb},1)`); grd.addColorStop(0.45, `rgba(${rgb},.35)`); grd.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grd; g.fillRect(0, 0, 32, 32);
  return c;
}

export default function GoldSparkle() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sprites = TONES.map(glowSprite);
    let dust: Dust[] = [], raf = 0, dpr = 1, w = 0, h = 0;
    const size = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1); w = window.innerWidth; h = window.innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
    };
    size();

    const glint = (x: number, y: number, r: number, a: number) => { // four-point star with a hot centre
      ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a;
      const grd = ctx.createLinearGradient(-r, 0, r, 0);
      grd.addColorStop(0, "rgba(255,232,160,0)"); grd.addColorStop(0.5, "rgba(255,250,225,1)"); grd.addColorStop(1, "rgba(255,232,160,0)");
      ctx.fillStyle = grd; ctx.fillRect(-r, -0.6, r * 2, 1.2);
      ctx.rotate(Math.PI / 2); ctx.fillRect(-r, -0.6, r * 2, 1.2);
      ctx.restore();
    };

    const tick = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter"; // light adds up: dense dust glows
      dust = dust.filter((d) => ++d.life < d.ttl && d.y < h + 20);
      for (const d of dust) {
        // swirl around the burst centre at first, then hang and drift down like dust in a sunbeam
        const dx = d.x - d.cx, dy = d.y - d.cy;
        d.vx += -dy * d.spin * 0.0009; d.vy += dx * d.spin * 0.0009;
        d.vx *= 0.955; d.vy = d.vy * 0.955 + 0.012;
        d.x += d.vx + Math.sin(d.life / 40 + d.ph) * 0.12; d.y += d.vy;
        const t = d.life / d.ttl;
        const fade = t < 0.06 ? t / 0.06 : t > 0.6 ? Math.max(0, (1 - t) / 0.4) : 1;
        const tw = 0.55 + 0.45 * Math.sin(d.life / d.tw + d.ph); // twinkle
        const a = fade * tw;
        if (a <= 0.02) continue;
        ctx.globalAlpha = a;
        const s = d.r * 4;
        ctx.drawImage(sprites[d.tone], d.x - s / 2, d.y - s / 2, s, s);
        if (d.glint && tw > 0.85) glint(d.x, d.y, d.r * 5, a * 0.9);
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
      raf = dust.length ? requestAnimationFrame(tick) : 0;
    };
    const start = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const mote = (x: number, y: number, vx: number, vy: number, cx: number, cy: number, ttl: number): Dust => ({
      x, y, vx, vy, cx, cy, ttl, life: 0,
      r: 0.5 + Math.random() ** 2.2 * 1.6, // mostly tiny, a few a little bigger
      tw: 3 + Math.random() * 6, ph: Math.random() * Math.PI * 2, spin: (Math.random() < 0.5 ? -1 : 1) * (0.4 + Math.random()),
      glint: Math.random() < 0.06, tone: (Math.random() * TONES.length) | 0,
    });

    const burst = (x: number, y: number, n: number, power: number) => {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, v = (0.15 + Math.random() ** 0.6) * power;
        dust.push(mote(x, y, Math.cos(a) * v, Math.sin(a) * v - power * 0.15, x, y, 140 + Math.random() * 170));
      }
    };
    const onFx = (e: Event) => {
      const { x, y, mode = "burst" } = (e as CustomEvent<Fx>).detail;
      const k = calm ? 0.15 : 1;
      burst(x, y, Math.round((mode === "small" ? 110 : 320) * k), mode === "small" ? 3.2 : 6.5);
      start();
    };

    window.addEventListener("wedding:sparkle", onFx);
    window.addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wedding:sparkle", onFx);
      window.removeEventListener("resize", size);
    };
  }, []);

  return <canvas ref={ref} className="gold-sparkle" aria-hidden />;
}
