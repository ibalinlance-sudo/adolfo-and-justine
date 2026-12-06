"use client";
import { useEffect, useRef } from "react";

type P = { x: number; y: number; r: number; vy: number; sway: number; phase: number; a: number; tw: number; hue: 0 | 1 };

/** Glowing particles drifting upward behind a section. Runs only while on screen; static for reduced motion. */
export default function RisingEmbers({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // one soft glow per color, stamped for every particle (cheaper than shadowBlur)
    const sprite = (rgb: string) => {
      const s = document.createElement("canvas");
      s.width = s.height = 64;
      const g = s.getContext("2d")!;
      const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grd.addColorStop(0, `rgba(${rgb},1)`);
      grd.addColorStop(0.18, `rgba(${rgb},.85)`);
      grd.addColorStop(0.45, `rgba(${rgb},.25)`);
      grd.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = grd;
      g.fillRect(0, 0, 64, 64);
      return s;
    };
    const sprites = [sprite("240,206,140"), sprite("255,214,222")]; // gold, blush

    let w = 0, h = 0, parts: P[] = [], raf = 0, last = 0, visible = false;
    const spawn = (anyY: boolean): P => ({
      x: Math.random() * w,
      y: anyY ? Math.random() * h : h + 20 + Math.random() * 40,
      r: 2 + Math.random() * Math.random() * 7,
      vy: 14 + Math.random() * 36,
      sway: 6 + Math.random() * 18,
      phase: Math.random() * Math.PI * 2,
      a: 0.35 + Math.random() * 0.55,
      tw: 0.6 + Math.random() * 1.6,
      hue: Math.random() < 0.78 ? 0 : 1,
    });
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, Math.max(28, (w * h) / 14000)));
      parts = Array.from({ length: n }, () => spawn(true));
    };
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const p of parts) {
        // fade in near the bottom, out near the top, with a gentle twinkle
        const life = Math.min(1, (h - p.y) / (h * 0.15), p.y / (h * 0.3));
        const twinkle = 0.7 + 0.3 * Math.sin(t / 1000 * p.tw + p.phase);
        ctx.globalAlpha = Math.max(0, p.a * life * twinkle);
        const x = p.x + Math.sin(t / 1000 * 0.6 + p.phase) * p.sway, s = p.r * 4;
        ctx.drawImage(sprites[p.hue], x - s / 2, p.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
    };
    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - (last || t)) / 1000);
      last = t;
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        p.y -= p.vy * dt;
        if (p.y < -20) parts[i] = spawn(false);
      }
      draw(t);
      raf = visible ? requestAnimationFrame(tick) : 0;
    };

    resize();
    if (reduce) { draw(0); }
    const ro = new ResizeObserver(() => { resize(); if (reduce) draw(0); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !reduce && !raf) { last = 0; raf = requestAnimationFrame(tick); }
    });
    io.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  return <canvas ref={ref} className={`embers ${className}`} aria-hidden />;
}
