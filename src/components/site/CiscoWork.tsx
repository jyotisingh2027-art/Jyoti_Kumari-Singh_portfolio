import { useEffect, useRef, useState, type ReactNode } from "react";
import dinoExportShot from "@/assets/dino-handover-export.png";
import dinoPushShot from "@/assets/dino-push-dashboard.png";
import dinoDeployShot from "@/assets/dino-deploy-run.png";
import {
  ArrowRight,
  ArrowUpRight,
  X,
  ChevronDown,
  CircleCheck,
  Lightbulb,
  Target,
  TriangleAlert,
  Bug,
  Award,
  BookOpen,
  Mic,
  Route,
  Sprout,
  UserPlus,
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
  Upload,
  Download,
  Video,
  User,
  UserCog,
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

type Viz =
  | "rack"
  | "dc"
  | "lab"
  | "fabric"
  | "vlan"
  | "tickets"
  | "sites"
  | "clock"
  | "api"
  | "kanban"
  | "upgrade"
  | "checklist"
  | "stamp";

type Account = {
  name: string;
  logo: string;
  logoTall?: boolean;
  what: string;
  scope: string;
  mode: "migrate" | "upgrade";
  from: string;
  to: string;
  devices: number;
  /** Leaf count drawn in the topology (defaults to LEAVES). */
  leaves?: number;
  steps: string[];
  points: string[];
  icons: LucideIcon[];
  stats: { v: string; l: string; viz: Viz; n?: number }[];
  tech: string[];
  /** Who was on the project (shown on the story card). */
  team?: { n: number; role: string; area?: string; me?: boolean }[];
  /** Tools and technology used, grouped (shown on the story card). */
  stack?: { group: string; items: string[] }[];
  /** Plain-language story card (problem → impact first, details on click). */
  story?: {
    title: string;
    problem: string;
    did: string;
    impact: string;
    /** Something that went wrong mid-project and how it was handled. */
    challenge?: string;
    before: { label: string; note: string };
    after: { label: string; note: string };
    facts: { v: string; l: string }[];
    analogy: string;
    whatIf: string;
    details: { step: string; text: string }[];
  };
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
    stats: [{ v: "87+", l: "successful devices migrated", viz: "rack", n: 87 }, { v: "1", l: "data centre", viz: "dc" }, { v: "GNS3", l: "Lab tested scenarios", viz: "lab" }],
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
    stats: [{ v: "ACI", l: "fabric upgraded", viz: "fabric" }, { v: "VLAN", l: "migration delivered", viz: "vlan" }, { v: "Lab", l: "mirrors production", viz: "lab" }],
    tech: ["Cisco ACI", "VLAN migration", "Lab modelling"],
  },
  {
    name: "Bank of America",
    logo: bofaLogo,
    logoTall: true,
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
    stats: [{ v: "100+", l: "switches", viz: "rack", n: 100 }, { v: "50+", l: "changes", viz: "tickets" }, { v: "4", l: "sites", viz: "sites", n: 4 }, { v: "300+", l: "hours saved", viz: "clock" }],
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
    stats: [{ v: "ACI", l: "fabric upgraded", viz: "fabric" }, { v: "REST", l: "API automation", viz: "api" }, { v: "Kanban", l: "delivery", viz: "kanban" }],
    tech: ["Cisco ACI", "REST API", "Kanban"],
  },
  {
    name: "Wipro",
    logo: wiproLogo,
    logoTall: true,
    what: "Standalone ACI fabric upgrade",
    scope: "4.2(3j) → 4.2(7f)",
    mode: "upgrade",
    from: "4.2(3j)",
    to: "4.2(7f)",
    devices: 11,
    leaves: 6,
    steps: ["Understand prod", "Method of Procedure", "Pre-upgrade failover", "Upgrade", "Network Ready for Use sign-off"],
    points: [
      "Upgraded a standalone **ACI fabric from 4.2(3j) to 4.2(7f)** for production readiness.",
      "Wrote the step-by-step **Method of Procedure** and **Network Ready for Use** plan, and ran **pre-upgrade failover testing**.",
    ],
    icons: [Layers, FileText],
    stats: [{ v: "4.2(7f)", l: "upgraded from 4.2(3j)", viz: "upgrade" }, { v: "Method of Procedure", l: "written", viz: "checklist" }, { v: "Network Ready for Use", l: "signed off", viz: "stamp" }],
    story: {
      title: "Keeping a live data centre up to date without breaking it",
      problem:
        "Wipro’s data-centre network (Cisco ACI) ran a software version that was reaching end of support, and the team wanted the new features in the latest release.",
      did: "Planned and ran the upgrade step by step: a written change plan, failover tests before touching anything, then a formal ‘ready for use’ sign-off.",
      impact:
        "Upgraded all 11 devices in a single maintenance window with zero downtime, and the network signed off as ready for use.",
      challenge:
        "Mid-upgrade we hit a bug. Root-cause analysis showed a physical device had to be replaced, so the planned 12-hour window ran to 23 hours. We replaced it and still finished in the same window, with zero downtime.",
      before: { label: "4.2(3j)", note: "Reaching end of support" },
      after: { label: "4.2(7f)", note: "Supported, with new features" },
      facts: [
        { v: "11", l: "devices upgraded" },
        { v: "3 · 2 · 6", l: "APIC · spines · leaves" },
        { v: "0", l: "downtime" },
        { v: "1 / 1", l: "maintenance window succeeded" },
      ],
      analogy:
        "Like updating your phone before its version stops getting security fixes: you do it overnight, check every app still works, and wake up with new features.",
      whatIf:
        "The network would keep running unsupported software: no fixes for new bugs or security gaps, and no access to the new features the business wanted.",
      details: [
        { step: "Understand", text: "Mapped how the production fabric was built and what ran on it." },
        { step: "Plan", text: "Wrote the Method of Procedure: the exact, step-by-step change plan." },
        { step: "Test", text: "Ran pre-upgrade failover tests to prove nothing breaks if one part goes down." },
        { step: "Upgrade", text: "Upgraded the 3 APIC controllers, 2 spines and 6 leaves in order, with zero downtime." },
        { step: "Recover", text: "Hit a bug mid-upgrade; after root-cause analysis the faulty device was replaced and the upgrade finished in the same window (12 hours planned, 23 hours actual)." },
        { step: "Sign-off", text: "Completed the Network Ready for Use checks with the customer." },
      ],
    },
    tech: ["Cisco ACI", "Method of Procedure", "Network Ready for Use", "Release management"],
    team: [
      { n: 1, role: "Me", area: "Data Center & Cloud", me: true },
      { n: 1, role: "Tech Lead", area: "Data Center & Cloud" },
      { n: 1, role: "Tech Lead", area: "Security" },
      { n: 1, role: "Engineer", area: "Security" },
      { n: 3, role: "Project Managers" },
      { n: 1, role: "Architect" },
    ],
    stack: [
      { group: "Platform", items: ["Cisco ACI", "3 APIC controllers", "Nexus 9000 spine & leaf switches"] },
      { group: "Upgrade", items: ["APIC firmware management", "Cisco release notes & upgrade path"] },
      { group: "Configuration & checks", items: ["CLI over SSH (APIC & switch)"] },
      { group: "Design & docs", items: ["Microsoft Visio (topology)", "MS Word & Excel (Method of Procedure, Network Ready for Use)"] },
    ],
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
      <Frame title="dino.internal / deploy (Django)">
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


const CAFE_ROWS = [
  { node: "spine-201", role: "spine", ver: "5.2(7g)", health: 98, faults: 0 },
  { node: "spine-202", role: "spine", ver: "5.2(7g)", health: 97, faults: 0 },
  { node: "leaf-101", role: "leaf", ver: "15.2(7g)", health: 95, faults: 1 },
  { node: "leaf-102", role: "leaf", ver: "15.2(7g)", health: 82, faults: 4 },
  { node: "leaf-103", role: "leaf", ver: "15.2(7g)", health: 96, faults: 0 },
];

function CafeDemo() {
  const [seen, ref] = useInView<HTMLDivElement>();
  const [run, setRun] = useState(0);
  const n = useStepper(CAFE_ROWS.length + 1, 420, seen, run);
  const done = n > CAFE_ROWS.length;
  return (
    <div ref={ref}>
      <Frame title="cafe.py · network devices → Excel">
        <div className="p-4">
          <div className="mb-2 flex items-center gap-2 text-[11px] font-bold text-ink/60">
            <FileSpreadsheet className="size-4 text-[#1f7a46]" aria-hidden="true" />
            fabric_day2_audit.xlsx
          </div>
          <div className="overflow-hidden rounded-md ring-1 ring-ink/10">
            <div className="grid grid-cols-[1.2fr_0.8fr_1fr_1.2fr_0.6fr] gap-2 bg-[#1f7a46] px-2 py-1.5 font-mono text-[11px] font-bold text-white">
              <span>Node</span>
              <span>Role</span>
              <span>Version</span>
              <span>Health</span>
              <span>Faults</span>
            </div>
            {CAFE_ROWS.map((r, i) => {
              const on = i < n;
              return (
                <div
                  key={r.node}
                  className={`grid grid-cols-[1.2fr_0.8fr_1fr_1.2fr_0.6fr] items-center gap-2 border-t border-ink/5 px-2 py-1.5 font-mono text-[11px] transition-all duration-300 ${on ? "bg-[#fdf6d8] opacity-100" : "bg-white opacity-30"}`}
                >
                  <span>{r.node}</span>
                  <span>{r.role}</span>
                  <span>{r.ver}</span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 flex-1 rounded-full bg-ink/10">
                      <span
                        className={`block h-1.5 rounded-full transition-all duration-500 ${r.health < 90 ? "bg-[#d97706]" : "bg-[#1f7a46]"}`}
                        style={{ width: on ? `${r.health}%` : "0%" }}
                      />
                    </span>
                    {r.health}
                  </span>
                  <span className={r.faults ? "font-bold text-[#d93030]" : ""}>{r.faults}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 px-4 py-2.5">
          <p className={`text-xs font-bold ${done ? "text-ink" : "text-ink/50"}`}>
            {done ? "✓ Audit sheet ready · 1 node below health target" : `Collecting ${Math.min(n, CAFE_ROWS.length)}/${CAFE_ROWS.length} nodes…`}
          </p>
          <RunButton onClick={() => setRun((x) => x + 1)} label="Run again" />
        </div>
      </Frame>
    </div>
  );
}

function ToolTitle({ name, desc }: { name: string; desc?: string }) {
  return (
    <h5 className="mb-5 text-base font-bold text-ink sm:text-lg">
      <span className="bg-[linear-gradient(transparent_55%,var(--gold)_55%,var(--gold)_92%,transparent_92%)] px-1">{name}</span>
      {desc && (
        <>
          <span className="text-ink/50"> – </span>
          {desc}
        </>
      )}
    </h5>
  );
}

/* ------------------------------------------------------------------ */
/* Prototype 3: account switcher with a live topology                   */
/* ------------------------------------------------------------------ */

const LEAF_COUNT = 6;

function Topology({ acc, progress }: { acc: Account; progress: number }) {
  // progress: 0..1 share of devices done
  const LEAVES = acc.leaves ?? LEAF_COUNT;
  const doneLeaves = Math.round(progress * LEAVES);
  const doneSpines = progress >= 1 ? 2 : progress > 0.5 ? 1 : 0;
  const nodeX = (i: number) => 200 + (i - (LEAVES - 1) / 2) * 64;
  const gold = "#d6b875";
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


/* ------------------------------------------------------------------ */
/* Stat visuals                                                         */
/* ------------------------------------------------------------------ */

const INK = "var(--ink)";
const GOLD = "var(--gold)";
const PURPLE = "var(--chart-1)";
const MUTED = "rgba(30,16,60,.14)";

function StatViz({ kind, n = 0, go }: { kind: Viz; n?: number; go: boolean }) {
  const units = kind === "rack" ? Math.ceil(n / 10) : 0;
  const max = { rack: units, sites: n, tickets: 5, checklist: 4, clock: 12 }[kind as string] ?? 6;
  const k = useStepper(max, kind === "clock" ? 90 : 220, go, 0);
  const t = "transition-all duration-500";

  switch (kind) {
    case "rack": {
      // two cabinets of 1U blades; each blade = 10 devices
      return (
        <svg viewBox="0 0 120 56" className="h-16 w-full" preserveAspectRatio="xMinYMid meet" role="img" aria-label={`${n}+ devices, one blade per ten`}>
          {[0, 1].map((c) => (
            <g key={c} transform={`translate(${c * 40 + 2},1)`}>
              <rect width="36" height="54" rx="3" fill="white" stroke={INK} strokeWidth="1.5" />
              {[0, 1, 2, 3, 4].map((r) => {
                const i = c * 5 + r;
                if (i >= units) return null;
                const on = k > i;
                return (
                  <g key={r} transform={`translate(3,${3 + r * 10})`}>
                    <rect width="30" height="8" rx="1.5" fill={on ? INK : MUTED} className={t} />
                    {[0, 1, 2].map((d) => (
                      <circle key={d} cx={22 + d * 3} cy="4" r="1" fill={on ? GOLD : "white"} className={t} />
                    ))}
                  </g>
                );
              })}
            </g>
          ))}
          <text x="84" y="22" fontSize="8.5" fill={INK} opacity=".6" fontFamily="monospace">1 blade</text>
          <text x="84" y="31" fontSize="8.5" fill={INK} opacity=".6" fontFamily="monospace">= 10</text>
        </svg>
      );
    }
    case "dc":
      return (
        <svg viewBox="0 0 120 56" className="h-16 w-full" preserveAspectRatio="xMinYMid meet" role="img" aria-label="One data centre">
          <path d="M4 20 L32 6 L60 20 V54 H4 Z" fill="white" stroke={INK} strokeWidth="1.5" />
          {[0, 1, 2].map((r) => (
            <g key={r} transform={`translate(${10 + r * 15},24)`}>
              <rect width="11" height="28" rx="1.5" fill={INK} />
              {[0, 1, 2, 3].map((d) => (
                <circle key={d} cx="5.5" cy={5 + d * 6} r="1.2" fill={go ? GOLD : "white"} className={t} style={{ transitionDelay: `${(r * 4 + d) * 60}ms` }} />
              ))}
            </g>
          ))}
          <path d="M66 32 H112" stroke={GOLD} strokeWidth="2.5" strokeDasharray="4 3" className={go ? "animate-pulse" : ""} />
          <circle cx="112" cy="32" r="3" fill={PURPLE} />
        </svg>
      );
    case "lab": {
      const nodes = [
        [20, 16],
        [60, 10],
        [100, 18],
        [40, 44],
        [82, 44],
      ];
      const links = [[0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [2, 4], [3, 4]];
      return (
        <svg viewBox="0 0 120 56" className="h-16 w-full" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Lab topology">
          <rect x="1" y="1" width="118" height="54" rx="4" fill="white" stroke={INK} strokeDasharray="3 3" opacity=".5" />
          {links.map(([a, b], i) => (
            <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={k > i % 6 ? GOLD : MUTED} strokeWidth="2" className={t} />
          ))}
          {nodes.map(([x, y], i) => (
            <rect key={i} x={x - 7} y={y - 5} width="14" height="10" rx="2" fill={INK} />
          ))}
        </svg>
      );
    }
    case "fabric":
      return (
        <svg viewBox="0 0 120 56" className="h-16 w-full" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Spine-leaf fabric">
          {[38, 82].map((sx, i) =>
            [12, 42, 72, 102].map((lx, j) => (
              <line key={`${i}${j}`} x1={sx} y1="12" x2={lx} y2="44" stroke={k > j + i ? PURPLE : MUTED} strokeWidth="1.8" className={t} />
            )),
          )}
          {[38, 82].map((x) => (
            <rect key={x} x={x - 12} y="4" width="24" height="12" rx="3" fill={GOLD} stroke={INK} strokeWidth="1.5" />
          ))}
          {[12, 42, 72, 102].map((x) => (
            <rect key={x} x={x - 10} y="40" width="20" height="12" rx="3" fill="white" stroke={INK} strokeWidth="1.5" />
          ))}
        </svg>
      );
    case "vlan": {
      const cols = [PURPLE, GOLD, INK, "#22c55e"];
      return (
        <svg viewBox="0 0 120 56" className="h-16 w-full" preserveAspectRatio="xMinYMid meet" role="img" aria-label="VLANs moved to new lanes">
          {cols.map((c, i) => (
            <g key={i}>
              <rect x="2" y={4 + i * 13} width="116" height="9" rx="4.5" fill={MUTED} />
              <rect x="2" y={4 + i * 13} width="22" height="9" rx="4.5" fill={c} />
              <text x="7" y={11 + i * 13} fontSize="6.5" fontWeight="700" fill={i === 1 ? INK : "white"} fontFamily="monospace">
                {(i + 1) * 10}
              </text>
              <circle cx={go ? 108 : 34} cy={8.5 + i * 13} r="3.5" fill={c} stroke={INK} strokeWidth="1" style={{ transition: `cx 1.2s ${i * 150}ms ease-out` }} />
            </g>
          ))}
        </svg>
      );
    }
    case "tickets":
      return (
        <svg viewBox="0 0 120 56" className="h-16 w-full" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Change tickets closed">
          {[0, 1, 2, 3, 4].map((i) => {
            const on = k > i;
            return (
              <g key={i} transform={`translate(${4 + i * 17},${4 + (i % 2) * 4})`}>
                <rect width="24" height="40" rx="3" fill="white" stroke={INK} strokeWidth="1.5" />
                <rect x="4" y="6" width="16" height="2.5" rx="1" fill={MUTED} />
                <rect x="4" y="12" width="11" height="2.5" rx="1" fill={MUTED} />
                <circle cx="12" cy="29" r="6" fill={on ? GOLD : MUTED} stroke={INK} strokeWidth="1" className={t} />
                {on && <path d="M9 29 l2.2 2.3 L15.5 27" fill="none" stroke={INK} strokeWidth="1.6" />}
              </g>
            );
          })}
          <text x="96" y="52" fontSize="8.5" fill={INK} opacity=".6" fontFamily="monospace">×10</text>
        </svg>
      );
    case "sites": {
      const xs = Array.from({ length: n }, (_, i) => 14 + (i * 92) / Math.max(1, n - 1));
      return (
        <svg viewBox="0 0 120 56" className="h-16 w-full" preserveAspectRatio="xMinYMid meet" role="img" aria-label={`${n} sites connected`}>
          <line x1={xs[0]} y1="44" x2={xs[xs.length - 1]} y2="44" stroke={MUTED} strokeWidth="2" />
          <line x1={xs[0]} y1="44" x2={xs[Math.max(0, Math.min(k, n) - 1)] ?? xs[0]} y2="44" stroke={GOLD} strokeWidth="2.5" className={t} />
          {xs.map((x, i) => (
            <g key={i} transform={`translate(${x - 10},6)`}>
              <rect width="20" height="30" rx="2" fill={k > i ? INK : "white"} stroke={INK} strokeWidth="1.5" className={t} />
              {[0, 1, 2].map((r) => (
                <rect key={r} x="5" y={5 + r * 8} width="10" height="3" rx="1" fill={k > i ? GOLD : MUTED} className={t} />
              ))}
              <circle cx="10" cy="38" r="3" fill={k > i ? GOLD : MUTED} stroke={INK} strokeWidth="1" />
            </g>
          ))}
        </svg>
      );
    }
    case "clock": {
      const r = 22;
      const c = 2 * Math.PI * r;
      const frac = Math.min(1, k / 12);
      return (
        <svg viewBox="0 0 120 56" className="h-16 w-full" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Hours saved">
          <circle cx="28" cy="28" r={r} fill="white" stroke={MUTED} strokeWidth="6" />
          <circle
            cx="28"
            cy="28"
            r={r}
            fill="none"
            stroke={GOLD}
            strokeWidth="6"
            strokeDasharray={`${c * frac} ${c}`}
            transform="rotate(-90 28 28)"
            className={t}
          />
          <line x1="28" y1="28" x2={28 + 14 * Math.sin(frac * 2 * Math.PI)} y2={28 - 14 * Math.cos(frac * 2 * Math.PI)} stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="28" cy="28" r="2.5" fill={INK} />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${62 + i * 18},10)`} opacity={frac > (i + 1) / 3.2 ? 1 : 0.2} className={t}>
              <path d="M0 0 H12 L6 8 L12 16 H0 L6 8 Z" fill={GOLD} stroke={INK} strokeWidth="1.2" />
              <text x="6" y="32" fontSize="7" textAnchor="middle" fill={INK} fontFamily="monospace">100h</text>
            </g>
          ))}
        </svg>
      );
    }
    case "api":
      return (
        <svg viewBox="0 0 120 56" className="h-16 w-full" preserveAspectRatio="xMinYMid meet" role="img" aria-label="REST API calls to the fabric">
          <rect x="2" y="12" width="34" height="32" rx="4" fill={INK} />
          <text x="19" y="33" fontSize="12" fontWeight="700" textAnchor="middle" fill={GOLD} fontFamily="monospace">{"{ }"}</text>
          <path d="M40 28 H80" stroke={MUTED} strokeWidth="2" />
          <circle cx={go ? 78 : 42} cy="28" r="3.5" fill={GOLD} stroke={INK} strokeWidth="1" style={{ transition: "cx 1s ease-in-out" }} />
          <text x="60" y="20" fontSize="6.5" textAnchor="middle" fill={INK} opacity=".6" fontFamily="monospace">POST</text>
          <rect x="84" y="10" width="34" height="36" rx="4" fill="white" stroke={INK} strokeWidth="1.5" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x="89" y={15 + i * 10} width="24" height="6" rx="1.5" fill={go ? PURPLE : MUTED} className={t} style={{ transitionDelay: `${600 + i * 150}ms` }} />
          ))}
        </svg>
      );
    case "kanban":
      return (
        <svg viewBox="0 0 120 56" className="h-16 w-full" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Kanban board">
          {["To do", "Doing", "Done"].map((h, i) => (
            <g key={h} transform={`translate(${2 + i * 40},2)`}>
              <rect width="36" height="52" rx="3" fill="white" stroke={INK} strokeWidth="1.2" />
              <text x="18" y="9" fontSize="6" textAnchor="middle" fill={INK} opacity=".6" fontFamily="monospace">{h}</text>
            </g>
          ))}
          {[0, 1, 2].map((j) => {
            const col = Math.min(2, Math.max(0, k - j));
            return <rect key={j} x={6 + col * 40} y={14 + j * 12} width="28" height="9" rx="2" fill={col === 2 ? GOLD : col === 1 ? PURPLE : MUTED} stroke={INK} strokeWidth="1" style={{ transition: "x .5s, fill .5s" }} />;
          })}
        </svg>
      );
    case "upgrade":
      return (
        <svg viewBox="0 0 120 56" className="h-16 w-full" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Version upgrade">
          <rect x="2" y="18" width="44" height="20" rx="10" fill="white" stroke={INK} strokeWidth="1.5" />
          <text x="24" y="31" fontSize="8" textAnchor="middle" fill={INK} opacity=".6" fontFamily="monospace">4.2(3j)</text>
          <path d="M50 28 H68" stroke={INK} strokeWidth="2" />
          <path d="M65 23 L71 28 L65 33" fill="none" stroke={INK} strokeWidth="2" />
          <rect x="74" y="18" width="44" height="20" rx="10" fill={go ? GOLD : "white"} stroke={INK} strokeWidth="1.5" className={t} style={{ transitionDelay: "400ms" }} />
          <text x="96" y="31" fontSize="8" fontWeight="700" textAnchor="middle" fill={INK} fontFamily="monospace">4.2(7f)</text>
        </svg>
      );
    case "checklist":
      return (
        <svg viewBox="0 0 120 56" className="h-16 w-full" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Method of procedure steps">
          <rect x="2" y="1" width="70" height="54" rx="3" fill="white" stroke={INK} strokeWidth="1.5" />
          {[0, 1, 2, 3].map((i) => {
            const on = k > i;
            return (
              <g key={i} transform={`translate(8,${7 + i * 12})`}>
                <rect width="8" height="8" rx="1.5" fill={on ? GOLD : "white"} stroke={INK} strokeWidth="1.2" className={t} />
                {on && <path d="M1.8 4 l1.8 2 L6.5 2" fill="none" stroke={INK} strokeWidth="1.4" />}
                <rect x="13" y="2.5" width={[40, 32, 44, 28][i]} height="3" rx="1.5" fill={MUTED} />
              </g>
            );
          })}
          <text x="80" y="30" fontSize="8.5" fill={INK} opacity=".6" fontFamily="monospace">step</text>
          <text x="80" y="39" fontSize="8.5" fill={INK} opacity=".6" fontFamily="monospace">by step</text>
        </svg>
      );
    case "stamp":
      return (
        <svg viewBox="0 0 120 56" className="h-16 w-full" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Network ready for use, signed off">
          <rect x="2" y="1" width="56" height="54" rx="3" fill="white" stroke={INK} strokeWidth="1.5" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x="8" y={9 + i * 9} width={[40, 30, 36, 22][i]} height="3" rx="1.5" fill={MUTED} />
          ))}
          <g transform="translate(78,28) rotate(-12)" opacity={go ? 1 : 0} style={{ transition: "opacity .4s .3s, transform .4s" }}>
            <circle r="20" fill="none" stroke={PURPLE} strokeWidth="2.5" />
            <circle r="15" fill="none" stroke={PURPLE} strokeWidth="1" />
            <text y="2.5" fontSize="8" fontWeight="800" textAnchor="middle" fill={PURPLE} fontFamily="monospace">READY</text>
          </g>
        </svg>
      );
  }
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
        <img
          src={acc.logo}
          alt={`${acc.name} logo`}
          className={`w-auto max-w-[60%] object-contain sm:max-w-[280px] ${acc.logoTall ? "h-20 sm:h-24" : "h-12 sm:h-16"}`}
          loading="lazy"
        />
        <h5 className="sr-only">{acc.name}</h5>
      </div>
      <p className="mt-4 text-lg font-bold text-ink/85 sm:text-xl">{acc.what}</p>

      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {acc.stats.map((st) => (
          <li key={st.l} className="rounded-xl border border-ink/10 bg-soft px-4 pt-3 pb-3">
            <StatViz kind={st.viz} n={st.n} go={seen} />
            <p className={`mt-2 text-2xl leading-none text-ink sm:text-3xl ${/\d\./.test(st.v) ? "font-mono font-bold" : "display"}`}>{st.v}</p>
            <p className="mt-1 text-xs font-semibold capitalize text-ink/60">{st.l}</p>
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

function StoryBlock({ acc, no }: { acc: Account; no: number }) {
  const st = acc.story!;
  const open = true;
  const [run, setRun] = useState(0);
  const [seen, ref] = useInView<HTMLDivElement>();
  const TICKS = 12;
  const n = useStepper(TICKS, 260, seen && open, run);
  const progress = n / TICKS;
  const flow: { icon: LucideIcon; tag: string; text: string; tone: "plain" | "purple" | "gold" | "ink" }[] = [
    { icon: TriangleAlert, tag: "Problem", text: st.problem, tone: "plain" },
    { icon: Workflow, tag: "What I did", text: st.did, tone: "purple" },
    ...(st.challenge ? [{ icon: Bug, tag: "Unexpected challenge", text: st.challenge, tone: "gold" as const }] : []),
    { icon: Target, tag: "Impact", text: st.impact, tone: "ink" },
  ];
  const toneCls = {
    plain: "bg-white text-ink ring-1 ring-ink/10",
    purple: "bg-[var(--chart-1)] text-white",
    gold: "bg-gold text-ink",
    ink: "bg-ink text-white",
  } as const;
  const roleIcon = (role: string, area?: string): LucideIcon =>
    role === "Me" ? Network : /architect/i.test(role) ? Layers : /project/i.test(role) ? ClipboardList : area === "Security" ? ShieldCheck : Server;
  return (
    <div
      ref={ref}
      id={`proj-${slug(acc.name)}`}
      className="scroll-mt-24 overflow-hidden rounded-2xl border-2 border-ink bg-soft shadow-[6px_6px_0_0_var(--gold)]"
    >
      {/* Slide header */}
      <div className="relative overflow-hidden bg-ink px-5 py-6 text-white sm:px-7">
        <div aria-hidden="true" className="absolute -top-24 -right-16 size-72 rounded-full bg-[var(--chart-1)] opacity-40 blur-3xl" />
        <div className="relative grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <div className="flex items-center gap-3">
              <span className="display grid size-12 shrink-0 -rotate-6 place-items-center rounded-xl bg-gold text-xl text-ink">
                {String(no).padStart(2, "0")}
              </span>
              <span className="rounded-xl bg-white px-3 py-1">
                <img src={acc.logo} alt={`${acc.name} logo`} className={`w-auto object-contain ${acc.logoTall ? "h-14" : "h-10"}`} loading="lazy" />
              </span>
              <h5 className="sr-only">{acc.name}</h5>
            </div>
            <p className="display mt-4 text-3xl leading-[1.05] sm:text-4xl">{st.title}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-dashed border-white/30 px-4 py-3 text-center">
              <p className="font-mono text-xl font-bold text-white/50 line-through decoration-white/40">{st.before.label}</p>
              <p className="mt-1 text-[11px] text-white/55">{st.before.note}</p>
            </div>
            <ArrowRight className="size-6 shrink-0 text-gold" aria-hidden="true" />
            <div className="rounded-xl bg-gold px-4 py-3 text-center text-ink shadow-[0_0_30px_-6px_var(--gold)]">
              <p className="font-mono text-xl font-bold">{st.after.label}</p>
              <p className="mt-1 text-[11px] font-semibold">{st.after.note}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-7">
        {/* Big numbers */}
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {st.facts.map((f) => (
            <li key={f.l} className="rounded-2xl bg-white px-4 py-4 shadow-sm ring-1 ring-ink/5">
              <p className="display text-4xl leading-none text-[var(--chart-1)] sm:text-5xl">{f.v}</p>
              <p className="mt-2 text-xs font-bold tracking-wide text-ink/60 uppercase">{f.l}</p>
            </li>
          ))}
        </ul>

        {/* Story flow */}
        <ol className={`mt-5 grid gap-3 ${flow.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {flow.map(({ icon: Icon, tag, text, tone }, i) => (
            <li key={tag} className={`relative flex flex-col rounded-2xl p-4 ${toneCls[tone]}`}>
              <div className="flex items-center justify-between">
                <span className={`grid size-9 place-items-center rounded-full ${tone === "plain" ? "bg-ink text-gold" : tone === "gold" ? "bg-ink text-gold" : "bg-white/15 text-gold"}`}>
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="display text-2xl opacity-30">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-3 text-[11px] font-bold tracking-[0.18em] uppercase opacity-70">{tag}</p>
              <p className="mt-1 text-[14px] leading-snug">{text}</p>
              {i < flow.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="absolute top-1/2 -right-[13px] z-10 hidden size-5 -translate-y-1/2 rounded-full bg-soft p-0.5 text-ink lg:block"
                />
              )}
            </li>
          ))}
        </ol>

        {/* Analogy + what-if */}
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <p className="flex gap-3 rounded-2xl bg-gold/35 px-4 py-3.5 text-sm leading-relaxed text-ink">
            <Lightbulb className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            <span>
              <strong>In simple terms: </strong>
              {st.analogy}
            </span>
          </p>
          <p className="flex gap-3 rounded-2xl border-2 border-dashed border-ink/25 px-4 py-3.5 text-sm leading-relaxed text-ink/80">
            <TriangleAlert className="mt-0.5 size-5 shrink-0 text-ink" aria-hidden="true" />
            <span>
              <strong className="text-ink">Impact if this wasn’t done: </strong>
              {st.whatIf}
            </span>
          </p>
        </div>

        {(acc.team || acc.stack) && (
          <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
            {acc.team && (
              <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-ink/5">
                <p className="flex items-center gap-2 text-sm font-bold text-ink">
                  <Users className="size-4" aria-hidden="true" />
                  The team <span className="font-semibold text-ink/50">· {acc.team.reduce((a, t) => a + t.n, 0)} people</span>
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-3">
                  {acc.team.map((t, i) => {
                    const Icon = roleIcon(t.role, t.area);
                    return (
                      <li key={i} className="flex w-[84px] flex-col items-center text-center">
                        <span className="relative">
                          <span
                            className={`grid size-12 place-items-center rounded-full ${t.me ? "bg-gold text-ink ring-4 ring-[var(--chart-1)]/40" : "bg-ink text-gold"}`}
                          >
                            <Icon className="size-5" aria-hidden="true" />
                          </span>
                          {t.n > 1 && (
                            <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-[var(--chart-1)] text-[10px] font-bold text-white">
                              ×{t.n}
                            </span>
                          )}
                        </span>
                        <span className="mt-1.5 text-[12px] leading-tight font-bold text-ink">{t.me ? "Me" : t.role}</span>
                        {t.area && <span className="text-[10.5px] leading-tight text-ink/55">{t.area}</span>}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            {acc.stack && (
              <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-ink/5">
                <p className="flex items-center gap-2 text-sm font-bold text-ink">
                  <Wrench className="size-4" aria-hidden="true" />
                  Tech stack &amp; tools
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {acc.stack.map((g) => (
                    <div key={g.group}>
                      <p className="text-[11px] font-bold tracking-[0.14em] text-ink/50 uppercase">{g.group}</p>
                      <ul className="mt-1.5 flex flex-wrap gap-1.5">
                        {g.items.map((it) => (
                          <li key={it} className="rounded-lg bg-soft px-2 py-1 text-[12px] font-semibold text-ink">
                            {it}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

      <p className="mt-6 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-ink">
        <Workflow className="size-4" aria-hidden="true" />
        How I did it
      </p>

      {open && (
        <div className="mt-3 grid items-start gap-6 border-t border-ink/10 pt-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div>
            <ol className="space-y-3">
              {st.details.map((d, i) => (
                <li key={d.step} className="flex gap-3">
                  <span className="display grid size-8 shrink-0 place-items-center rounded-full bg-gold text-sm text-ink">{i + 1}</span>
                  <p className="pt-1 text-sm leading-relaxed text-ink/75">
                    <strong className="text-ink">{d.step}: </strong>
                    {d.text}
                  </p>
                </li>
              ))}
            </ol>
            <ul className={`mt-5 flex flex-wrap gap-1.5 ${acc.stack ? "hidden" : ""}`}>
              {acc.tech.map((t) => (
                <li key={t} className="rounded-full border-2 border-ink/15 px-2.5 py-0.5 text-xs font-semibold text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <Frame title={`change-tracker · ${slug(acc.name)}`}>
            <div className="px-2 pt-2">
              <Topology acc={acc} progress={progress} />
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-ink/10 px-4 py-2.5">
              <p className="flex items-center gap-1.5 text-xs font-bold text-ink/70">
                {progress >= 1 && <CircleCheck className="size-4" aria-hidden="true" />}
                {progress >= 1 ? "Upgrade complete · Network Ready for Use passed" : "Upgrading in the maintenance window…"}
              </p>
              <RunButton onClick={() => setRun((x) => x + 1)} label="Replay" />
            </div>
          </Frame>
        </div>
      )}
      </div>
    </div>
  );
}

function CustomerModal({ acc, no, onClose }: { acc: Account; no: number; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={acc.name}
      onClick={onClose}
      className="fixed inset-0 z-[150] overflow-y-auto bg-black/70 p-3 backdrop-blur-sm sm:p-8"
    >
      <div onClick={(e) => e.stopPropagation()} className="relative mx-auto max-w-6xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="sticky top-0 z-20 float-right -mb-11 grid size-11 place-items-center rounded-full bg-white text-black shadow-lift transition-transform hover:scale-105"
        >
          <X className="size-5" />
        </button>
        {acc.story ? <StoryBlock acc={acc} no={no} /> : <ProjectBlock acc={acc} no={no} />}
      </div>
    </div>
  );
}

const plain = (t: string) => t.replace(/\*\*/g, "");

function ProjectWork() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {ACCOUNTS.map((acc, i) => (
          <button
            key={acc.name}
            type="button"
            onClick={() => setOpenIdx(i)}
            aria-label={`Open ${acc.name} project`}
            className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white text-left text-ink shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--chart-1)]/40 hover:shadow-lift"
          >
            <div className="relative grid aspect-[16/9] place-items-center bg-soft px-10">
              <img
                src={acc.logo}
                alt={`${acc.name} logo`}
                className={`w-auto max-w-[75%] object-contain transition-transform duration-300 group-hover:scale-105 ${acc.logoTall ? "h-24" : "h-14"}`}
                loading="lazy"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <span className="w-fit rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink">{acc.what}</span>
              <h5 className="sr-only">{acc.name}</h5>
              <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-ink/70">
                {acc.story ? acc.story.title : plain(acc.points[0])}
              </p>
              <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-bold text-[var(--chart-1)] group-hover:underline">
                Click to view <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
            </div>
          </button>
        ))}
      </div>
      {openIdx !== null && <CustomerModal acc={ACCOUNTS[openIdx]} no={openIdx + 1} onClose={() => setOpenIdx(null)} />}
    </>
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
        <rect key={i} x={8 + i * 3.8} y="8" width="2" height="6" rx=".5" fill={up ? "#d6b875" : "rgba(255,255,255,.2)"} style={{ transition: "fill .4s" }} />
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
              {p.what && <p className="mt-2 text-xs leading-relaxed text-white/65">{p.what}</p>}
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

type Initiative = { icon: LucideIcon; title: string; text: string; when: string; award?: string };

const LEADERSHIP: { theme: string; blurb: string; items: Initiative[] }[] = [
  {
    theme: "Talent programs",
    blurb: "Building people from day one to delivery-ready",
    items: [
      { icon: GraduationCap, title: "Apprenticeship Program Supervisor", text: "Led a 4-apprentice cohort end to end, from onboarding to business readiness.", when: "2025–26" },
      { icon: Sprout, title: "Emerging Talent Internship", text: "Ran training for 10 engineers on delivery, technology and automation to make them industry-ready.", when: "2022–24" },
      { icon: Users, title: "Cross-skill Upskill program", text: "Upskilled 23 engineers with Data Center & BCS leadership for better resource utilisation.", when: "Jun’23" },
    ],
  },
  {
    theme: "Learning pathways",
    blurb: "Turning know-how into repeatable onboarding",
    items: [
      { icon: Route, title: "Degree pathways", text: "Designed Beginner, Intermediate, Advanced and New-Employee onboarding streams.", when: "May’24" },
      { icon: BookOpen, title: "New Joinee pathway", text: "Built a SharePoint hub used across teams to get new hires ready to deliver.", when: "Oct’23" },
      { icon: Award, title: "ACI upgrade training", text: "Trained early-in-career engineers on ACI upgrades.", when: "FY23", award: "‘Great Mentor’ FY23, Data Center Leader" },
    ],
  },
  {
    theme: "Community & hiring",
    blurb: "Shaping culture and bringing in talent",
    items: [
      { icon: Mic, title: "Lead, Cisco Literati Club", text: "Hosted picture perception, open mic and book review events.", when: "Mar’22–Aug’23" },
      { icon: UserPlus, title: "Campus Ambassador, Discover Cisco", text: "Supported campus hiring to onboard top talent and guide students.", when: "Mar–Apr’22" },
    ],
  },
];

function Leadership() {
  return (
    <div className="mt-8 grid gap-5 lg:grid-cols-3">
      {LEADERSHIP.map((g, gi) => (
        <div key={g.theme} className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="display grid size-9 place-items-center rounded-lg bg-gold text-lg text-ink">{gi + 1}</span>
            <div>
              <p className="display text-xl leading-none text-ink">{g.theme}</p>
              <p className="mt-1 text-xs text-ink/55">{g.blurb}</p>
            </div>
          </div>
          <ol className="relative mt-5 space-y-4 border-l-2 border-dashed border-ink/15 pl-5">
            {g.items.map((it) => {
              const Icon = it.icon;
              return (
                <li key={it.title} className="relative">
                  <span className="absolute top-0.5 -left-[2.05rem] grid size-7 place-items-center rounded-full bg-ink text-gold ring-4 ring-white">
                    <Icon className="size-3.5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <p className="text-sm font-bold text-ink">{it.title}</p>
                    <span className="font-mono text-[11px] text-ink/50">{it.when}</span>
                  </div>
                  <p className="mt-0.5 text-[13px] leading-snug text-ink/70">{it.text}</p>
                  {it.award && (
                    <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-gold/30 px-2.5 py-1 text-[11px] font-bold text-ink">
                      <Award className="size-3.5" aria-hidden="true" />
                      {it.award}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </div>
  );
}

function Programs() {
  const ports: Port[] = PROGRAMS.map((p, i) => ({ port: `Te1/1/${i + 1}`, value: p.n, pre: "", suf: "", unit: p.label, what: "" }));
  return <PortPanel ports={ports} cmd="show team neighbors" cols="grid-cols-2 divide-x lg:grid-cols-4" />;
}

/* ------------------------------------------------------------------ */
/* Section                                                              */
/* ------------------------------------------------------------------ */

/** One role at the company: title and dates on the right, a chevron to expand or hide its work. */
const RIBBON = "polygon(14px 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 14px 100%, 0 50%)";

function SubHead({ icon: Icon, children, note }: { icon: LucideIcon; children: ReactNode; note?: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1">
      {/* Ribbon banner: gold edge, black body, white label */}
      <span className="inline-block bg-gold p-[2px]" style={{ clipPath: RIBBON }}>
        <span
          className="flex items-center gap-2.5 bg-[#171717] py-2 pr-8 pl-7 sm:py-2.5 sm:pr-10 sm:pl-9"
          style={{ clipPath: RIBBON }}
        >
          <Icon className="size-4 shrink-0 text-gold sm:size-5" aria-hidden="true" />
          <h4 className="display text-lg tracking-wide text-white uppercase sm:text-2xl">{children}</h4>
        </span>
      </span>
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
  boxed = false,
  flat = false,
  children,
}: {
  id: string;
  icon: LucideIcon;
  title: string;
  dates: string;
  type: string;
  open: boolean;
  onToggle: () => void;
  boxed?: boolean;
  /** No frame: header and content sit directly on the section background. */
  flat?: boolean;
  children: ReactNode;
}) {
  if (flat) boxed = false;
  const card = "rounded-2xl border-2 border-ink bg-white shadow-[6px_6px_0_0_var(--gold)]";
  return (
    <div
      id={id}
      className={`mt-10 scroll-mt-24 ${boxed ? `${card} overflow-hidden` : ""} ${flat ? "px-6 lg:px-10" : ""}`}
      // Flat roles line up with the full-width sections (like My Creation). Use margins, not a transform,
      // so pop-ups inside (position: fixed) still cover the whole screen.
      style={flat ? { width: "min(100vw, 1680px)", marginLeft: "calc(50% - min(50vw, 840px))" } : undefined}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={`flex w-full items-center gap-4 text-left ${flat ? "border-b-2 border-dashed border-ink/15 pb-5" : `px-4 py-4 sm:px-6 sm:py-5 ${boxed ? "" : `${card} transition hover:-translate-y-0.5`}`}`}
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gold text-ink ring-2 ring-ink sm:size-14">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-ink px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">{type}</span>
            <span className="text-sm text-ink/60">{dates}</span>
          </span>
          <span className="display mt-1 block text-3xl leading-tight text-ink sm:text-5xl">{title}</span>
        </span>
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-white">
          {open ? <Minus className="size-5" aria-hidden="true" /> : <Plus className="size-5" aria-hidden="true" />}
        </span>
      </button>
      {open &&
        (boxed ? (
          <div className="border-t-2 border-dashed border-ink/15 bg-soft/50 px-4 pt-8 pb-8 sm:px-6">{children}</div>
        ) : (
          <div className={flat ? "pt-8" : "pt-10"}>{children}</div>
        ))}
    </div>
  );
}

function CafeDetail() {
  return (
    <>
            <ToolTitle name="CAFÉ" desc="Network Automation Tool" />
            <p className="-mt-3 mb-8 max-w-3xl text-base leading-relaxed text-ink/75 sm:text-lg">
              CAFÉ turns device data collection into a one-step script: engineers get clean{" "}
              <strong className="text-ink">Excel or Notepad reports straight from the network</strong>, ready for ACI Day-2
              audits, health checks and change management.
            </p>
            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
              <CafeDemo />
              <div className="rounded-2xl border-2 border-ink bg-white p-5 shadow-[6px_6px_0_0_var(--ink)]">
                <p className="display text-2xl text-ink">How CAFÉ works</p>
                <div className="mt-3">
                  <Pipeline
                    steps={[
                      { icon: Network, label: "Network devices" },
                      { icon: Code, label: "Python script" },
                      { icon: FileSpreadsheet, label: "Excel / Notepad" },
                    ]}
                  />
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink/75">
                  <li className="flex gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-ink text-gold">
                      <Code className="size-4" aria-hidden="true" />
                    </span>
                    <span className="pt-1">
                      <span className="mr-1.5 rounded bg-gold px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ink">Built</span>
                      A <strong className="text-ink">Python script</strong> that generates data from networking devices in
                      Excel or Notepad format, with no manual collection.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-ink text-gold">
                      <FileCheck className="size-4" aria-hidden="true" />
                    </span>
                    <span className="pt-1">
                      <span className="mr-1.5 rounded bg-gold px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ink">Used for</span>
                      <span className="mt-2 flex flex-wrap gap-1.5">
                        {["ACI Day-2 audits", "Health checks", "Change management"].map((t) => (
                          <span key={t} className="rounded-full border-2 border-ink/15 px-2.5 py-0.5 text-xs font-semibold text-ink">
                            {t}
                          </span>
                        ))}
                      </span>
                    </span>
                  </li>
                </ul>
              </div>
            </div>
    </>
  );
}

function McvDetail() {
  return (
    <>
              <ToolTitle name="Migration Compliance Validation" />
              <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
                <ComplianceDemo />
                <ToolCard
                  title="How it works"
                  steps={[
                    { icon: Server, label: "Device state" },
                    { icon: Code, label: "Python checks" },
                    { icon: FileCheck, label: "Pass / fail report" },
                    { icon: Timer, label: "−56% time" },
                  ]}
                >
                  Automated pre- and post-migration checks used by <strong className="text-ink">100+ consulting engineers</strong>,
                  cutting validation time by 56%.
                </ToolCard>
              </div>
    </>
  );
}

const TOOLS: {
  name: string;
  tag: string;
  file: string;
  icon: LucideIcon;
  summary: string;
  /** Optional problem / solution shown on the card instead of the summary. */
  problem?: string;
  solution?: string;
  impact: string;
  Detail: () => JSX.Element;
}[] = [
  {
    name: "CAFÉ",
    tag: "Network Automation Tool",
    file: "cafe.py",
    icon: FileSpreadsheet,
    summary: "Turns device data collection into a one-step script: clean Excel or Notepad reports straight from the network.",
    impact: "ACI Day-2 audits · health checks",
    Detail: CafeDetail,
  },
  {
    name: "Migration Compliance Validation",
    tag: "Pre/post-migration checks",
    file: "validate.py",
    icon: FileCheck,
    summary: "Automated pre- and post-migration compliance checks used by 100+ Cisco consulting engineers.",
    impact: "−56% validation time",
    Detail: McvDetail,
  },
];

function DinoBeforeAfter() {
  const [seen, ref] = useInView<HTMLDivElement>();
  const side = (
    kind: "before" | "after",
    title: string,
    steps: string[],
    time: string,
    timePct: number,
    effortPct: number,
    effortLabel: string,
  ) => {
    const after = kind === "after";
    return (
      <div className={`rounded-2xl p-4 sm:p-5 ${after ? "bg-ink text-white" : "bg-white text-ink ring-1 ring-ink/10"}`}>
        <p className={`text-[11px] font-bold tracking-[0.18em] uppercase ${after ? "text-gold" : "text-ink/50"}`}>{after ? "After · with Dino" : "Before · by hand"}</p>
        <p className="display mt-1 text-2xl">{title}</p>
        <ol className="mt-3 space-y-1.5 text-[13.5px]">
          {steps.map((st, i) => (
            <li key={st} className="flex items-center gap-2">
              <span
                className={`grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${after ? "bg-gold text-ink" : "bg-ink/10 text-ink/60"}`}
              >
                {i + 1}
              </span>
              <span className={after ? "text-white/85" : "text-ink/75"}>{st}</span>
            </li>
          ))}
        </ol>
        <div className="mt-4 space-y-3">
          {[
            { l: "Time per rollout", v: time, pct: timePct },
            { l: "Manual effort", v: effortLabel, pct: effortPct },
          ].map((m) => (
            <div key={m.l}>
              <div className="flex items-baseline justify-between text-[12px] font-semibold">
                <span className={after ? "text-white/60" : "text-ink/55"}>{m.l}</span>
                <span className={`display text-lg ${after ? "text-gold" : "text-ink"}`}>{m.v}</span>
              </div>
              <div className={`mt-1 h-2.5 overflow-hidden rounded-full ${after ? "bg-white/10" : "bg-ink/10"}`}>
                <div
                  className={`h-full rounded-full ${after ? "bg-gold" : "bg-[#EA4335]"}`}
                  style={{ width: seen ? `${m.pct}%` : "0%", transition: "width 1.4s cubic-bezier(.22,1,.36,1) .2s" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };
  return (
    <div ref={ref} className="grid items-stretch gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
      {side(
        "before",
        "Hand-keyed, slow",
        ["Read each row of the Excel sheet", "Type every setting into ACI by hand", "Repeat for every object", "Re-check for typos"],
        "2–3 hrs",
        100,
        100,
        "100%",
      )}
      <div className="grid place-items-center">
        <span className="grid size-11 place-items-center rounded-full bg-ink text-gold shadow-lift">
          <ArrowRight className="size-5 md:rotate-0" aria-hidden="true" />
        </span>
      </div>
      {side(
        "after",
        "Upload and done",
        ["Upload the same Excel sheet", "Dino converts it to XML", "Pushed to ACI via REST API", "Done, consistent every time"],
        "< 40 min",
        25,
        20,
        "−80%",
      )}
    </div>
  );
}

/** Set these to imported video files when the problem videos are ready. */
const DINO_PROBLEM_VIDEOS: (string | undefined)[] = [undefined, undefined];

const DINO_GREEN = "linear-gradient(120deg,#0b3d2a 0%,#13603f 45%,#1f8a5b 100%)";

function DinoSectionTitle({ no, children }: { no: string; children: ReactNode }) {
  return (
    <div className="mt-8 flex items-center gap-3">
      <span className="display grid size-9 place-items-center rounded-lg bg-[#13603f] text-base text-white">{no}</span>
      <p className="display text-2xl text-ink sm:text-3xl">{children}</p>
    </div>
  );
}

/** Browser-window frame for the product snapshots. */
function DinoWindow({ path, children }: { path: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-ink/15 bg-white shadow-lift">
      <div className="flex items-center gap-2 border-b border-ink/10 bg-[#f3f4f6] px-3 py-2">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate rounded-md bg-white px-2 py-0.5 font-mono text-[10.5px] text-ink/55">{path}</span>
      </div>
      <div className="flex items-center gap-4 border-b border-ink/10 px-4 py-2.5 text-[12px]">
        <span className="display text-base tracking-wide text-[#13603f]">DINO</span>
        <span className="text-ink/60">Fabrics</span>
        <span className={path.includes("export") ? "rounded-md bg-[#e8f3ee] px-2 py-0.5 font-semibold text-[#13603f]" : "text-ink/60"}>
          Handover export
        </span>
        <span className={path.includes("push") ? "rounded-md bg-[#e8f3ee] px-2 py-0.5 font-semibold text-[#13603f]" : "text-ink/60"}>
          Config push
        </span>
        <span className="ml-auto text-ink/40">History</span>
      </div>
      {children}
    </div>
  );
}

const DINO_ROWS = [
  ["Tenant-A", "BD-App", "EPG-Web", "110"],
  ["Tenant-A", "BD-App", "EPG-API", "120"],
  ["Tenant-A", "BD-Db", "EPG-Db", "130"],
  ["Tenant-B", "BD-Ops", "EPG-Mon", "210"],
];

function DinoExportSnapshot() {
  return (
    <DinoWindow path="dino.internal/handover/export">
      <div className="grid gap-3 p-4 text-[12px] xl:grid-cols-[130px_minmax(0,1fr)]">
        <div className="space-y-2 max-xl:flex max-xl:flex-wrap max-xl:items-center max-xl:gap-x-3 max-xl:space-y-0">
          <p className="text-[10px] font-bold tracking-wider text-ink/45 uppercase">Source fabric</p>
          <div className="rounded-md border border-ink/15 px-2 py-1.5 font-mono text-[11px]">APIC · DC-Fabric-1</div>
          <p className="pt-1 text-[10px] font-bold tracking-wider text-ink/45 uppercase">Include</p>
          {["Tenants", "Bridge domains", "EPGs", "VLANs"].map((x) => (
            <p key={x} className="flex items-center gap-1.5 text-ink/75">
              <CircleCheck className="size-3.5 text-[#1f8a5b]" aria-hidden="true" />
              {x}
            </p>
          ))}
        </div>
        <div>
          <div className="flex items-center justify-between">
            <p className="font-semibold text-ink">Preview · read from device config</p>
            <span className="rounded bg-[#e8f3ee] px-1.5 py-0.5 text-[10px] font-bold text-[#13603f]">4 objects</span>
          </div>
          <table className="mt-2 w-full overflow-hidden rounded-md font-mono text-[10.5px] whitespace-nowrap">
            <thead className="bg-[#1f8a5b] text-white">
              <tr>
                {["Tenant", "BD", "EPG", "VLAN"].map((h) => (
                  <th key={h} className="px-2 py-1 text-left font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DINO_ROWS.map((r) => (
                <tr key={r.join()} className="odd:bg-[#f6faf8]">
                  {r.map((c, i) => (
                    <td key={i} className="px-2 py-1">{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-3 flex justify-end">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-[#13603f] px-3 py-1.5 text-[11px] font-bold text-white">
              <Download className="size-3.5" aria-hidden="true" /> Export handover.xlsx
            </span>
          </div>
        </div>
      </div>
    </DinoWindow>
  );
}

function DinoPushSnapshot() {
  return (
    <DinoWindow path="dino.internal/config/push">
      <div className="space-y-3 p-4 text-[12px]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-[#1f8a5b] bg-[#f6faf8] px-2.5 py-1.5 text-[11px] font-semibold text-[#13603f]">
            <Upload className="size-3.5" aria-hidden="true" /> rollout_batch_07.xlsx
          </span>
          <span className="text-ink/50">→ Target:</span>
          <span className="rounded-md border border-ink/15 px-2 py-1 font-mono text-[11px]">APIC · DC-Fabric-1</span>
        </div>
        <table className="w-full font-mono text-[10.5px]">
          <thead className="border-b border-ink/15 text-ink/55">
            <tr>
              {["Tenant", "BD", "EPG", "VLAN", "Check"].map((h) => (
                <th key={h} className="px-2 py-1 text-left font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DINO_ROWS.map((r) => (
              <tr key={r.join()} className="border-b border-ink/5">
                {r.map((c, i) => (
                  <td key={i} className="px-2 py-1">{c}</td>
                ))}
                <td className="px-2 py-1 text-[#1f8a5b]">✓ valid</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="rounded-md bg-[#0f1a14] px-3 py-2 font-mono text-[10.5px] leading-relaxed text-[#9be3bf]">
          <p>› converted 4 rows → XML</p>
          <p>› POST /api/mo/uni.xml … 200 OK</p>
          <p className="text-white">✓ 4 / 4 objects deployed</p>
        </div>
        <div className="flex justify-end">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#13603f] px-3 py-1.5 text-[11px] font-bold text-white">
            Push to fabric
          </span>
        </div>
      </div>
    </DinoWindow>
  );
}

function DinoDetail() {
  const team: { n: number; role: string; area?: string; me?: boolean; icon: LucideIcon }[] = [
    { n: 1, role: "Me", area: "Intern · built Dino", me: true, icon: User },
    { n: 4, role: "Interns", area: "Fellow interns", icon: Users },
    { n: 1, role: "Architect", area: "Mentor", icon: UserCog },
  ];
  const stack = [
    { group: "Backend", items: ["Python", "Django"] },
    { group: "Server", items: ["Linux"] },
    { group: "Data", items: ["XML → Excel (handover docs)", "Excel → XML (config push)"] },
    { group: "Integration", items: ["Cisco ACI REST API"] },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border-2 border-ink bg-soft shadow-[6px_6px_0_0_var(--gold)]">
      {/* 1 · Heading */}
      <div className="relative overflow-hidden px-5 py-7 text-white sm:px-8" style={{ background: DINO_GREEN }}>
        <div aria-hidden="true" className="absolute -top-20 -right-10 size-64 rounded-full bg-white/10 blur-3xl" />
        <p className="relative text-[11px] font-bold tracking-[0.2em] text-white/70 uppercase">Cisco · Internship 2020</p>
        <p className="display relative mt-2 text-4xl leading-[1.05] sm:text-5xl" style={{ textTransform: "none" }}>
          DINO: <span className="text-[#c9f2dc]">Configuration Compliance and Performance Tool</span>
        </p>
      </div>

      <div className="p-5 sm:p-8">
        {/* 2 · Problem */}
        <DinoSectionTitle no="01">The problem</DinoSectionTitle>
        <div className="mt-3 grid gap-5 md:grid-cols-2">
          {[
            "Every rollout meant typing large sets of configuration into Cisco ACI by hand: 2–3 hours each, with room for mistakes.",
            "Device configuration only existed as raw XML, so handing a network over to another team was slow and hard to read.",
          ].map((text, i) => {
            const src = DINO_PROBLEM_VIDEOS[i];
            return (
              <div key={i}>
                {src ? (
                  <video src={src} autoPlay muted loop playsInline controls className="aspect-video w-full rounded-xl bg-black" />
                ) : (
                  <div className="grid aspect-video w-full place-items-center rounded-xl border-2 border-dashed border-ink/20 bg-white text-center">
                    <div>
                      <Video className="mx-auto size-8 text-ink/35" aria-hidden="true" />
                      <p className="mt-2 text-sm font-semibold text-ink/50">Video {i + 1} coming soon</p>
                    </div>
                  </div>
                )}
                <p className="mt-3 flex gap-3 text-[15px] leading-snug text-ink">
                  <TriangleAlert className="mt-0.5 size-5 shrink-0 text-[#D93025]" aria-hidden="true" />
                  {text}
                </p>
              </div>
            );
          })}
        </div>

        {/* 3 · Solution: two parts */}
        <DinoSectionTitle no="02">The solution: two parts of Dino</DinoSectionTitle>
        <div className="mt-3 grid gap-5 lg:grid-cols-2">
          {[
            {
              no: "Part 1",
              title: "Documentation for handover",
              text: "Reads the device configuration and turns it into an Excel file that’s ready to view and hand over.",
              shot: { src: dinoExportShot, alt: "Dino handover export screen: device configuration previewed and exported as an Excel handover pack" },
            },
            {
              no: "Part 2",
              title: "Automated configuration push",
              text: "Takes the team’s Excel sheet and pushes the configuration to the device automatically.",
              shot: { src: dinoPushShot, alt: "Dino config push dashboard: 48 of 48 objects deployed with zero errors in 36 minutes" },
            },
          ].map((pt) => (
            <div key={pt.no}>
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-[#13603f] px-2 py-0.5 text-[11px] font-bold tracking-wider text-white uppercase">{pt.no}</span>
                <p className="display text-xl text-ink">{pt.title}</p>
              </div>
              <p className="mt-1.5 mb-3 text-[14px] leading-snug text-ink/75">{pt.text}</p>
              <a href={pt.shot.src} target="_blank" rel="noreferrer" className="group/shot block overflow-hidden rounded-xl shadow-lift ring-1 ring-ink/10">
                <img
                  src={pt.shot.src}
                  alt={pt.shot.alt}
                  loading="lazy"
                  className="w-full transition-transform duration-500 group-hover/shot:scale-[1.02]"
                />
              </a>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-ink/45">Product snapshots are illustrative recreations with sample data; the original 2020 app ran on Cisco’s internal network. Click to enlarge.</p>

        {/* 4 · How I did it */}
        <DinoSectionTitle no="03">How I did it</DinoSectionTitle>
        <div className="mt-3 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <ol className="space-y-3">
            {[
              { step: "Build", text: "Built a Django web app on a Linux server with two parts: handover documentation and configuration push." },
              { step: "Document", text: "Part 1: reads the device configuration (XML) and converts it into an Excel file that’s ready to hand over." },
              { step: "Convert", text: "Part 2: turns the team’s Excel configuration sheet into the XML that Cisco ACI understands." },
              { step: "Push", text: "Sends the XML to the device through the REST API, with no hand-keying." },
              { step: "Pitch", text: "Presented the business case to leadership: use cases, benefits, where it applies and the roadmap." },
              { step: "Adopted", text: "The team started using Dino for their rollouts." },
            ].map((d, i) => (
              <li key={d.step} className="flex gap-3">
                <span className="display grid size-8 shrink-0 place-items-center rounded-full bg-[#13603f] text-sm text-white">{i + 1}</span>
                <p className="pt-1 text-sm leading-relaxed text-ink/75">
                  <strong className="text-ink">{d.step}:</strong> {d.text}
                </p>
              </li>
            ))}
          </ol>
          <a href={dinoDeployShot} target="_blank" rel="noreferrer" className="group/shot block overflow-hidden rounded-xl shadow-lift ring-1 ring-ink/10">
            <img
              src={dinoDeployShot}
              alt="Dino deploy run: Excel dataset validated, converted to XML and pushed to APIC; 4 EPGs configured in 38 minutes"
              loading="lazy"
              className="w-full transition-transform duration-500 group-hover/shot:scale-[1.02]"
            />
          </a>
        </div>

        {/* 5 · Results */}
        <DinoSectionTitle no="04">Results</DinoSectionTitle>
        <ul className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            { v: "−80%", l: "manual deployment effort" },
            { v: "< 40 min", l: "per rollout (was 2–3 hrs)" },
            { v: "2 in 1", l: "handover docs + config push" },
            { v: "Adopted", l: "used by the team after the pitch" },
          ].map((f) => (
            <li key={f.l} className="rounded-2xl bg-white px-4 py-4 shadow-sm ring-1 ring-ink/5">
              <p className="display text-4xl leading-none text-[#13603f] sm:text-5xl">{f.v}</p>
              <p className="mt-2 text-xs font-bold tracking-wide text-ink/60 uppercase">{f.l}</p>
            </li>
          ))}
        </ul>
        <div className="mt-3">
          <DinoBeforeAfter />
        </div>

        {/* 6 · Tech stack (and team) */}
        <DinoSectionTitle no="05">Tech stack &amp; team</DinoSectionTitle>
        <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-ink/5">
            <p className="flex items-center gap-2 text-sm font-bold text-ink">
              <Wrench className="size-4" aria-hidden="true" />
              Tech stack &amp; tools
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {stack.map((g) => (
                <div key={g.group}>
                  <p className="text-[11px] font-bold tracking-[0.14em] text-ink/50 uppercase">{g.group}</p>
                  <ul className="mt-1.5 flex flex-wrap gap-1.5">
                    {g.items.map((it) => (
                      <li key={it} className="rounded-lg bg-[#e8f3ee] px-2 py-1 text-[12px] font-semibold text-[#0b3d2a]">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-ink/5">
            <p className="flex items-center gap-2 text-sm font-bold text-ink">
              <Users className="size-4" aria-hidden="true" />
              The team <span className="font-semibold text-ink/50">· {team.reduce((a, t) => a + t.n, 0)} people</span>
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
              {team.map((t) => (
                <li key={t.role} className="flex w-[92px] flex-col items-center text-center">
                  <span className="relative">
                    <span className={`grid size-12 place-items-center rounded-full ${t.me ? "bg-[#13603f] text-white" : "bg-ink text-gold"}`}>
                      <t.icon className="size-5" aria-hidden="true" />
                    </span>
                    {t.n > 1 && (
                      <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-gold text-[10px] font-bold text-ink">
                        ×{t.n}
                      </span>
                    )}
                  </span>
                  <span className="mt-1.5 text-[12px] leading-tight font-bold text-ink">{t.role}</span>
                  {t.area && <span className="text-[10.5px] leading-tight text-ink/55">{t.area}</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

const INTERN_TOOLS: typeof TOOLS = [
  {
    name: "Dino",
    tag: "Config Compliance Performance Tool",
    file: "dino.internal",
    icon: Workflow,
    summary: "Two-way Cisco ACI automation: turns device configuration into a ready-to-hand-over Excel file, and pushes Excel configs to devices via REST API.",
    problem: "Manual configuration and hard-to-read documentation made rollouts slow and handovers difficult.",
    solution:
      "An automation tool that deploys network configurations and generates handover-ready documentation, reducing manual effort by 80%.",
    impact: "−80% manual deployment effort",
    Detail: DinoDetail,
  },
];

function ToolGallery({ tools = TOOLS }: { tools?: typeof TOOLS }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const tool = openIdx === null ? null : tools[openIdx];
  useEffect(() => {
    if (!tool) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenIdx(null);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [tool]);
  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tools.map((t, i) => {
          const Icon = t.icon;
          return (
            <button
              key={t.name}
              type="button"
              onClick={() => setOpenIdx(i)}
              aria-label={`Open ${t.name}`}
              className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white text-left text-ink shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--chart-1)]/40 hover:shadow-lift"
            >
              <div className="relative flex aspect-[16/9] flex-col justify-between bg-ink p-5">
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-gold" />
                  <span className="size-2.5 rounded-full bg-white/25" />
                  <span className="size-2.5 rounded-full bg-white/25" />
                  <span className="ml-2 font-mono text-[11px] text-white/50">{t.file}</span>
                </div>
                <span className="grid size-16 place-items-center self-center rounded-2xl bg-gold text-ink transition-transform duration-300 group-hover:scale-110">
                  <Icon className="size-8" aria-hidden="true" />
                </span>
                <span className="self-start rounded-full border border-gold/50 px-2.5 py-0.5 font-mono text-[11px] text-gold">{t.impact}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="w-fit rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink">{t.tag}</span>
                <h5 className="display mt-4 text-3xl leading-none">{t.name}</h5>
                {t.problem && t.solution ? (
                  <dl className="mt-3 space-y-1.5 text-sm leading-snug">
                    <div className="flex gap-2">
                      <dt className="w-[64px] shrink-0 font-bold text-[#D93025]">Problem</dt>
                      <dd className="text-ink">{t.problem}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-[64px] shrink-0 font-bold text-[#188038]">Solution</dt>
                      <dd className="text-ink">{t.solution}</dd>
                    </div>
                  </dl>
                ) : (
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink/70">{t.summary}</p>
                )}
                <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-bold text-[var(--chart-1)] group-hover:underline">
                  Click to view <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
      {tool && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={tool.name}
          onClick={() => setOpenIdx(null)}
          className="fixed inset-0 z-[150] overflow-y-auto bg-black/70 p-3 backdrop-blur-sm sm:p-8"
        >
          <div onClick={(e) => e.stopPropagation()} className="relative mx-auto max-w-6xl">
            <button
              type="button"
              onClick={() => setOpenIdx(null)}
              aria-label="Close"
              className="sticky top-0 z-20 float-right -mb-11 grid size-11 place-items-center rounded-full bg-white text-black shadow-lift transition-transform hover:scale-105"
            >
              <X className="size-5" />
            </button>
            <div className="rounded-2xl border-2 border-ink bg-soft p-5 pt-8 shadow-[6px_6px_0_0_var(--gold)] sm:p-8">
              <tool.Detail />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function CiscoWork() {
  const [open, setOpen] = useState<{ ce: boolean; intern: boolean }>({ ce: true, intern: true });
  const pick = (role: "ce" | "intern", target?: string) => {
    setOpen((o) => ({ ...o, [role]: true }));
    window.setTimeout(() => document.getElementById(target ?? `role-${role}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };
  return (
    <section
      id="work"
      className="scroll-mt-20 overflow-x-clip bg-soft py-20 text-ink"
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
          </div>
          <CareerTimeline onPick={pick} />
        </div>

        <Role
          id="role-ce"
          icon={Briefcase}
          title="Consulting Engineer"
          dates="Aug 2020 – Jun 2026"
          type="Full time"
          boxed
          open={open.ce}
          onToggle={() => setOpen((o) => ({ ...o, ce: !o.ce }))}
        >
          <SubHead icon={Network}>
            Customers I worked for
          </SubHead>
          <ProjectWork />

          <div className="mt-16">
            <SubHead icon={Code}>
              Automation tools I built
            </SubHead>
            <ToolGallery />
          </div>

          <div className="mt-16">
            <SubHead icon={Timer}>Impact in numbers</SubHead>
            <ImpactCards />
          </div>

          <div className="mt-16">
            <SubHead icon={Users}>Program &amp; leadership</SubHead>
            <p className="-mt-2 mb-6 max-w-3xl text-base leading-relaxed text-ink/75">
              Beyond customer delivery, I built Cisco’s early-talent engine: running programs, writing learning pathways and
              leading community initiatives.
            </p>
            <Programs />
            <Leadership />
          </div>
        </Role>

        <Role
          id="role-intern"
          icon={GraduationCap}
          title="CX Consulting Engineer Intern"
          dates="Jan 2020 – Jun 2020"
          type="Internship"
          flat
          open={open.intern}
          onToggle={() => setOpen((o) => ({ ...o, intern: !o.intern }))}
        >
          <SubHead icon={Code}>Automation I built</SubHead>
          <ToolGallery tools={INTERN_TOOLS} />
        </Role>
      </div>
    </section>
  );
}
