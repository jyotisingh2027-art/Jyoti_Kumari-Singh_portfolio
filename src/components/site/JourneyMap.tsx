import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Award, BookOpen, Briefcase, GraduationCap, Network } from "lucide-react";

import ciscoLogo from "@/assets/certs/cisco.png";
import ciscoCampusBg from "@/assets/cisco-campus.jpg";
import ciscoMePhoto from "@/assets/cisco-me.jpg";
import remoteOfficeBg from "@/assets/remote-office.jpg";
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
import { INDIA_PATH, INDIA_STATES_PATH, INDIA_STATE_SHAPES, STATE_LABELS } from "./india-outline";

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
  /** CSS background-position for bg (defaults to center). */
  bgPos?: string;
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
    bg: ciscoCampusBg,
    bgPos: "center 28%",
    photo: ciscoMePhoto,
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
    bg: remoteOfficeBg,
    bgPos: "75% 60%",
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
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${s.bg})`, backgroundPosition: s.bgPos ?? "center" }} />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.94)_0%,rgba(255,255,255,0.88)_38%,rgba(255,255,255,0.55)_58%,rgba(255,255,255,0)_82%)]" />
        </div>
      )}
      {s.photo && (
        <img
          src={s.photo}
          alt=""
          loading="lazy"
          className="absolute -top-4 -right-3 z-10 aspect-[3/4] w-16 rotate-6 rounded-lg border-[3px] border-white object-cover shadow-lift xl:w-20"
        />
      )}
      <div className={cn("relative", s.bg ? "p-2.5 pr-[33%] xl:p-3 xl:pr-[33%]" : "p-3.5 xl:p-4")}>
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
  reveal = 99,
}: {
  active: number | null;
  setActive: (n: number | null) => void;
  leaders: boolean;
  anchors?: Anchors;
  /** How many stops are shown so far (scroll-driven on desktop). */
  reveal?: number;
}) {
  return (
    <>
      <defs>
        <radialGradient id={leaders ? "jm-sea" : "jm-sea-m"} cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor="#cfe6f3" stopOpacity={0.9} />
          <stop offset="70%" stopColor="#dcedf6" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#e9f3f8" stopOpacity={0} />
        </radialGradient>
        <filter id={leaders ? "jm-pin-shadow" : "jm-pin-shadow-m"} x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1.2" floodColor="#000" floodOpacity="0.35" />
        </filter>
      </defs>
      <ellipse cx={205} cy={235} rx={300} ry={270} fill={`url(#${leaders ? "jm-sea" : "jm-sea-m"})`} />
      <path d={INDIA_PATH} fill="#EFEADB" stroke="#8a8494" strokeWidth={1.1} strokeLinejoin="round" />
      {INDIA_STATE_SHAPES.map((st, i) => (
        <path key={i} d={st.d} fill={st.c} />
      ))}
      <path d={INDIA_STATES_PATH} fill="none" stroke="#ffffff" strokeWidth={1.1} strokeLinejoin="round" />
      <path d={INDIA_STATES_PATH} fill="none" stroke="#8a8494" strokeOpacity={0.55} strokeWidth={0.5} strokeDasharray="2 1.5" strokeLinejoin="round" />
      <path d={INDIA_PATH} fill="none" stroke="#6f6979" strokeWidth={1} strokeLinejoin="round" />
      {STATE_LABELS.map((l) => (
        <text
          key={l.t}
          x={l.x}
          y={l.y}
          textAnchor="middle"
          fontSize={l.s ?? 8.5}
          fontWeight={600}
          fill="var(--ink)"
          fillOpacity={0.5}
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
              style={{ opacity: s.step <= reveal ? 1 : 0, transition: "opacity .5s ease .25s" }}
            />
          ));
        })}


      {/* Hometown: Darbhanga, Bihar (pin only, no card) */}
      <g transform="translate(242.4 161.3)" filter={`url(#${leaders ? "jm-pin-shadow" : "jm-pin-shadow-m"})`} className="cursor-default">
        <title>Darbhanga, Bihar: Hometown</title>
        <path d="M0 0C-2.5-7-10-11-10-19.5a10 10 0 1 1 20 0C10-11 2.5-7 0 0z" fill="#EA4335" stroke="#B3261E" strokeWidth={1} />
        <circle cx={0} cy={-19.5} r={6.6} fill="#ffffff" />
        <path d="M-4.2-18.8L0-23.2L4.2-18.8V-15.4H-4.2Z" fill="#B3261E" />
      </g>

      {STOPS.map((s) =>
        s.pins.map(([x, y], i) => {
          const k = KIND[s.kind];
          const on = active === s.step;
          const shown = s.step <= reveal;
          return (
            <g
              key={`${s.step}-${i}`}
              onMouseEnter={() => setActive(s.step)}
              onMouseLeave={() => setActive(null)}
              className="cursor-default"
              style={{
                opacity: shown ? 1 : 0,
                transform: shown ? "translateY(0)" : "translateY(-70px)",
                transition: `transform .7s cubic-bezier(.34,1.56,.64,1) ${i * 0.12}s, opacity .3s ease ${i * 0.12}s`,
                pointerEvents: shown ? "auto" : "none",
              }}
            >
              {shown && s.step === reveal && reveal < 99 && (
                <circle key={`ping-${reveal}`} cx={x} cy={y} r={4} fill="none" stroke="#EA4335" strokeWidth={2} className="jm-ping" />
              )}
              <title>{`${s.step}. ${s.place}: ${s.title}`}</title>
              <ellipse cx={x} cy={y} rx={on ? 6 : 4.5} ry={on ? 2.4 : 1.8} fill="#000" opacity={0.25} className="jm-pulse" />
              <g
                transform={`translate(${x} ${y}) scale(${on ? 1.25 : 1})`}
                style={{ transition: "transform .2s" }}
                filter={`url(#${leaders ? "jm-pin-shadow" : "jm-pin-shadow-m"})`}
              >
                <path d="M0 0C-2.5-7-10-11-10-19.5a10 10 0 1 1 20 0C10-11 2.5-7 0 0z" fill="#EA4335" stroke="#B3261E" strokeWidth={1} />
                <circle cx={0} cy={-19.5} r={6.6} fill="#ffffff" />
                <text
                  x={0}
                  y={-15.6}
                  textAnchor="middle"
                  fontSize={10}
                  fontWeight={800}
                  fill="#B3261E"
                  fontFamily="Manrope, sans-serif"
                  pointerEvents="none"
                >
                  {s.step}
                </text>
              </g>
            </g>
          );
        }),
      )}
    </>
  );
}

export function JourneyMap() {
  const [active, setActive] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [reveal, setReveal] = useState(STOPS.length);
  const [scrolly, setScrolly] = useState(false);

  // Desktop: pin the map and reveal one stop at a time as the page scrolls.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el || !mq.matches) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.35;
      const span = r.height - (vh - 64) + start - 64;
      const p = (start - r.top) / Math.max(1, span);
      const next = p < 0 ? 0 : Math.min(STOPS.length, Math.floor((p / 0.8) * STOPS.length) + 1);
      setReveal(next);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const apply = () => {
      setScrolly(mq.matches);
      if (mq.matches) update();
      else setReveal(STOPS.length);
    };
    apply();
    mq.addEventListener("change", apply);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      mq.removeEventListener("change", apply);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const current = active ?? (scrolly && reveal >= 1 && reveal <= STOPS.length ? reveal : null);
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
        // Use layout offsets (not getBoundingClientRect) so slide-in transforms don't shift the anchor.
        const col = el.offsetParent as HTMLElement | null;
        if (!col) continue;
        const x = st.card.side === "left" ? col.offsetLeft + col.offsetWidth : col.offsetLeft;
        const y = col.offsetTop + el.offsetTop + Math.min(40, el.offsetHeight / 2);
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
          <div
            key={n}
            ref={(el) => {
              cardRefs.current[n] = el;
            }}
            style={{
              opacity: n <= reveal ? 1 : 0,
              transform: n <= reveal ? "translateX(0)" : `translateX(${side === "left" ? -48 : 48}px)`,
              transition: "transform .7s cubic-bezier(.22,1,.36,1) .15s, opacity .5s ease .15s",
            }}
          >
            <StopCard s={st} active={current === n} onHover={setActive} />
          </div>
        );
      })}
    </div>
  );

  return (
    <section ref={sectionRef} id="journey-map" className="relative bg-soft text-paper-foreground lg:h-[300vh]">
      <div className="relative flex min-h-[calc(100svh-64px)] flex-col overflow-hidden pt-8 pb-8 lg:sticky lg:top-16 lg:h-[calc(100svh-64px)]">
      <style>{`
        @keyframes jm-dash { to { stroke-dashoffset: -26; } }
        .jm-flow { animation: jm-dash 1.2s linear infinite; }
        @keyframes jm-pulse { 0%,100% { opacity:.25 } 50% { opacity:.05 } }
        .jm-pulse { animation: jm-pulse 2.4s ease-in-out infinite; }
        @keyframes jm-ping { from { r: 4; opacity: .9; stroke-width: 2.5; } to { r: 26; opacity: 0; stroke-width: .5; } }
        .jm-ping { animation: jm-ping 1.1s ease-out .55s 2 both; }
        @media (prefers-reduced-motion: reduce) { .jm-flow, .jm-pulse, .jm-ping { animation: none; } }
      `}</style>
      <div className="mx-auto flex w-full max-w-[1680px] items-end justify-between gap-4 px-6 lg:px-10">
        <div>
          <p className="eyebrow opacity-60">How I got here</p>
          <h2 className="display mt-1 text-4xl sm:text-5xl">
            THE ROADMAP THAT <span className="text-outline-ink">BROUGHT ME HERE</span>
          </h2>
        </div>
        {scrolly && (
          <div className="hidden items-center gap-3 pb-1 lg:flex" aria-hidden="true">
            <span
              className="hidden text-xs font-semibold tracking-wider text-ink/50 uppercase transition-opacity duration-500 2xl:inline"
              style={{ opacity: reveal >= STOPS.length ? 0 : 1 }}
            >
              Scroll to follow the journey ↓
            </span>
            <ol className="flex shrink-0 items-center gap-1">
              {STOPS.map((st) => (
                <li key={st.step} className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      "grid size-7 place-items-center rounded-full text-xs font-extrabold transition-all duration-500",
                      st.step <= reveal ? "bg-[#EA4335] text-white scale-100" : "bg-ink/10 text-ink/40 scale-90",
                      current === st.step && "ring-4 ring-[#EA4335]/25",
                    )}
                    title={st.place}
                  >
                    {st.step}
                  </span>
                  {st.step < STOPS.length && (
                    <span className={cn("h-0.5 w-3 rounded-full transition-colors duration-500 xl:w-5", st.step < reveal ? "bg-[#EA4335]" : "bg-ink/15")} />
                  )}
                </li>
              ))}
            </ol>
          </div>
        )}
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
            <MapLayer active={current} setActive={setActive} leaders anchors={anchors} reveal={reveal} />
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
      </div>
    </section>
  );
}
