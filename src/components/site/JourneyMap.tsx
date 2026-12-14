import { useLayoutEffect, useRef, useState } from "react";
import { Award, BookOpen, Briefcase, GraduationCap, Network } from "lucide-react";

import ciscoLogo from "@/assets/certs/cisco.png";
import graduationPhoto from "@/assets/graduation.jpg";
import kcgCampusBg from "@/assets/kcg-campus.jpg";
import kcgLogo from "@/assets/kcg-logo.png";
import kvGardenBg from "@/assets/kv-garden.jpg";
import kvSchoolBg from "@/assets/kv-school.jpg";
import mastersUnionPhoto from "@/assets/masters-union.jpg";
import muCampusBg from "@/assets/mu-campus.jpg";
import muLogoFull from "@/assets/mu-logo-full.png";
import school10thPhoto from "@/assets/school-10th.jpg";
import school12thPhoto from "@/assets/school-12th.jpg";
import { cn } from "@/lib/utils";
import { INDIA_PATH, INDIA_STATES_PATH, STATE_LABELS } from "./india-outline";

/*
 * Canvas = one SVG viewBox that holds the map (0..400 × 0..448) plus room for
 * cards on the left and right. Cards are HTML positioned in % of this box, so
 * pins, leader lines and cards stay aligned at any width.
 */
const VB = { x: -330, y: -10, w: 1060, h: 470 };
const CARD_W = 300;

type Kind = "school" | "college" | "work" | "remote" | "pg";

const KIND: Record<Kind, { color: string; text: string; label: string; Icon: typeof BookOpen }> = {
  school: { color: "#9b94a8", text: "#fff", label: "School", Icon: BookOpen },
  college: { color: "var(--gold)", text: "var(--ink)", label: "College", Icon: GraduationCap },
  work: { color: "var(--chart-1)", text: "#fff", label: "Work", Icon: Briefcase },
  remote: { color: "#ffffff", text: "var(--ink)", label: "Remote work", Icon: Network },
  pg: { color: "var(--ink)", text: "var(--gold)", label: "Post-graduation", Icon: Award },
};

type Stop = {
  step: number;
  kind: Kind;
  place: string;
  state: string;
  title: string;
  detail?: string;
  year?: string;
  logo?: string;
  logoDark?: boolean;
  badge?: string;
  bg?: string;
  photo?: string;
  pins: [number, number][];
  card: { x: number; y: number; side: "left" | "right" };
};

/** In order: the route the dotted flow line follows. */
const STOPS: Stop[] = [
  {
    step: 1,
    kind: "school",
    place: "Kolkata",
    state: "West Bengal",
    title: "Kendriya Vidyalaya",
    detail: "Early school years",
    bg: kvSchoolBg,
    photo: school10thPhoto,
    pins: [[276, 214]],
    card: { x: 460, y: 30, side: "right" },
  },
  {
    step: 2,
    kind: "school",
    place: "Andaman & Nicobar",
    state: "Port Blair",
    title: "Kendriya Vidyalaya",
    detail: "School years on the islands",
    bg: kvGardenBg,
    photo: school12thPhoto,
    pins: [[336, 376]],
    card: { x: 460, y: 345, side: "right" },
  },
  {
    step: 3,
    kind: "college",
    place: "Chennai",
    state: "Tamil Nadu",
    title: "KCG College of Technology",
    detail: "B.E. Computer Science, Anna University · 8.3 CGPA",
    bg: kcgCampusBg,
    photo: graduationPhoto,
    badge: "National Hackathon Winner · SIH 2019",
    year: "2016 – 2020",
    logo: kcgLogo,
    pins: [[165, 354]],
    card: { x: 460, y: 180, side: "right" },
  },
  {
    step: 4,
    kind: "work",
    place: "Bengaluru",
    state: "Karnataka",
    title: "Consulting Engineer, Cisco",
    detail: "Customer delivery and data centre infrastructure",
    year: "2020 – 2026",
    logo: ciscoLogo,
    pins: [[129, 356]],
    card: { x: -320, y: 320, side: "left" },
  },
  {
    step: 5,
    kind: "remote",
    place: "Mumbai · Pune · Gujarat",
    state: "Maharashtra & Gujarat",
    title: "Remote work for Cisco",
    detail: "Supported customers in Mumbai, Pune and Gujarat remotely",
    pins: [
      [78, 274],
      [64, 266],
      [60, 208],
    ],
    card: { x: -320, y: 175, side: "left" },
  },
  {
    step: 6,
    kind: "pg",
    place: "Gurugram",
    state: "Haryana",
    title: "Masters’ Union University",
    detail: "PGP – Technology & Business Management",
    bg: muCampusBg,
    photo: mastersUnionPhoto,
    badge: "MU Scholarship for Technology Leader",
    year: "2026 – Present",
    logo: muLogoFull,
    logoDark: true,
    pins: [[121, 127]],
    card: { x: -320, y: 5, side: "left" },
  },
];

/** Smooth curved route through every pin in order. */
function routePath() {
  const pts = STOPS.flatMap((s) => s.pins);
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const mx = (x0 + x1) / 2;
    const my = (y0 + y1) / 2;
    const dx = x1 - x0;
    const dy = y1 - y0;
    const bend = 0.18;
    d += ` Q${(mx - dy * bend).toFixed(1)} ${(my + dx * bend).toFixed(1)} ${x1} ${y1}`;
  }
  return d;
}
const ROUTE = routePath();

type Anchors = Record<number, [number, number]>;

function anchor(s: Stop, measured: Anchors): [number, number] {
  if (measured[s.step]) return measured[s.step];
  return s.card.side === "left" ? [s.card.x + CARD_W, s.card.y + 34] : [s.card.x, s.card.y + 34];
}

function StopCard({ s, active, onHover }: { s: Stop; active: boolean; onHover: (n: number | null) => void }) {
  const k = KIND[s.kind];
  return (
    <article
      onMouseEnter={() => onHover(s.step)}
      onMouseLeave={() => onHover(null)}
      className={cn(
        "relative rounded-2xl bg-white text-ink shadow-lift ring-1 ring-ink/10 transition-all duration-300",
        active && "-translate-y-1 ring-2 ring-[var(--chart-1)]",
      )}
    >
      {s.bg && (
        <div className="absolute inset-0 overflow-hidden rounded-2xl" aria-hidden="true">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${s.bg})` }} />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.94)_0%,rgba(255,255,255,0.88)_38%,rgba(255,255,255,0.55)_58%,rgba(255,255,255,0)_82%)]" />
        </div>
      )}
      {s.photo && (
        <img
          src={s.photo}
          alt=""
          loading="lazy"
          className="absolute -top-3 -right-2 z-10 aspect-[3/4] w-12 rotate-6 rounded-md border-[3px] border-white object-cover shadow-lift xl:w-14"
        />
      )}
      <div className={cn("relative", s.bg ? "p-2.5 pr-[34%] xl:p-3 xl:pr-[34%]" : "p-3.5 xl:p-4")}>
        <div className={cn(s.bg && "p-1 [text-shadow:0_0_10px_rgba(255,255,255,0.9)]")}>
        <div className="flex items-center gap-2">
          <span
            className="grid size-7 shrink-0 place-items-center rounded-full border-2 border-ink text-xs font-extrabold"
            style={{ background: k.color, color: k.text }}
          >
            {s.step}
          </span>
          <div className="min-w-0">
            <p className="display text-lg leading-none xl:text-xl">{s.place}</p>
            <p className="mt-0.5 flex items-center gap-1 text-[10px] font-bold tracking-wider text-ink/55 uppercase">
              <k.Icon className="size-3" />
              {k.label}
            </p>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-2">
          {s.logo && (
            <span className={cn("grid h-8 shrink-0 place-items-center rounded-md px-1", s.logoDark ? "bg-black" : "bg-soft")}>
              <img src={s.logo} alt="" className={cn("w-auto object-contain", s.logoDark ? "h-4" : "h-6")} />
            </span>
          )}
          <p className="text-[15px] leading-tight font-extrabold xl:text-base">{s.title}</p>
        </div>
        {s.detail && <p className="mt-1 text-[12.5px] leading-snug text-ink/75 xl:text-[13px]">{s.detail}</p>}
        {(s.badge || s.year) && (
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
            {s.badge && (
              <span className="inline-flex items-center gap-1 rounded-full bg-gold px-2 py-0.5 text-[10.5px] leading-tight font-bold text-ink">
                <Award className="size-3 shrink-0" />
                {s.badge}
              </span>
            )}
            {s.year && <span className="text-[10.5px] font-bold tracking-wider text-ink/60 uppercase">{s.year}</span>}
          </div>
        )}
        </div>
      </div>
    </article>
  );
}

function MapLayer({
  active,
  setActive,
  leaders,
  anchors = {},
}: {
  active: number | null;
  setActive: (n: number | null) => void;
  leaders: boolean;
  anchors?: Anchors;
}) {
  return (
    <>
      <defs>
        <marker id={leaders ? "jm-arrow" : "jm-arrow-m"} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="var(--chart-1)" />
        </marker>
      </defs>
      <path d={INDIA_PATH} fill="#ffffff" stroke="var(--ink)" strokeOpacity={0.45} strokeWidth={1.3} strokeLinejoin="round" />
      <path d={INDIA_STATES_PATH} fill="none" stroke="var(--ink)" strokeOpacity={0.22} strokeWidth={0.7} strokeLinejoin="round" />
      {STATE_LABELS.map((l) => (
        <text
          key={l.t}
          x={l.x}
          y={l.y}
          textAnchor="middle"
          fontSize={l.s ?? 8.5}
          fontWeight={600}
          fill="var(--ink)"
          fillOpacity={0.38}
          fontFamily="Manrope, sans-serif"
          letterSpacing={0.3}
          pointerEvents="none"
          style={{ textTransform: "uppercase" }}
        >
          {l.t}
        </text>
      ))}

      {leaders &&
        STOPS.map((s) => {
          const [ax, ay] = anchor(s, anchors);
          const on = active === s.step;
          return s.pins.map(([px, py], i) => (
            <line
              key={`${s.step}-${i}`}
              x1={px}
              y1={py}
              x2={ax}
              y2={ay}
              stroke="var(--ink)"
              strokeOpacity={on ? 0.8 : 0.28}
              strokeWidth={on ? 1.6 : 1}
              strokeDasharray="1 4"
              strokeLinecap="round"
            />
          ));
        })}

      {/* The flow: school → college → Cisco → remote → post-graduation */}
      <path d={ROUTE} fill="none" stroke="var(--chart-1)" strokeOpacity={0.2} strokeWidth={5} strokeLinecap="round" />
      <path
        d={ROUTE}
        fill="none"
        stroke="var(--chart-1)"
        strokeWidth={2.2}
        strokeDasharray="7 6"
        strokeLinecap="round"
        markerEnd={`url(#${leaders ? "jm-arrow" : "jm-arrow-m"})`}
        className="jm-flow"
      />

      {STOPS.map((s) =>
        s.pins.map(([x, y], i) => {
          const k = KIND[s.kind];
          const on = active === s.step;
          return (
            <g
              key={`${s.step}-${i}`}
              onMouseEnter={() => setActive(s.step)}
              onMouseLeave={() => setActive(null)}
              className="cursor-default"
            >
              <title>{`${s.step}. ${s.place}: ${s.title}`}</title>
              <circle cx={x} cy={y} r={on ? 17 : 13} fill={k.color} opacity={0.25} className="jm-pulse" />
              <circle
                cx={x}
                cy={y}
                r={on ? 11 : 9.5}
                fill={k.color}
                stroke="var(--ink)"
                strokeWidth={1.8}
                strokeDasharray={s.kind === "remote" ? "3 2" : undefined}
              />
              <text
                x={x}
                y={y + 4}
                textAnchor="middle"
                fontSize={11}
                fontWeight={800}
                fill={k.text}
                fontFamily="Manrope, sans-serif"
                pointerEvents="none"
              >
                {s.step}
              </text>
            </g>
          );
        }),
      )}
    </>
  );
}

export function JourneyMap() {
  const [active, setActive] = useState<number | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const [anchors, setAnchors] = useState<Anchors>({});

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => {
      const b = box.getBoundingClientRect();
      if (!b.width) return;
      const k = VB.w / b.width;
      const next: Anchors = {};
      for (const st of STOPS) {
        const el = cardRefs.current[st.step];
        if (!el) continue;
        const r = el.getBoundingClientRect();
        const x = st.card.side === "left" ? r.right - b.left : r.left - b.left;
        const y = r.top - b.top + Math.min(40, r.height / 2);
        next[st.step] = [VB.x + x * k, VB.y + y * k];
      }
      setAnchors(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    Object.values(cardRefs.current).forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, []);

  const column = (side: "left" | "right", order: number[]) => (
    <div
      className="absolute inset-y-0 z-10 flex flex-col justify-between gap-4"
      style={{ [side]: 0, width: `${(CARD_W / VB.w) * 100}%` }}
    >
      {order.map((n) => {
        const st = STOPS.find((x) => x.step === n)!;
        return (
          <div key={n} ref={(el) => { cardRefs.current[n] = el; }}>
            <StopCard s={st} active={active === n} onHover={setActive} />
          </div>
        );
      })}
    </div>
  );

  return (
    <section
      id="journey-map"
      className="relative flex min-h-[calc(100svh-64px)] flex-col overflow-hidden bg-soft pt-8 pb-8 text-paper-foreground"
    >
      <style>{`
        @keyframes jm-dash { to { stroke-dashoffset: -26; } }
        .jm-flow { animation: jm-dash 1.2s linear infinite; }
        @keyframes jm-pulse { 0%,100% { opacity:.25 } 50% { opacity:.05 } }
        .jm-pulse { animation: jm-pulse 2.4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .jm-flow, .jm-pulse { animation: none; } }
      `}</style>
      <div className="mx-auto w-full max-w-[1680px] px-6 lg:px-10">
        <p className="eyebrow opacity-60">How I got here</p>
        <h2 className="display mt-1 text-4xl sm:text-5xl">
          THE ROADMAP THAT <span className="text-outline-ink">BROUGHT ME HERE</span>
        </h2>
      </div>

      {/* Desktop: full-width map with cards pinned around it */}
      <div className="mx-auto hidden w-full max-w-[1680px] flex-1 items-center px-6 lg:flex lg:px-10">
        <div
          ref={boxRef}
          className="relative mx-auto"
          style={{
            width: `min(100%, calc((100svh - 64px - 170px) * ${VB.w / VB.h}))`,
            aspectRatio: `${VB.w} / ${VB.h}`,
          }}
        >
          <svg
            viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
            className="absolute inset-0 h-full w-full overflow-visible"
            role="img"
            aria-label="Map of India tracing my journey from school to Masters' Union"
          >
            <MapLayer active={active} setActive={setActive} leaders anchors={anchors} />
          </svg>
          {column("left", [6, 5, 4])}
          {column("right", [1, 3, 2])}
        </div>
      </div>

      {/* Mobile / tablet: map, then the stops in order */}
      <div className="mx-auto w-full max-w-xl px-6 lg:hidden">
        <svg viewBox="-10 -10 420 470" className="mt-4 h-auto w-full" role="img" aria-label="Map of India tracing my journey">
          <MapLayer active={active} setActive={setActive} leaders={false} />
        </svg>
        <ol className="mt-4 flex flex-col gap-3">
          {STOPS.map((s) => (
            <li key={s.step}>
              <StopCard s={s} active={active === s.step} onHover={setActive} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
