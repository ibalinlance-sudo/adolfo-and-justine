"use client";
// A section's heading over its photo: the photo sits at the top and fades into the paper at the bottom
// (the Dress Code look). Without a photo it falls back to the plain centred heading.
import Photo from "./Photo";
import { usePhotoSlot } from "./WeddingProvider";

type Props = { slot: string; dark?: boolean; className?: string; children: React.ReactNode };

export default function SectionBanner({ slot, dark, className = "", children }: Props) {
  const { m, d } = usePhotoSlot(slot);
  if (!m && !d) return <header className={`sec-head reveal ${className}`}>{children}</header>;
  return (
    <div className={`sec-banner ${dark ? "is-dark" : ""} ${className}`}>
      <div className="bg-photo"><Photo name={slot} alt="" /></div>
      <div className="shade" />
      <header className="sec-banner-inner reveal">{children}</header>
    </div>
  );
}
