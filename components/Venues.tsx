"use client";
import SectionBanner from "./SectionBanner";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import qrcode from "qrcode-generator";
import { useWedding, usePhotoSlot } from "./WeddingProvider";

const SLIDE_MS = 5000;

/** Crisp SVG QR code (one path, burgundy on white). */
export function QR({ value, label }: { value: string; label: string }) {
  const { d, size } = useMemo(() => {
    const qr = qrcode(0, "M");
    qr.addData(value);
    qr.make();
    const n = qr.getModuleCount();
    let path = "";
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) path += `M${c} ${r}h1v1h-1z`;
    return { d: path, size: n };
  }, [value]);
  return (
    <svg className="venue-qr" viewBox={`-2 -2 ${size + 4} ${size + 4}`} role="img" aria-label={label} shapeRendering="crispEdges">
      <rect x="-2" y="-2" width={size + 4} height={size + 4} fill="#fff" />
      <path d={d} fill="currentColor" />
    </svg>
  );
}

/** Photo slideshow: soft crossfade with a gentle zoom, every 5 seconds. */
export function VenueSlides({ images, alt, delay }: { images: string[]; alt: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [[idx, prev], setPair] = useState<[number, number | null]>([0, null]);
  const [visible, setVisible] = useState(false);
  const n = images.length;
  const next = () => setPair(([i]) => [(i + 1) % n, i]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id: ReturnType<typeof setInterval>;
    const t = setTimeout(() => { next(); id = setInterval(next, SLIDE_MS); }, delay);
    return () => { clearTimeout(t); clearInterval(id); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, n, delay]);

  return (
    <div ref={ref} className="venue-photo" onClick={() => n > 1 && next()}>
      {images.map((src, i) => (
        // Resized, modern-format copies (the originals are up to 1.7 MB PNGs) fetched up front, so every
        // slide is already in memory when the crossfade reaches it. Uploaded/remote photos pass through untouched.
        <Image key={src + i} src={src} alt={i === 0 ? alt : ""} fill sizes="(min-width: 820px) 470px, 100vw" quality={78}
          loading="eager" fetchPriority={i === 0 ? "auto" : "low"} unoptimized={!src.startsWith("/")}
          className={i === idx ? "on" : i === prev ? "prev" : ""} />
      ))}
    </div>
  );
}

type V = ReturnType<typeof useWedding>["ceremony"];

function Venue({ v, i, wide }: { v: V; i: number; wide?: boolean }) {
  const slot = usePhotoSlot(v.image);
  const images = v.images?.length ? v.images : [slot.d ?? slot.m].filter(Boolean) as string[];
  return (
    <article className={`venue reveal d${i + 1} ${wide ? "venue-wide" : ""}`}>
      {images.length > 0 && <VenueSlides images={images} alt={v.name} delay={SLIDE_MS} />}
      <div className="venue-body">
        <div className="venue-top">
          <span className="venue-label">{v.label}</span>
          <span className="venue-time">{v.time}</span>
        </div>
        <h3 className="venue-name">{v.name}</h3>
        {v.address && <p className="venue-addr">{v.address}</p>}
        {v.note && <p className="venue-note">{v.note}</p>}

        {v.mapUrl && (
          <div className="venue-map">
            <QR value={v.mapUrl} label={`QR code: directions to ${v.name}`} />
            <div className="venue-map-text">
              <p className="venue-scan">Scan the code or</p>
              <a className="venue-btn" href={v.mapUrl} target="_blank" rel="noopener noreferrer">
                <span>Get Directions</span>
                <svg viewBox="0 0 24 24" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
              <p className="venue-via">opens in Google Maps</p>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default function Venues() {
  const wedding = useWedding();
  const { ceremony: c, reception: r } = wedding;
  // same place for both → one card: "Ceremony & Reception", the ceremony time and the reception after it
  const same = !!c.name.trim() && c.name.trim().toLowerCase() === r.name.trim().toLowerCase();
  const combined: V | null = same ? {
    ...c, label: `${c.label} & ${r.label}`,
    images: c.images?.length ? c.images : r.images,
    note: r.time ? `The ceremony begins at ${c.time}; the reception ${r.time.charAt(0).toLowerCase()}${r.time.slice(1)} at the same venue.` : "",
  } : null;

  return (
    <section id="details" className="section sec-ivory grain">
      <div className="container">
        <SectionBanner slot="venues" className="is-first">
          <p className="eyebrow">Ceremony and Reception</p>
          <h2 className="title">Where our new chapter begins</h2>
          <div className="rule" />
          <p className="sec-intro">We would be delighted to have you witness our exchange of vows and join us as we celebrate this beautiful milestone.</p>
        </SectionBanner>

        <div className={`venues ${combined ? "is-combined" : ""}`}>
          {combined ? <Venue v={combined} i={0} wide />
            : [c, r].map((v, i) => <Venue key={v.label} v={v} i={i} />)}
        </div>

        {wedding.schedule.length > 0 && (
          <div className="schedule">
            <SectionBanner slot="schedule">
              <p className="eyebrow">Order of the Day</p>
              <h2 className="title">A Day to Remember</h2>
              <p className="sec-intro">Here&rsquo;s the glimpse of what we&rsquo;ve prepared for our special day.</p>
            </SectionBanner>
            <ol className="tl reveal" style={{ ["--n" as string]: wedding.schedule.length }}>
              {wedding.schedule.map((s, i) => (
                <li key={s.label + i} style={{ ["--i" as string]: i }}>
                  <span className="tl-time">{s.time}</span>
                  <span className="tl-dot" aria-hidden />
                  <span className="tl-text">
                    <span className="tl-label">{s.label}</span>
                    {s.note && <span className="tl-note">{s.note}</span>}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {(wedding.activities?.items ?? []).some((a) => a.title || a.text) && (
          <div className="acts">
            <SectionBanner slot="activities">
              <p className="eyebrow">While You Wait</p>
              <h2 className="title">{wedding.activities.title}</h2>
              {wedding.activities.intro && <p className="sec-intro">{wedding.activities.intro}</p>}
            </SectionBanner>
            <ol className="acts-list">
              {wedding.activities.items.filter((a) => a.title || a.text).map((a, i) => (
                <li key={a.title + i} className={`act reveal d${Math.min(i, 3) + 1}`}>
                  <span className="act-n" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                  {a.title && <h3 className="act-title">{a.title}</h3>}
                  {a.text && <p className="act-text">{a.text}</p>}
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
