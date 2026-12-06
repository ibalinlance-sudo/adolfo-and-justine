"use client";
import { useWedding } from "./WeddingProvider";

// Renders /public/monogram/monogram-web.png as a CSS mask painted with the gold foil gradient (.monogram in globals.css).
export default function Monogram({ className = "" }: { className?: string }) {
  const wedding = useWedding();
  const [a, b] = wedding.monogram;
  const mask = `url("${wedding.monogramImage}")`;
  return <span className={`monogram ${className}`} role="img" aria-label={`${a}${b} monogram`} style={{ WebkitMaskImage: mask, maskImage: mask }} />;
}

/** The couple's calligraphy name ("Adolfo and Justine") in gold foil; falls back to text when no image is set. */
export function CoupleName({ className = "" }: { className?: string }) {
  const wedding = useWedding();
  const label = `${wedding.groom} and ${wedding.bride}`;
  if (!wedding.coupleNameImage) return <>{wedding.groom} <span className="amp">&amp;</span> {wedding.bride}</>;
  const mask = `url("${wedding.coupleNameImage}")`;
  return <span className={`couple-name ${className}`} role="img" aria-label={label} style={{ WebkitMaskImage: mask, maskImage: mask }} />;
}
