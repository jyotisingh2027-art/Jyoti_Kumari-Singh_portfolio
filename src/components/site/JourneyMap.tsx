import { useState } from "react";
import { Award, MapPin } from "lucide-react";

import { education } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { INDIA_PATH, INDIA_VIEWBOX } from "./india-outline";

type Kind = "study" | "work" | "remote" | "lived";

type Pin = { city: string; x: number; y: number; kind: Kind; note: string; dx?: number; dy?: number; anchor?: "start" | "end" };

/** Places I have lived, studied or worked (positions in the map's 400 × 448 space). */
const PINS: Pin[] = [
  { city: "Gurugram", x: 121, y: 127, kind: "study", note: "PGP-TBM, Masters’ Union", dx: 9, dy: 4 },
  { city: "Kolkata", x: 276, y: 214, kind: "lived", note: "School years", dx: -9, dy: 4, anchor: "end" },
  { city: "Mumbai", x: 64, y: 266, kind: "remote", note: "Remote work · Cisco", dx: -9, dy: 4, anchor: "end" },
  { city: "Pune", x: 78, y: 274, kind: "remote", note: "Remote work · Cisco", dx: 9, dy: 10 },
  { city: "Bengaluru", x: 129, y: 356, kind: "work", note: "Cisco · Consulting Engineer", dx: -9, dy: 4, anchor: "end" },
  { city: "Chennai", x: 165, y: 354, kind: "study", note: "School (10th & 12th) · B.E.", dx: 9, dy: 4 },
  { city: "Andaman & Nicobar", x: 336, y: 376, kind: "lived", note: "School years", dx: 0, dy: 22, anchor: "end" },
];

const KIND: Record<Kind, { fill: string; label: string; dashed?: boolean }> = {
  study: { fill: "var(--gold)", label: "Studied" },
  work: { fill: "var(--chart-1)", label: "Worked" },
  remote: { fill: "#fff", label: "Remote", dashed: true },
  lived: { fill: "#9b94a8", label: "Lived" },
};

/** Three stops: school (10th + 12th together), college, Masters' Union. */
function useStops() {
  const [tenth, , college, mu] = education;
  return [
    {
      step: "01",
      stage: "10th & 12th Standard",
      school: tenth.school,
      score: "CBSE · 10th: 9.4 CGPA",
      location: "Chennai",
      year: "2014 – 2016",
      bg: tenth.cardBg,
      photo: tenth.photo,
      photoAlt: tenth.photoAlt,
      city: "Chennai",
    },
    {
      step: "02",
      stage: college.stage,
      school: college.school,
      logo: "logo" in college ? college.logo : undefined,
      score: college.score,
      location: college.location,
      year: college.year,
      bg: college.cardBg,
      photo: college.photo,
      photoAlt: college.photoAlt,
      city: "Chennai",
    },
    {
      step: "03",
      stage: "PGP – Technology & Business Management",
      school: mu.school,
      logoFull: "logoFull" in mu ? mu.logoFull : undefined,
      award: "award" in mu ? String(mu.award) : undefined,
      score: "",
      location: mu.location,
      year: mu.year,
      bg: mu.cardBg,
      photo: mu.photo,
      photoAlt: mu.photoAlt,
      city: "Gurugram",
    },
  ];
}

export function JourneyMap() {
  const stops = useStops();
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="journey-map" className="relative overflow-hidden bg-soft pt-8 pb-14 text-paper-foreground">
      <div className="mx-auto max-w-[1680px] px-6 lg:px-10">
        <p className="eyebrow opacity-60">How I got here</p>
        <h2 className="display mt-1 text-4xl sm:text-5xl">
          THE ROADMAP THAT <span className="text-outline-ink">BROUGHT ME HERE</span>
        </h2>

        <div className="mt-6 grid items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          {/* India map with pins */}
          <figure className="relative mx-auto w-full max-w-[520px]">
            <svg viewBox="-70 -10 540 470" className="h-auto w-full" role="img" aria-label="Map of India with the places I have lived, studied and worked">
              <path d={INDIA_PATH} fill="#ffffff" stroke="var(--ink)" strokeOpacity={0.35} strokeWidth={1.2} strokeLinejoin="round" />
              {PINS.map((p) => {
                const k = KIND[p.kind];
                const on = active === p.city;
                return (
                  <g
                    key={p.city}
                    onMouseEnter={() => setActive(p.city)}
                    onMouseLeave={() => setActive(null)}
                    className="cursor-default"
                  >
                    <title>{`${p.city}: ${p.note}`}</title>
                    {on && <circle cx={p.x} cy={p.y} r={14} fill={k.fill} opacity={0.25} />}
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={on ? 7.5 : 6}
                      fill={k.fill}
                      stroke="var(--ink)"
                      strokeWidth={1.6}
                      strokeDasharray={k.dashed ? "2.5 2" : undefined}
                      style={{ transition: "r .2s" }}
                    />
                    <text
                      x={p.x + (p.dx ?? 9)}
                      y={p.y + (p.dy ?? 4)}
                      textAnchor={p.anchor ?? "start"}
                      fontSize={on ? 13 : 12}
                      fontWeight={800}
                      fill="var(--ink)"
                      fontFamily="Manrope, sans-serif"
                      paintOrder="stroke"
                      stroke="var(--soft)"
                      strokeWidth={3}
                    >
                      {p.city}
                      {p.kind === "remote" ? " (remote)" : ""}
                    </text>
                  </g>
                );
              })}
            </svg>
            <figcaption className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs font-semibold text-ink/70">
              {(Object.keys(KIND) as Kind[]).map((key) => (
                <span key={key} className="inline-flex items-center gap-1.5">
                  <span
                    className={cn("inline-block size-3 rounded-full border-[1.5px] border-ink", KIND[key].dashed && "border-dashed")}
                    style={{ background: KIND[key].fill }}
                  />
                  {KIND[key].label}
                </span>
              ))}
            </figcaption>
          </figure>

          {/* Stops: white text panel on the left, campus photo on the right */}
          <ol className="flex flex-col gap-5">
            {stops.map((s) => (
              <li
                key={s.step}
                onMouseEnter={() => setActive(s.city)}
                onMouseLeave={() => setActive(null)}
                className="relative grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] rounded-2xl bg-white shadow-lift ring-1 ring-ink/10 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex flex-col p-5">
                  <p className="display text-sm text-ink/40">{s.step}</p>
                  <h3 className={cn("display mt-0.5 leading-tight text-ink", s.stage.length > 26 ? "text-xl" : "text-2xl")}>{s.stage}</h3>
                  {"logoFull" in s && s.logoFull ? (
                    <p className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-md bg-black px-2 py-1">
                        <img src={s.logoFull} alt={s.school} className="h-5 w-auto object-contain" />
                      </span>
                      <span className="text-sm font-bold text-ink">{s.school}</span>
                    </p>
                  ) : (
                    <p className="mt-2 flex items-center gap-2 text-sm leading-snug font-bold text-ink">
                      {"logo" in s && s.logo && (
                        <img src={s.logo} alt="" className="size-8 shrink-0 rounded-full bg-white object-contain p-0.5 ring-1 ring-ink/10" />
                      )}
                      <span>{s.school}</span>
                    </p>
                  )}
                  {"award" in s && s.award && (
                    <p className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-gold px-2.5 py-1 text-xs leading-tight font-bold text-ink">
                      <Award className="size-3.5 shrink-0" />
                      {s.award}
                    </p>
                  )}
                  {s.score && <p className="mt-1.5 text-sm text-ink/70">{s.score}</p>}
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 pt-2.5 text-[11px] font-semibold tracking-wider text-ink/60 uppercase">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-3.5" />
                      {s.location}
                    </span>
                    <span>{s.year}</span>
                  </div>
                </div>
                <div
                  role="img"
                  aria-label={`${s.school} campus`}
                  className="min-h-[170px] rounded-r-2xl bg-cover bg-center"
                  style={{ backgroundImage: `url(${s.bg})` }}
                />
                {s.photo && (
                  <img
                    src={s.photo}
                    alt={s.photoAlt ?? ""}
                    loading="lazy"
                    className="absolute -top-4 -right-3 z-10 aspect-[3/4] w-16 rotate-6 rounded-lg border-[3px] border-white object-cover shadow-lift"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
