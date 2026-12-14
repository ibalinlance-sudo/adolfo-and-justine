"use client";
// The Entourage, laid out like the printed programme: paired roles face each other across the centre
// (left side right-aligned, right side left-aligned), the sponsor and bearer trios sit side by side,
// and singles are centred. Only Approved people are shown.
import { siteEntourage, customGroups, isBlankSeat, type Group as GroupKey } from "@/lib/entourage";
import { useWedding } from "./WeddingProvider";
import Photo from "./Photo";
import RisingEmbers from "./RisingEmbers";
import Monogram from "./Monogram";

type Col = { title?: string; names: string[] };

// a "-" in the sheet is an empty place (keeps partners side by side), shown as a blank line
const Name = ({ n }: { n?: string }) => (!n || isBlankSeat(n) ? <span aria-hidden>&nbsp;</span> : <>{n}</>);
const Names = ({ names }: { names: string[] }) => (
  <ul className="ent-names">{names.map((n, i) => <li key={n + i} style={{ ["--i" as string]: i }}><Name n={n} /></li>)}</ul>
);

/** Two roles facing each other; one alone is centred. */
function Pair({ left, right }: { left?: Col; right?: Col }) {
  const cols = [left, right].filter((c): c is Col => !!c?.names.length);
  if (!cols.length) return null;
  if (cols.length === 1) return <Single col={cols[0]} />;
  return (
    <div className="ent-row ent-pair reveal">
      {cols.map((c, i) => (
        <div key={i} className={`ent-col ${i === 0 ? "is-left" : "is-right"}`}>
          {c.title && <h3 className="ent-role">{c.title}</h3>}
          <Names names={c.names} />
        </div>
      ))}
    </div>
  );
}

/** One heading over two mirrored name columns (Principal Sponsors: ninongs | ninangs).
 *  Partners share a row (the 3rd ninong beside the 3rd ninang), so they stay level even when a name wraps. */
function Split({ title, left, right }: { title: string; left: string[]; right: string[] }) {
  if (!left.some((n) => !isBlankSeat(n)) && !right.some((n) => !isBlankSeat(n))) return null;
  // only one side filled in (e.g. everyone entered as "Principal Sponsor"): still two columns, split evenly
  if (!left.length || !right.length) {
    const all = left.length ? left : right;
    const half = Math.ceil(all.length / 2);
    if (all.length > 1) [left, right] = [all.slice(0, half), all.slice(half)];
  }
  if (!right.length) return <Single col={{ title, names: left }} />;
  return (
    <div className="ent-row ent-split reveal">
      <h3 className="ent-role">{title}</h3>
      <ul className="ent-names ent-split-cols">
        {Array.from({ length: Math.max(left.length, right.length) }, (_, i) => (
          <li key={i} className="ent-couple" style={{ ["--i" as string]: i }}>
            <span className="ent-col is-left"><Name n={left[i]} /></span>
            <span className="ent-col is-right"><Name n={right[i]} /></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Up to three roles side by side, each centred (two per row on phones). */
function Trio({ cols }: { cols: Col[] }) {
  const shown = cols.filter((c) => c.names.length);
  if (!shown.length) return null;
  if (shown.length === 1) return <Single col={shown[0]} />;
  return (
    <div className={`ent-row ent-trio ent-n${shown.length} reveal`}>
      {shown.map((c) => (
        <div key={c.title} className="ent-col">
          <h3 className="ent-role">{c.title}</h3>
          <Names names={c.names} />
        </div>
      ))}
    </div>
  );
}

function Single({ col }: { col: Col }) {
  return (
    <div className="ent-row ent-single reveal">
      <div className="ent-col">
        {col.title && <h3 className="ent-role">{col.title}</h3>}
        <Names names={col.names} />
      </div>
    </div>
  );
}

const BEARER_ORDER = ["Bible Bearer", "Ring Bearer", "Coin Bearer"];

export default function Entourage() {
  const wedding = useWedding();
  // only people who said yes (Approved in the Invites sheet) are shown
  const g = siteEntourage(wedding.invites, wedding.customRoles);
  if (!Object.values(g).some((l) => l.length)) return null;
  const names = (k: GroupKey) => g[k].map((m) => m.invite.name);
  // the honour attendants are titled from their roles: Best Man / Best Woman, Matron / Maid / Man of Honor
  const titled = (k: GroupKey, fallback: string, alts: [RegExp, string][]) =>
    alts.find(([re]) => g[k].length > 0 && g[k].every((m) => re.test(m.invite.role)))?.[1] ?? fallback;
  const bestTitle = titled("bestMan", "Best Man", [[/best\s*wom[ae]n/i, "Best Woman"]]);
  const honorTitle = titled("maidOfHonor", "Matron of Honor", [[/\bman of honou?r/i, "Man of Honor"], [/maid of honou?r/i, "Maid of Honor"]]);

  // bearers: Bible, Ring, Coin first (in that order), then any other bearer title
  const bearerTitles = [...new Set([...BEARER_ORDER, ...g.bearers.map((m) => m.sub ?? "Bearer")])];
  const bearers: Col[] = bearerTitles.map((t) => ({ title: t, names: g.bearers.filter((m) => (m.sub ?? "Bearer") === t).map((m) => m.invite.name) }));
  const extra = customGroups(g.custom, wedding.customRoles).map((c) => ({ title: c.label, names: c.members.map((m) => m.invite.name) }));
  const chunks = <T,>(a: T[], n: number) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));

  return (
    <section id="entourage" className="sec-ivory">
      {/* the photo melts into the paper, with the heading over the faded part (the Dress Code look) */}
      <div className="ent-hero">
        <div className="bg-photo kenburns"><Photo name="entourage" alt="" /></div>
        <div className="shade" />
        <header className="ent-head reveal">
          <Monogram className="ent-mono" />
          <h2 className="ent-heading">The Entourage</h2>
          {wedding.entourageFamilies && <p className="ent-families">{wedding.entourageFamilies}</p>}
          {wedding.entourageIntro && <p className="ent-intro">{wedding.entourageIntro}</p>}
          <span className="ent-orn" aria-hidden>
            <svg viewBox="0 0 160 14"><path d="M6 7H62M98 7H154" /><path d="M80 2 85 7 80 12 75 7Z" /><path d="M74 7q-6-6-12-3q5 4 12 3ZM86 7q6-6 12-3q-5 4-12 3Z" /></svg>
          </span>
        </header>
      </div>
      <RisingEmbers className="ent-embers" />
      <div className="section entourage">
        <div className="container ent-wrap">

          {g.officiant.length > 0 && <Single col={{ title: "Officiating Minister", names: names("officiant") }} />}
          <Pair left={{ title: "Parents of the Groom", names: names("parentsGroom") }} right={{ title: "Parents of the Bride", names: names("parentsBride") }} />
          <Split title="Principal Sponsors" left={names("ninongs")} right={names("ninangs")} />
          <Trio cols={[
            { title: "Candle Sponsors", names: names("candleSponsors") },
            { title: "Veil Sponsors", names: names("veilSponsors") },
            { title: "Cord Sponsors", names: names("cordSponsors") },
          ]} />
          <Pair left={{ title: bestTitle, names: names("bestMan") }} right={{ title: honorTitle, names: names("maidOfHonor") }} />
          <Pair left={{ title: "Groomsmen", names: names("groomSquad") }} right={{ title: "Bridesmaid", names: names("brideSquad") }} />
          {chunks(bearers.filter((b) => b.names.length), 3).map((row, i) => <Trio key={`b${i}`} cols={row} />)}
          {g.flowerGirls.length > 0 && <Single col={{ title: "Flower Girls", names: names("flowerGirls") }} />}
          {chunks(extra, 3).map((row, i) => <Trio key={`x${i}`} cols={row} />)}
        </div>
      </div>
    </section>
  );
}
