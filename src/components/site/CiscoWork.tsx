import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Briefcase,
  ClipboardList,
  Code,
  FileCheck,
  FileSpreadsheet,
  FileText,
  FlaskConical,
  GraduationCap,
  Layers,
  Minus,
  Network,
  Plus,
  Server,
  ShieldCheck,
  Timer,
  Users,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import ciscoLogo from "@/assets/certs/cisco.png";
import barclaysLogo from "@/assets/clients/barclays.png";
import cvsLogo from "@/assets/clients/cvs-health.png";
import bofaLogo from "@/assets/clients/bank-of-america.png";
import expediaLogo from "@/assets/clients/expedia.png";
import wiproLogo from "@/assets/clients/wipro.png";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

type Account = {
  name: string;
  logo: string;
  what: string;
  scope: string;
  mode: "migrate" | "upgrade";
  from: string;
  to: string;
  devices: number;
  steps: string[];
  points: string[];
  icons: LucideIcon[];
  stats: { v: string; l: string }[];
  tech: string[];
};

const ACCOUNTS: Account[] = [
  {
    name: "Barclays",
    logo: barclaysLogo,
    what: "Legacy-to-Nexus data-centre migration",
    scope: "87+ devices · Slough Data Center",
    mode: "migrate",
    from: "Legacy core",
    to: "Cisco Nexus",
    devices: 87,
    steps: ["Assess", "PDI plan", "Lab & failover test", "Configs (NAF)", "Cutover + checks"],
    points: [
      "Worked with the bank and third-party vendors to **assess the infrastructure and design the PDI plan** for moving off legacy gear.",
      "**Ran lab simulations and failover tests before production**, built and documented every device configuration, then cut over with pre- and post-checks.",
      "Planned and executed the changes in **Jira and Confluence**, with end-to-end deliverables from requirements to implementation.",
    ],
    icons: [ClipboardList, FlaskConical, Workflow],
    stats: [{ v: "87+", l: "devices migrated" }, { v: "1", l: "data centre (Slough)" }, { v: "Lab", l: "failover-tested first" }],
    tech: ["Nexus", "Data-centre migration", "Failover testing", "Jira", "Confluence"],
  },
  {
    name: "CVS Health",
    logo: cvsLogo,
    what: "ACI fabric upgrade & VLAN migration",
    scope: "Plan · design · implement",
    mode: "upgrade",
    from: "Current ACI",
    to: "Target ACI",
    devices: 40,
    steps: ["Requirements", "Design", "Lab model", "VLAN migration", "Fabric upgrade"],
    points: [
      "Planned, designed and implemented **ACI fabric upgrades and VLAN migration**, aligned to the customer's requirements.",
      "Built **customer lab setups that mirror production**, so configurations and scenarios were proven before go-live.",
      "Supported the customer team on **network and automation questions**.",
    ],
    icons: [Layers, FlaskConical, Users],
    stats: [{ v: "ACI", l: "fabric upgraded" }, { v: "VLAN", l: "migration delivered" }, { v: "Lab", l: "mirrors production" }],
    tech: ["Cisco ACI", "VLAN migration", "Lab modelling"],
  },
  {
    name: "Bank of America",
    logo: bofaLogo,
    what: "Switch migration, hardware refresh & decommission",
    scope: "100+ switches · 50+ changes · 4 sites",
    mode: "migrate",
    from: "Ageing switches",
    to: "Refreshed estate",
    devices: 104,
    steps: ["Change plan", "NCD & LLD docs", "Config changes", "Refresh / decommission", "UAT validation"],
    points: [
      "Delivered **50+ network changes across 4 sites**: configuration changes, migration, hardware refresh and decommission of **Nexus, Catalyst and Arista** switches.",
      "Wrote the **Network Change Documents and Low-Level Designs** used on implementation day: steps, devices, expected output and topology.",
      "In an **Agile/Scrum** team, tested data-centre automation services (pre/post validation, playbook executor, software staging) in UAT, **saving test engineers 300+ man-hours**.",
    ],
    icons: [Wrench, FileText, ShieldCheck],
    stats: [{ v: "100+", l: "switches" }, { v: "50+", l: "changes" }, { v: "4", l: "sites" }, { v: "300+", l: "hours saved" }],
    tech: ["Nexus", "Catalyst", "Arista", "Scrum", "UAT"],
  },
  {
    name: "Expedia",
    logo: expediaLogo,
    what: "ACI fabric upgrade with REST API automation",
    scope: "Upgrade + programmability",
    mode: "upgrade",
    from: "Current ACI",
    to: "Upgraded ACI",
    devices: 36,
    steps: ["Plan", "Fabric design", "REST API automation", "Upgrade", "Verify"],
    points: [
      "Planned and upgraded the customer's **Application Centric Infrastructure (ACI) fabric**.",
      "Enabled **REST API automation for ACI programmability**, working with the customer's engineers and tracking work on a **Kanban** board.",
    ],
    icons: [Layers, Code],
    stats: [{ v: "ACI", l: "fabric upgraded" }, { v: "REST", l: "API automation" }, { v: "Kanban", l: "delivery" }],
    tech: ["Cisco ACI", "REST API", "Kanban"],
  },
  {
    name: "Wipro",
    logo: wiproLogo,
    what: "Standalone ACI fabric upgrade",
    scope: "4.2(3j) → 4.2(7f)",
    mode: "upgrade",
    from: "4.2(3j)",
    to: "4.2(7f)",
    devices: 24,
    steps: ["Understand prod", "MOP", "Pre-upgrade failover", "Upgrade", "NRFU sign-off"],
    points: [
      "Upgraded a standalone **ACI fabric from 4.2(3j) to 4.2(7f)** for production readiness.",
      "Wrote the step-by-step **Method of Procedure (MOP)** and **Network Ready for Use (NRFU)** plan, and ran **pre-upgrade failover testing**.",
    ],
    icons: [Layers, FileText],
    stats: [{ v: "4.2(7f)", l: "upgraded from 4.2(3j)" }, { v: "MOP", l: "written" }, { v: "NRFU", l: "signed off" }],
    tech: ["Cisco ACI", "MOP", "NRFU", "Release management"],
  }
];

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

function Marked({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-semibold text-ink">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** Browser-window frame, like a screenshot of a running tool. */
function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border-2 border-ink bg-white shadow-lift">
      <div className="flex items-center gap-2 border-b-2 border-ink bg-[#ecebef] px-3 py-2">
        <span className="size-2.5 rounded-full bg-gold ring-1 ring-ink/30" />
        <span className="size-2.5 rounded-full bg-ink/40" />
        <span className="size-2.5 rounded-full bg-ink/40" />
        <span className="ml-2 truncate font-mono text-[11px] text-ink/60">{title}</span>
      </div>
      {children}
    </div>
  );
}

/** Runs once when scrolled into view; returns [visible, ref]. */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [seen, ref] as const;
}

/** Steps a counter from 0 to `max` every `ms` once `go` is true. */
function useStepper(max: number, ms: number, go: boolean, runId: number) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!go) return;
    setN(0);
    let i = 0;
    const t = window.setInterval(() => {
      i += 1;
      setN(i);
      if (i >= max) window.clearInterval(t);
    }, ms);
    return () => window.clearInterval(t);
  }, [max, ms, go, runId]);
  return n;
}

const RunButton = ({ onClick, label }: { onClick: () => void; label: string }) => (
  <button
    type="button"
    onClick={onClick}
    className="rounded-full bg-ink px-3.5 py-1.5 text-xs font-bold text-white transition-transform hover:-translate-y-0.5"
  >
    ▶ {label}
  </button>
);

/* ------------------------------------------------------------------ */
/* Prototype 1: internship automation (Excel → XML → ACI REST)          */
/* ------------------------------------------------------------------ */

const ROWS = [
  ["Tenant-A", "BD-App", "EPG-Web", "110"],
  ["Tenant-A", "BD-App", "EPG-API", "120"],
  ["Tenant-A", "BD-Db", "EPG-Db", "130"],
  ["Tenant-B", "BD-Ops", "EPG-Mon", "210"],
];

function ConfigPushDemo() {
  const [seen, ref] = useInView<HTMLDivElement>();
  const [run, setRun] = useState(0);
  const n = useStepper(ROWS.length + 3, 650, seen, run);
  const parsed = Math.min(n, ROWS.length);
  const xml = n > ROWS.length;
  const pushed = n > ROWS.length + 1;
  const done = n > ROWS.length + 2;

  return (
    <div ref={ref}>
      <Frame title="ccpt.internal / deploy (Django)">
        <div className="grid gap-3 p-4 text-[11px] sm:grid-cols-2">
          <div>
            <p className="mb-1.5 font-bold text-ink/70">1 · Dataset (Excel)</p>
            <table className="w-full border-collapse font-mono">
              <thead>
                <tr className="bg-[#1f7a46] text-white">
                  {["Tenant", "BD", "EPG", "VLAN"].map((h) => (
                    <th key={h} className="px-1.5 py-1 text-left font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r, i) => (
                  <tr
                    key={i}
                    className={`border-b border-ink/10 transition-colors duration-300 ${i < parsed ? "bg-gold/40" : ""}`}
                  >
                    {r.map((c, j) => (
                      <td key={j} className="px-1.5 py-1">
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col gap-2">
            <p className="font-bold text-ink/70">2 · Generated XML</p>
            <pre
              className={`flex-1 overflow-hidden rounded-lg bg-ink p-2 font-mono text-[10px] leading-snug text-[#c8f7d0] transition-opacity duration-500 ${xml ? "opacity-100" : "opacity-25"}`}
            >{`<fvTenant name="Tenant-A">
  <fvBD name="BD-App"/>
  <fvAp name="App">
    <fvAEPg name="EPG-Web">
      <fvRsBd tnFvBDName="BD-App"/>
    </fvAEPg>
  </fvAp>
</fvTenant>`}</pre>
            <p
              className={`rounded-lg border px-2 py-1.5 font-mono text-[10px] transition-colors duration-500 ${pushed ? "border-[#1f7a46] bg-[#e7f6ec] text-[#1f7a46]" : "border-ink/15 text-ink/40"}`}
            >
              3 · POST /api/mo/uni.xml → APIC {pushed ? "200 OK" : "…"}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 px-4 py-2.5">
          <p className={`text-xs font-bold ${done ? "text-[#1f7a46]" : "text-ink/50"}`}>
            {done ? "✓ 4 EPGs configured on the fabric · 38 min end to end" : `Parsing rows… ${parsed}/${ROWS.length}`}
          </p>
          <RunButton onClick={() => setRun((x) => x + 1)} label="Run again" />
        </div>
      </Frame>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Prototype 2: full-time automation (migration compliance validation)  */
/* ------------------------------------------------------------------ */

const CHECKS = [
  { dev: "leaf-101", item: "Interfaces up/up", ok: true },
  { dev: "leaf-102", item: "VLAN & EPG bindings", ok: true },
  { dev: "leaf-103", item: "Routing adjacencies", ok: true },
  { dev: "leaf-104", item: "VLAN 210 on Eth1/12", ok: false },
  { dev: "spine-201", item: "Fabric health score", ok: true },
  { dev: "spine-202", item: "Software version", ok: true },
];

function ComplianceDemo() {
  const [seen, ref] = useInView<HTMLDivElement>();
  const [run, setRun] = useState(0);
  const n = useStepper(CHECKS.length + 1, 450, seen, run);
  const done = n > CHECKS.length;
  const fails = CHECKS.filter((c, i) => i < n && !c.ok).length;

  return (
    <div ref={ref}>
      <Frame title="migration-validator · pre vs post check">
        <div className="p-4 text-[11px]">
          <div className="mb-2 grid grid-cols-[1fr_1.6fr_auto] gap-2 font-bold text-ink/60">
            <span>Device</span>
            <span>Check (pre → post)</span>
            <span>Result</span>
          </div>
          <ul className="space-y-1 font-mono">
            {CHECKS.map((c, i) => {
              const state = i < n ? (c.ok ? "pass" : "fail") : "wait";
              return (
                <li
                  key={c.dev}
                  className={`grid grid-cols-[1fr_1.6fr_auto] items-center gap-2 rounded-md px-1.5 py-1 transition-colors duration-300 ${state === "fail" ? "bg-[#fde8e8]" : state === "pass" ? "bg-[#eef8f1]" : "bg-ink/[0.03]"}`}
                >
                  <span>{c.dev}</span>
                  <span className="truncate">{c.item}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${state === "fail" ? "bg-[#d93030] text-white" : state === "pass" ? "bg-[#1f7a46] text-white" : "bg-ink/10 text-ink/50"}`}
                  >
                    {state === "wait" ? "…" : state.toUpperCase()}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 px-4 py-2.5">
          <p className={`text-xs font-bold ${done ? "text-ink" : "text-ink/50"}`}>
            {done ? `✓ Report exported · ${fails} mismatch flagged for review` : `Validating ${Math.min(n, CHECKS.length)}/${CHECKS.length}…`}
          </p>
          <RunButton onClick={() => setRun((x) => x + 1)} label="Run again" />
        </div>
      </Frame>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Prototype 3: account switcher with a live topology                   */
/* ------------------------------------------------------------------ */

const LEAVES = 6;

function Topology({ acc, progress }: { acc: Account; progress: number }) {
  // progress: 0..1 share of devices done
  const doneLeaves = Math.round(progress * LEAVES);
  const doneSpines = progress >= 1 ? 2 : progress > 0.5 ? 1 : 0;
  const nodeX = (i: number) => 40 + i * 64;
  const gold = "#f5d547";
  const grey = "#d9d6df";
  const ink = "#211533";
  const legacy = acc.mode === "migrate";
  return (
    <svg viewBox="0 0 400 210" className="h-auto w-full" role="img" aria-label={`${acc.name} topology prototype`}>
      {/* links */}
      {[0, 1].map((s) =>
        Array.from({ length: LEAVES }, (_, l) => (
          <line
            key={`${s}-${l}`}
            x1={140 + s * 120}
            y1={46}
            x2={nodeX(l)}
            y2={128}
            stroke={l < doneLeaves && s < Math.max(doneSpines, 1) ? gold : grey}
            strokeWidth={2}
          />
        )),
      )}
      {/* spines / core */}
      {[0, 1].map((s) => (
        <g key={s}>
          <rect
            x={110 + s * 120}
            y={26}
            width={60}
            height={28}
            rx={7}
            fill={s < doneSpines ? gold : legacy ? "#efe9da" : "#fff"}
            stroke={ink}
            strokeWidth={2}
          />
          <text x={140 + s * 120} y={45} textAnchor="middle" fontSize={11} fontWeight={700} fill={ink}>
            {legacy ? (s < doneSpines ? "nexus" : "core") : "spine"}-{s + 1}
          </text>
        </g>
      ))}
      {/* leaves / access */}
      {Array.from({ length: LEAVES }, (_, l) => {
        const done = l < doneLeaves;
        return (
          <g key={l} style={{ transition: "all .3s" }}>
            <rect
              x={nodeX(l) - 24}
              y={116}
              width={48}
              height={26}
              rx={6}
              fill={done ? gold : legacy ? "#efe9da" : "#fff"}
              stroke={ink}
              strokeWidth={2}
            />
            <text x={nodeX(l)} y={133} textAnchor="middle" fontSize={10} fontWeight={700} fill={ink}>
              {legacy ? (done ? "new" : "old") : "leaf"}-{l + 1}
            </text>
            {done && (
              <text x={nodeX(l) + 18} y={113} fontSize={12} fill="#1f7a46" fontWeight={800}>
                ✓
              </text>
            )}
            <line x1={nodeX(l)} y1={142} x2={nodeX(l)} y2={170} stroke={grey} strokeWidth={2} />
            <rect x={nodeX(l) - 10} y={170} width={20} height={14} rx={3} fill="#fff" stroke={grey} strokeWidth={2} />
          </g>
        );
      })}
      <text x={200} y={204} textAnchor="middle" fontSize={10} fill="#6b6478">
        Illustrative layout · sample data, no customer details
      </text>
    </svg>
  );
}

const slug = (n: string) => n.toLowerCase().replace(/\s+/g, "-");

function ProjectBlock({ acc, no }: { acc: Account; no: number }) {
  const [run, setRun] = useState(0);
  const [seen, ref] = useInView<HTMLDivElement>();
  const TICKS = 12;
  const n = useStepper(TICKS, 260, seen, run);
  const progress = n / TICKS;
  const stepIdx = Math.min(acc.steps.length - 1, Math.floor(progress * acc.steps.length));
  const count = Math.round(progress * acc.devices);

  return (
    <div
      ref={ref}
      id={`proj-${slug(acc.name)}`}
      className="scroll-mt-24 rounded-2xl border-2 border-ink bg-white p-5 shadow-[6px_6px_0_0_var(--gold)] sm:p-7"
    >
      <div className="flex flex-wrap items-center gap-4">
        <span className="display grid size-14 shrink-0 -rotate-6 place-items-center rounded-xl bg-gold text-2xl text-ink ring-2 ring-ink">
          {String(no).padStart(2, "0")}
        </span>
        <span className="flex h-16 w-36 shrink-0 items-center justify-center rounded-xl bg-white px-3 py-2 ring-2 ring-ink/10 sm:h-20 sm:w-48">
          <img src={acc.logo} alt={`${acc.name} logo`} className="max-h-full max-w-full object-contain" loading="lazy" />
        </span>
        <div className="min-w-0 basis-full sm:basis-0 sm:flex-1">
          <h5 className="display text-3xl leading-none text-ink sm:text-4xl">{acc.name}</h5>
          <p className="mt-1 text-base font-bold text-ink/80 sm:text-lg">{acc.what}</p>
        </div>
        {no === 1 && (
          <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">Latest</span>
        )}
      </div>

      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {acc.stats.map((st) => (
          <li key={st.l} className="rounded-xl border border-ink/10 bg-[#f4f0fb] px-4 py-3">
            <p className="display text-2xl leading-none text-ink sm:text-3xl">{st.v}</p>
            <p className="mt-1 text-xs font-semibold text-ink/60">{st.l}</p>
          </li>
        ))}
      </ul>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div>
          <ul className="space-y-3">
            {acc.points.map((pt, i) => {
              const Icon = acc.icons[i] ?? Workflow;
              return (
                <li key={pt} className="flex gap-3 text-sm leading-relaxed text-ink/75">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-ink text-gold">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="pt-1.5">
                    <Marked text={pt} />
                  </span>
                </li>
              );
            })}
          </ul>
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {acc.tech.map((t) => (
              <li key={t} className="rounded-full border-2 border-ink/15 px-2.5 py-0.5 text-xs font-semibold text-ink">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <Frame title={`change-tracker · ${acc.name.toLowerCase().replace(/\s+/g, "-")}`}>
          <div className="px-4 pt-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-xs font-bold text-ink">
                {acc.from} <span className="text-ink/40">→</span> {acc.to}
              </p>
              <p className="font-mono text-xs text-ink/70">
                {acc.mode === "migrate" ? "devices done" : "nodes upgraded"}:{" "}
                <span className="font-bold text-ink">
                  {count}/{acc.devices}
                  {acc.mode === "migrate" ? "+" : ""}
                </span>
              </p>
            </div>
            <ol className="mt-2 flex gap-1">
              {acc.steps.map((s, i) => (
                <li key={s} className="flex-1">
                  <span
                    className={`block h-1.5 rounded-full transition-colors duration-300 ${i <= stepIdx && n > 0 ? "bg-gold ring-1 ring-ink/20" : "bg-ink/10"}`}
                  />
                  <span className={`mt-1 block text-[9px] leading-tight sm:text-[10px] ${i === stepIdx ? "font-bold text-ink" : "text-ink/50"}`}>
                    {s}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="px-2 pt-1">
            <Topology acc={acc} progress={progress} />
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-ink/10 px-4 py-2.5">
            <p className="text-xs font-bold text-ink/70">
              {progress >= 1 ? "✓ Change complete · post-checks passed" : "Change window in progress…"}
            </p>
            <RunButton onClick={() => setRun((x) => x + 1)} label="Replay" />
          </div>
        </Frame>
      </div>
    </div>
  );
}

function ProjectWork() {
  return (
    <div className="space-y-8">
      {ACCOUNTS.map((acc, i) => (
        <ProjectBlock key={acc.name} acc={acc} no={i + 1} />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Impact cards                                                         */
/* ------------------------------------------------------------------ */

const PORTS: Port[] = [
  { port: "Gi1/0/1", value: 56, pre: "−", suf: "%", unit: "validation time", what: "Automated pre/post migration compliance checks used by 100+ Cisco consulting engineers." },
  { port: "Gi1/0/2", value: 300, pre: "", suf: "+", unit: "man-hours saved", what: "For Bank of America test engineers, by validating services and tightening QA." },
  { port: "Gi1/0/3", value: 100, pre: "", suf: "+", unit: "switches moved", what: "Plus 50+ changes across 4 sites: migrated, refreshed or decommissioned at Bank of America." },
  { port: "Gi1/0/4", value: 87, pre: "", suf: "+", unit: "devices → Nexus", what: "Barclays legacy-to-Nexus move, de-risked with lab simulations and failover tests." },
  { port: "Gi1/0/5", value: 5, pre: "", suf: "", unit: "enterprise accounts", what: "Banking, healthcare and tech: Barclays, Bank of America, CVS Health, Expedia, Wipro." },
];

function CountUp({ to, go }: { to: number; go: boolean }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!go) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1100);
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [go, to]);
  return <>{v}</>;
}

function PortIcon({ up }: { up: boolean }) {
  return (
    <svg viewBox="0 0 44 34" className="h-9 w-12" aria-hidden="true">
      <path d="M2 4h40v24H30v4H14v-4H2z" fill="#0d0a1a" stroke="rgba(255,255,255,.25)" strokeWidth="1.5" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x={8 + i * 3.8} y="8" width="2" height="6" rx=".5" fill={up ? "#f5d742" : "rgba(255,255,255,.2)"} style={{ transition: "fill .4s" }} />
      ))}
    </svg>
  );
}

type Port = { port: string; value: number; pre: string; suf: string; unit: string; what: string };

function PortPanel({ ports, cmd, cols }: { ports: Port[]; cmd: string; cols: string }) {
  const [seen, ref] = useInView<HTMLDivElement>();
  const [lit, setLit] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const ids = ports.map((_, i) => window.setTimeout(() => setLit(i + 1), 250 + i * 280));
    return () => ids.forEach(clearTimeout);
  }, [seen]);

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl bg-ink text-white shadow-[0_18px_40px_-20px_rgba(20,14,40,.6)]">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
        <p className="font-mono text-xs text-white/60">
          jyoti-cx-01# <span className="text-white">{cmd}</span>
        </p>
        <p className="shrink-0 whitespace-nowrap font-mono text-[11px] text-white/50">
          {lit}/{ports.length} ports up
        </p>
      </div>
      <ol className={`grid divide-white/10 sm:divide-x ${cols}`}>
        {ports.map((p, i) => {
          const up = lit > i;
          return (
            <li key={p.port} className="border-b border-white/10 p-5 last:border-b-0 lg:border-b-0">
              <div className="flex items-center justify-between">
                <PortIcon up={up} />
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-white/50">
                  <span className={`size-2 rounded-full transition-colors duration-300 ${up ? "bg-[#4ade80] shadow-[0_0_8px_#4ade80]" : "bg-white/20"}`} />
                  {up ? "up" : "down"}
                </span>
              </div>
              <p className="mt-1 font-mono text-[10px] text-white/40">{p.port}</p>
              <p className="display mt-3 text-5xl text-gold">
                {p.pre}
                <CountUp to={p.value} go={up} />
                {p.suf}
              </p>
              <p className="mt-1 text-sm font-bold">{p.unit}</p>
              <p className="mt-2 text-xs leading-relaxed text-white/65">{p.what}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

const ImpactCards = () => <PortPanel ports={PORTS} cmd="show impact summary" cols="sm:grid-cols-2 lg:grid-cols-5" />;

/* ------------------------------------------------------------------ */
/* People & programs                                                    */
/* ------------------------------------------------------------------ */

const PROGRAMS = [
  { n: 23, label: "engineers cross-skilled", text: "Ran the Cross-Skill Upskill Program with Data Center and Business Critical Services leaders, improving utilisation." },
  { n: 10, label: "interns made project-ready", text: "Managed the Emerging Talent Internship Program and its training roadmap." },
  { n: 4, label: "apprentices supervised", text: "Led an apprentice cohort from onboarding to business readiness (2025–26)." },
  { n: 7, label: "engineers mentored", text: "Trained early-career engineers on ACI upgrades; named ‘Great Mentor’ FY23 by the Data Center Leader." },
];

function Programs() {
  const ports: Port[] = PROGRAMS.map((p, i) => ({ port: `Te1/1/${i + 1}`, value: p.n, pre: "", suf: "", unit: p.label, what: p.text }));
  return <PortPanel ports={ports} cmd="show team neighbors" cols="sm:grid-cols-2 lg:grid-cols-4" />;
}

/* ------------------------------------------------------------------ */
/* Section                                                              */
/* ------------------------------------------------------------------ */

/** One role at the company: title and dates on the right, a chevron to expand or hide its work. */
function SubHead({ icon: Icon, children, note }: { icon: LucideIcon; children: ReactNode; note?: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="grid size-11 -rotate-6 place-items-center rounded-xl bg-ink text-gold">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h4 className="display text-3xl text-ink sm:text-4xl">{children}</h4>
      {note && <span className="w-full text-sm text-ink/60 sm:ml-2 sm:w-auto">{note}</span>}
    </div>
  );
}

type Step = { icon: LucideIcon; label: string };

function Pipeline({ steps }: { steps: Step[] }) {
  return (
    <ol className="flex flex-wrap items-center gap-2">
      {steps.map((st, i) => {
        const last = i === steps.length - 1;
        const Icon = st.icon;
        return (
          <li key={st.label} className="flex items-center gap-2">
            <span
              className={`flex items-center gap-2 rounded-xl border-2 border-ink px-2.5 py-1.5 text-xs font-bold ${last ? "bg-gold text-ink" : "bg-white text-ink"}`}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              {st.label}
            </span>
            {!last && <ArrowRight className="size-4 text-ink/40" aria-hidden="true" />}
          </li>
        );
      })}
    </ol>
  );
}

function ToolCard({ title, steps, children }: { title: string; steps: Step[]; children: ReactNode }) {
  return (
    <div className="rounded-2xl border-2 border-ink bg-white p-5 shadow-[6px_6px_0_0_var(--ink)]">
      <p className="display text-2xl text-ink">{title}</p>
      <div className="mt-3">
        <Pipeline steps={steps} />
      </div>
      <p className="mt-4 text-sm leading-relaxed text-ink/70">{children}</p>
    </div>
  );
}

const START = 2020;
const SPAN = 78; // Jan 2020 → Jun 2026, in months
const pct = (m: number) => `${(m / SPAN) * 100}%`;

function CareerTimeline({ onPick }: { onPick: (role: "ce" | "intern", target?: string) => void }) {
  const chrono = [...ACCOUNTS].reverse();
  return (
    <div className="rounded-2xl border-2 border-ink bg-white p-5 shadow-[6px_6px_0_0_var(--ink)] sm:p-7">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/50">Career map · tap to jump</p>

      <div className="relative mt-6 h-6">
        {Array.from({ length: 7 }, (_, i) => (
          <span
            key={i}
            className="absolute top-0 -translate-x-1/2 font-mono text-[11px] text-ink/50"
            style={{ left: pct(i * 12) }}
          >
            {START + i}
          </span>
        ))}
      </div>
      <div className="relative h-px bg-ink/15" />

      <div className="relative mt-3 h-8">
        <button
          type="button"
          onClick={() => onPick("intern")}
          className="absolute inset-y-0 min-w-6 rounded-lg bg-gold ring-2 ring-ink transition hover:-translate-y-0.5"
          style={{ left: 0, width: pct(6) }}
          aria-label="Open CX Consulting Engineer Intern"
        />
        <button
          type="button"
          onClick={() => onPick("intern")}
          className="absolute top-1/2 -translate-y-1/2 pl-8 text-xs font-bold text-ink hover:underline sm:pl-3"
          style={{ left: pct(6) }}
        >
          Intern · Jan–Jun 2020
        </button>
      </div>
      <div className="relative mt-2 h-11">
        <button
          type="button"
          onClick={() => onPick("ce")}
          className="absolute inset-y-0 flex items-center justify-end rounded-lg bg-[var(--chart-1)] px-3 text-left text-xs font-bold text-white ring-2 ring-ink transition hover:-translate-y-0.5 sm:text-sm"
          style={{ left: pct(7), right: pct(0) }}
        >
          Consulting Engineer · full time
        </button>
      </div>

      <ol className="mt-6 flex flex-wrap items-center gap-2">
        {chrono.map((a, i) => (
          <li key={a.name} className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onPick("ce", `proj-${slug(a.name)}`)}
              className={`flex items-center gap-2 rounded-full border-2 border-ink px-3 py-1.5 text-xs font-bold transition hover:-translate-y-0.5 sm:text-sm ${i === chrono.length - 1 ? "bg-ink text-gold" : "bg-white text-ink"}`}
            >
              <span className="size-2 rounded-full bg-current" />
              {a.name}
            </button>
            {i < chrono.length - 1 && <ArrowRight className="size-4 text-ink/40" aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-ink/50">Client projects, first to latest.</p>
    </div>
  );
}

function Role({
  id,
  icon: Icon,
  title,
  dates,
  type,
  open,
  onToggle,
  children,
}: {
  id: string;
  icon: LucideIcon;
  title: string;
  dates: string;
  type: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div id={id} className="mt-10 scroll-mt-24">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-4 rounded-2xl border-2 border-ink bg-white px-4 py-4 text-left shadow-[6px_6px_0_0_var(--gold)] transition hover:-translate-y-0.5 sm:px-6 sm:py-5"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gold text-ink ring-2 ring-ink sm:size-14">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-ink px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">{type}</span>
            <span className="text-sm text-ink/60">{dates}</span>
          </span>
          <span className="display mt-1 block text-2xl leading-tight text-ink sm:text-4xl">{title}</span>
        </span>
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-white">
          {open ? <Minus className="size-5" aria-hidden="true" /> : <Plus className="size-5" aria-hidden="true" />}
        </span>
      </button>
      {open && <div className="pt-10">{children}</div>}
    </div>
  );
}

export function CiscoWork() {
  const [open, setOpen] = useState<{ ce: boolean; intern: boolean }>({ ce: true, intern: false });
  const pick = (role: "ce" | "intern", target?: string) => {
    setOpen((o) => ({ ...o, [role]: true }));
    window.setTimeout(() => document.getElementById(target ?? `role-${role}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };
  return (
    <section
      id="work"
      className="scroll-mt-20 py-20 text-ink"
      style={{
        backgroundColor: "#f4f0fb",
        backgroundImage:
          "linear-gradient(rgba(91,33,182,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(91,33,182,.07) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <div>
            <h2 className="display text-5xl sm:text-6xl">My Work</h2>
            <div className="mt-6 flex items-center gap-4">
              <span className="grid size-20 shrink-0 -rotate-3 place-items-center rounded-2xl bg-white p-2 shadow-[4px_4px_0_0_var(--gold)] ring-2 ring-ink">
                <img src={ciscoLogo} alt="Cisco" className="w-full" />
              </span>
              <div>
                <h3 className="display text-4xl sm:text-5xl">
                  <span className="bg-[linear-gradient(transparent_58%,var(--gold)_58%,var(--gold)_92%,transparent_92%)] px-1">Cisco</span>
                </h3>
                <p className="mt-2 text-sm">
                  <strong>Bengaluru (India)</strong> <span className="text-ink/60">· Jan 2020 – Jun 2026</span>
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">
              Five-plus years delivering data-centre networks for global banks, healthcare and tech companies, and building
              the automation that made those changes faster and safer.
            </p>
            <p className="mt-4 inline-flex rotate-[-1deg] items-center gap-2 rounded-lg bg-gold px-3 py-1.5 text-sm font-bold ring-2 ring-ink">
              ▶ Live prototypes with sample data (customer data stays private)
            </p>
          </div>
          <CareerTimeline onPick={pick} />
        </div>

        <Role
          id="role-ce"
          icon={Briefcase}
          title="Consulting Engineer"
          dates="Aug 2020 – Jun 2026"
          type="Full time"
          open={open.ce}
          onToggle={() => setOpen((o) => ({ ...o, ce: !o.ce }))}
        >
          <SubHead icon={Network} note="Latest first">
            Customers I worked for
          </SubHead>
          <ProjectWork />

          <div className="mt-16">
            <SubHead icon={Code} note="Built to make every change faster and safer">
              Automation tools I built
            </SubHead>
            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
              <ComplianceDemo />
              <div className="space-y-6">
                <ToolCard
                  title="Migration compliance validation"
                  steps={[
                    { icon: Server, label: "Device state" },
                    { icon: Code, label: "Python checks" },
                    { icon: FileCheck, label: "Pass / fail report" },
                    { icon: Timer, label: "−56% time" },
                  ]}
                >
                  Automated pre- and post-migration checks used by <strong className="text-ink">100+ consulting engineers</strong>.
                </ToolCard>
                <ToolCard
                  title="CAFÉ"
                  steps={[
                    { icon: Network, label: "ACI fabric" },
                    { icon: Code, label: "Python" },
                    { icon: FileSpreadsheet, label: "Excel audit" },
                  ]}
                >
                  Exports device data to Excel for <strong className="text-ink">ACI Day-2 audits, health checks and change management</strong>.
                </ToolCard>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <SubHead icon={Timer}>Impact in numbers</SubHead>
            <ImpactCards />
          </div>

          <div className="mt-16">
            <SubHead icon={Users}>Growing the team</SubHead>
            <Programs />
          </div>
        </Role>

        <Role
          id="role-intern"
          icon={GraduationCap}
          title="CX Consulting Engineer Intern"
          dates="Jan 2020 – Jun 2020"
          type="Internship"
          open={open.intern}
          onToggle={() => setOpen((o) => ({ ...o, intern: !o.intern }))}
        >
          <SubHead icon={Code}>Automation I built</SubHead>
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <ConfigPushDemo />
            <div className="space-y-6">
              <ToolCard
                title="Config Compliance Performance Tool"
                steps={[
                  { icon: FileSpreadsheet, label: "Excel dataset" },
                  { icon: Code, label: "Django app" },
                  { icon: FileText, label: "XML" },
                  { icon: Network, label: "ACI REST API" },
                ]}
              >
                A Django web app on a Linux server that pushes configuration to Cisco ACI, demoed to senior leadership.
              </ToolCard>
              <PortPanel
                cmd="show internship impact"
                cols=""
                ports={[{ port: "Gi0/0/1", value: 80, pre: "−", suf: "%", unit: "manual deployment effort", what: "Provisioning went from 2–3 hours to under 40 minutes." }]}
              />
            </div>
          </div>
        </Role>
      </div>
    </section>
  );
}
