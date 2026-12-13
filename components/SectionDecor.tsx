"use client";
// The watercolor decorations of the light sections (art from scripts/make-decor.mjs). Each one is its own layer behind
// the section's content so it can sway gently like a wave (CSS: .decor in globals.css) without repainting the page.
import { useEffect } from "react";

const S = "/decoration/sections/";
type At = "tl" | "tr" | "bl" | "br" | "bottom";
type Size = "md" | "sm" | "tall" | "full";
type Piece = [src: string, at: At, size?: Size];

// section id → its pieces. Sections that open with a photo only get bottom pieces (the photo covers the top).
const DECOR: Record<string, Piece[]> = {
  letter: [[S + "corner-b-tl.webp", "tl"], [S + "rise-right.webp", "bottom"]],
  "love-story": [[S + "corner-a-tr.webp", "tr"], [S + "sweep.webp", "bottom"]],
  reminders: [[S + "corner-a-tl.webp", "tl", "sm"], [S + "corner-b-tr.webp", "tr", "sm"], [S + "corner-b-bl.webp", "bl", "sm"], [S + "corner-a-br.webp", "br", "sm"]],
  invitation: [[S + "corner-b-tr.webp", "tr"], [S + "band.webp", "bottom"]],
  playlist: [[S + "rise-left.webp", "bottom"]],
  details: [[S + "band-m.webp", "bottom", "full"], [S + "corner-b-bl.webp", "bl", "sm"], [S + "corner-a-br.webp", "br", "sm"]],
  "dress-code": [[S + "rise-right-m.webp", "bottom"]],
  gallery: [[S + "sweep-m.webp", "bottom"]],
  "where-to-stay": [[S + "corner-a-bl.webp", "bl"], [S + "corner-b-br.webp", "br"]],
  gifts: [[S + "corner-b-bl.webp", "bl"], [S + "corner-a-br.webp", "br"]],
  entourage: [["/decoration/corner-bl.webp", "bl", "tall"], ["/decoration/corner-br.webp", "br", "tall"]],
};

export default function SectionDecor() {
  useEffect(() => {
    const added: HTMLElement[] = [];
    for (const [id, pieces] of Object.entries(DECOR)) {
      const sec = document.querySelector<HTMLElement>(`main > section#${CSS.escape(id)}`);
      if (!sec || sec.hidden || sec.querySelector(":scope > .decor")) continue;
      const box = document.createElement("div");
      box.className = "decor";
      box.setAttribute("aria-hidden", "true");
      for (const [src, at, size = "md"] of pieces) {
        const img = document.createElement("img");
        img.src = src; img.alt = ""; img.decoding = "async"; img.loading = "lazy";
        img.className = `decor-${at} decor-${size}`;
        box.appendChild(img);
      }
      sec.classList.add("has-decor");
      sec.prepend(box); // first, so the section's own background effects (embers, …) still paint over it
      added.push(box);
    }
    return () => added.forEach((b) => { b.parentElement?.classList.remove("has-decor"); b.remove(); });
  }, []);
  return null;
}
