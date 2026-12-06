"use client";
import { useWedding, usePhotoSlot } from "./WeddingProvider";
import { QR, VenueSlides } from "./Venues";
import Photo from "./Photo";
import type { Hotel, Place } from "@/lib/wedding";

function HotelCard({ h, i }: { h: Hotel; i: number }) {
  const images = (h.images ?? []).filter(Boolean);
  return (
    <article className={`venue reveal d${(i % 3) + 1}`}>
      {images.length > 0 && <VenueSlides images={images} alt={h.name} delay={5000 + i * 1200} />}
      <div className="venue-body">
        <div className="venue-top">
          <span className="venue-label">Recommended Stay</span>
        </div>
        <h3 className="venue-name">{h.name}</h3>
        {h.address && <p className="venue-addr">{h.address}</p>}
        {h.note && <p className="stay-note">{h.note}</p>}
        {h.mapUrl && (
          <div className="venue-map">
            <QR value={h.mapUrl} label={`QR code: directions to ${h.name}`} />
            <div className="venue-map-text">
              <p className="venue-scan">Scan the code or</p>
              <a className="venue-btn" href={h.mapUrl} target="_blank" rel="noopener noreferrer">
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

/** A nearby spot the couple recommends: a small card with what it is, the area and a map link. */
function PlaceCard({ p, i }: { p: Place; i: number }) {
  return (
    <li className={`place reveal d${(i % 3) + 1}`}>
      {p.kind && <span className="place-kind">{p.kind}</span>}
      <h4 className="place-name">{p.name}</h4>
      {p.area && <p className="place-area">{p.area}</p>}
      {p.note && <p className="place-note">{p.note}</p>}
      {p.mapUrl && (
        <a className="place-map" href={p.mapUrl} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden><path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z" /><circle cx="12" cy="9.8" r="2.3" /></svg>
          <span>View on map</span>
        </a>
      )}
    </li>
  );
}

export default function WhereToStay() {
  const a = useWedding().accommodation;
  const banner = usePhotoSlot("stay");
  const hotels = (a?.hotels ?? []).filter((h) => !h.hidden && h.name);
  const places = (a?.places ?? []).filter((p) => !p.hidden && p.name);
  if (!hotels.length && !places.length) return null;
  return (
    <section id="where-to-stay" className="sec-cream">
      <div className={`dress-hero ${banner.m || banner.d ? "" : "no-photo"}`}>
        <div className="bg-photo"><Photo name="stay" alt="" /></div>
        <div className="shade" />
        <div className="inner reveal">
          {a.eyebrow && <p className="eyebrow">{a.eyebrow}</p>}
          <h2 className="title">{a.title || "Where to Stay"}</h2>
          <div className="rule" />
        </div>
      </div>
      <div className="section container" style={{ paddingTop: 30 }}>
        {a.intro && <p className="lead center stay-intro reveal">{a.intro}</p>}
        <div className={`venues stay-list ${hotels.length === 1 ? "is-single" : ""}`}>
          {hotels.map((h, i) => <HotelCard key={h.name + i} h={h} i={i} />)}
        </div>
        {a.note && hotels.length > 0 && <p className="stay-foot reveal">{a.note}</p>}

        {places.length > 0 && (
          <div className="places">
            <header className="sec-head reveal">
              <p className="eyebrow">Recommended by the couple</p>
              <h3 className="title places-title">{a.placesTitle || "While You’re Here"}</h3>
              <div className="rule" />
              {a.placesIntro && <p className="lead places-intro">{a.placesIntro}</p>}
            </header>
            <ul className="place-list">
              {places.map((p, i) => <PlaceCard key={p.name + i} p={p} i={i} />)}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
