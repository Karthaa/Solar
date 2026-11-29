import type { DiagramKey } from "@/content/technologies";
import type { ReactNode } from "react";

/**
 * Illustrative technical diagrams. These are explanatory drawings, not photographs of Greenline work.
 * Energy-flow lines animate gently and stop for users who prefer reduced motion.
 */

const C = {
  forest: "#0f3d2e",
  leaf: "#3e8e5a",
  sprout: "#cfe3c8",
  paper: "#faf8f3",
  stone: "#ece8de",
  line: "#c9c2b1",
  charcoal: "#1e2321",
  slate: "#59615d",
  sun: "#e3a72f",
};

type Glyph = "sun" | "panel" | "inverter" | "home" | "grid" | "battery" | "meter" | "controller" | "box" | "loads";

function glyph(kind: Glyph, x: number, y: number) {
  // Draws a 28x28 glyph with top-left at x,y
  const s = { fill: "none", stroke: C.forest, strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (kind) {
    case "panel":
      return (
        <g transform={`translate(${x} ${y})`}>
          <path d="M3 20 8 6h17l-5 14z" {...s} />
          <path d="M5.5 13h17M12 6l-3 14M18.5 6l-3 14" {...s} strokeWidth={1.1} />
          <path d="M13 20v5M9 25h8" {...s} />
        </g>
      );
    case "inverter":
      return (
        <g transform={`translate(${x} ${y})`}>
          <rect x="4" y="3" width="20" height="22" rx="3" {...s} />
          <path d="M8 11h5M8 17c1.5-2 3-2 4.5 0s3 2 4.5 0" {...s} />
          <circle cx="19" cy="9" r="1.6" fill={C.leaf} />
        </g>
      );
    case "controller":
      return (
        <g transform={`translate(${x} ${y})`}>
          <rect x="4" y="5" width="20" height="18" rx="3" {...s} />
          <path d="m15 8-4 6h5l-4 6" {...s} stroke={C.sun} />
        </g>
      );
    case "home":
      return (
        <g transform={`translate(${x} ${y})`}>
          <path d="M4 13 14 4l10 9M7 11v13h14V11" {...s} />
          <path d="M12 24v-6h4v6" {...s} />
        </g>
      );
    case "loads":
      return (
        <g transform={`translate(${x} ${y})`}>
          <path d="M10 20h8M11 23h6M14 4a6 6 0 0 0-4 10.5c.8.8 1 1.6 1 2.5h6c0-.9.2-1.7 1-2.5A6 6 0 0 0 14 4Z" {...s} />
        </g>
      );
    case "grid":
      return (
        <g transform={`translate(${x} ${y})`}>
          <path d="M14 3 8 25M14 3l6 22M9.5 19h9M11 13h6M5 8h18M10.5 8 14 3l3.5 5" {...s} />
        </g>
      );
    case "battery":
      return (
        <g transform={`translate(${x} ${y})`}>
          <rect x="4" y="8" width="20" height="15" rx="2.5" {...s} />
          <path d="M9 8V5.5M19 8V5.5M8 15.5h4M10 13.5v4M16 15.5h4" {...s} />
        </g>
      );
    case "meter":
      return (
        <g transform={`translate(${x} ${y})`}>
          <rect x="5" y="3" width="18" height="22" rx="3" {...s} />
          <rect x="8.5" y="7" width="11" height="6" rx="1" {...s} />
          <path d="M9 19h4M15 19h4" {...s} />
          <path d="m11 17-2 2 2 2M17 17l2 2-2 2" {...s} strokeWidth={1.2} />
        </g>
      );
    case "box":
      return (
        <g transform={`translate(${x} ${y})`}>
          <rect x="4" y="4" width="20" height="20" rx="2" {...s} />
          <path d="M9 10v8M14 10v8M19 10v8" {...s} />
        </g>
      );
    case "sun":
    default:
      return (
        <g transform={`translate(${x} ${y})`}>
          <circle cx="14" cy="14" r="5.5" fill={C.sun} />
          <path d="M14 2v4M14 22v4M2 14h4M22 14h4M5.5 5.5l2.8 2.8M19.7 19.7l2.8 2.8M5.5 22.5l2.8-2.8M19.7 8.3l2.8-2.8" stroke={C.sun} strokeWidth={1.6} strokeLinecap="round" />
        </g>
      );
  }
}

type Node = { id: string; x: number; y: number; w?: number; label: string; sub?: string; glyph: Glyph; accent?: boolean };
type Edge = { d: string; label?: string; lx?: number; ly?: number; kind?: "dc" | "ac" | "grid"; both?: boolean };

function Schematic({ title, nodes, edges, note }: { title: string; nodes: Node[]; edges: Edge[]; note?: string }) {
  const id = title.replace(/[^a-z]/gi, "").toLowerCase();
  return (
    <svg viewBox="0 0 560 320" role="img" aria-label={title} className="h-auto w-full">
      <defs>
        <marker id={`${id}-a`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 1 9 5 0 9z" fill={C.leaf} />
        </marker>
        <marker id={`${id}-g`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 1 9 5 0 9z" fill={C.slate} />
        </marker>
      </defs>
      {edges.map((e, i) => {
        const color = e.kind === "grid" ? C.slate : e.kind === "dc" ? C.sun : C.leaf;
        const m = e.kind === "grid" ? `url(#${id}-g)` : `url(#${id}-a)`;
        return (
          <g key={i}>
            <path d={e.d} fill="none" stroke={C.line} strokeWidth={6} strokeLinecap="round" />
            <path
              d={e.d}
              fill="none"
              stroke={color}
              strokeWidth={2.2}
              strokeDasharray="6 6"
              strokeLinecap="round"
              className="animate-flow"
              markerEnd={m}
              markerStart={e.both ? m : undefined}
            />
            {e.label && (
              <text x={e.lx} y={e.ly} fontSize={11} fontWeight={600} fill={C.slate} textAnchor="middle" letterSpacing="0.08em">
                {e.label}
              </text>
            )}
          </g>
        );
      })}
      {nodes.map((n) => {
        const w = n.w ?? 118;
        const h = 64;
        return (
          <g key={n.id}>
            <rect
              x={n.x - w / 2}
              y={n.y - h / 2}
              width={w}
              height={h}
              rx={12}
              fill={n.accent ? C.sprout : C.paper}
              stroke={n.accent ? C.leaf : C.line}
              strokeWidth={n.accent ? 1.8 : 1.2}
            />
            {glyph(n.glyph, n.x - w / 2 + 8, n.y - 14)}
            <text x={n.x - w / 2 + 42} y={n.y - (n.sub ? 2 : -4)} fontSize={12.5} fontWeight={650} fill={C.charcoal}>
              {n.label}
            </text>
            {n.sub && (
              <text x={n.x - w / 2 + 42} y={n.y + 14} fontSize={10.5} fill={C.slate}>
                {n.sub}
              </text>
            )}
          </g>
        );
      })}
      {note && (
        <text x={280} y={306} fontSize={11} fill={C.slate} textAnchor="middle">
          {note}
        </text>
      )}
    </svg>
  );
}

function Legend() {
  return (
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.75rem] text-slate">
      <span className="inline-flex items-center gap-2"><i className="inline-block h-0.5 w-5 bg-sun" /> DC power</span>
      <span className="inline-flex items-center gap-2"><i className="inline-block h-0.5 w-5 bg-leaf" /> AC power</span>
      <span className="inline-flex items-center gap-2"><i className="inline-block h-0.5 w-5 bg-slate" /> KSEB grid</span>
    </div>
  );
}

const diagrams: Record<DiagramKey, () => ReactNode> = {
  "on-grid": () => (
    <Schematic
      title="On-grid solar system: panels feed a grid-tie inverter that supplies the home first and exports surplus through a net meter"
      nodes={[
        { id: "p", x: 90, y: 90, label: "Solar panels", sub: "DC output", glyph: "panel" },
        { id: "i", x: 280, y: 90, label: "Grid-tie", sub: "inverter", glyph: "inverter", accent: true },
        { id: "h", x: 470, y: 90, label: "Your loads", sub: "used first", glyph: "home" },
        { id: "m", x: 280, y: 230, label: "Net meter", sub: "import / export", glyph: "meter" },
        { id: "g", x: 470, y: 230, label: "KSEB grid", sub: "no backup", glyph: "grid" },
      ]}
      edges={[
        { d: "M150 90H218", kind: "dc", label: "DC", lx: 184, ly: 80 },
        { d: "M340 90H408", kind: "ac", label: "AC", lx: 374, ly: 80 },
        { d: "M280 123V195", kind: "ac", both: true, label: "SURPLUS", lx: 318, ly: 163 },
        { d: "M340 230H408", kind: "grid", both: true },
      ]}
    />
  ),
  "off-grid": () => (
    <Schematic
      title="Off-grid solar system: panels charge batteries through the solar inverter, which powers loads independently of the grid"
      nodes={[
        { id: "p", x: 90, y: 90, label: "Solar panels", sub: "DC output", glyph: "panel" },
        { id: "i", x: 280, y: 90, w: 132, label: "Solar inverter", sub: "+ charge control", glyph: "inverter", accent: true },
        { id: "h", x: 470, y: 90, label: "Your loads", sub: "day and night", glyph: "home" },
        { id: "b", x: 280, y: 230, w: 132, label: "Battery bank", sub: "stores energy", glyph: "battery" },
      ]}
      edges={[
        { d: "M150 90H212", kind: "dc", label: "DC", lx: 182, ly: 80 },
        { d: "M347 90H408", kind: "ac", label: "AC", lx: 378, ly: 80 },
        { d: "M280 123V195", kind: "dc", both: true, label: "CHARGE / DISCHARGE", lx: 360, ly: 163 },
      ]}
      note="No connection to the grid is needed"
    />
  ),
  hybrid: () => (
    <Schematic
      title="Hybrid solar system: a hybrid inverter manages panels, battery and grid"
      nodes={[
        { id: "p", x: 90, y: 90, label: "Solar panels", sub: "DC output", glyph: "panel" },
        { id: "i", x: 280, y: 90, w: 150, label: "Hybrid inverter", sub: "manages flows", glyph: "inverter", accent: true },
        { id: "h", x: 470, y: 90, label: "Your loads", glyph: "home" },
        { id: "b", x: 140, y: 230, label: "Battery", sub: "backup", glyph: "battery" },
        { id: "g", x: 420, y: 230, label: "KSEB grid", sub: "net meter", glyph: "grid" },
      ]}
      edges={[
        { d: "M150 90H203", kind: "dc" },
        { d: "M356 90H408", kind: "ac" },
        { d: "M250 123V230H200", kind: "dc", both: true },
        { d: "M310 123V230H360", kind: "grid", both: true },
      ]}
    />
  ),
  battery: () => (
    <Schematic
      title="Battery storage: panels charge the battery through a charge controller, and the inverter draws from it when needed"
      nodes={[
        { id: "p", x: 90, y: 90, label: "Solar panels", glyph: "panel" },
        { id: "c", x: 280, y: 90, w: 132, label: "Charge control", sub: "MPPT / PWM", glyph: "controller" },
        { id: "b", x: 280, y: 230, w: 132, label: "Battery bank", sub: "Ah at system V", glyph: "battery", accent: true },
        { id: "i", x: 470, y: 230, label: "Inverter", sub: "DC to AC", glyph: "inverter" },
        { id: "h", x: 470, y: 90, label: "Your loads", sub: "after sunset", glyph: "home" },
      ]}
      edges={[
        { d: "M150 90H212", kind: "dc" },
        { d: "M280 123V195", kind: "dc", label: "CHARGE", lx: 312, ly: 163 },
        { d: "M347 230H408", kind: "dc", label: "DISCHARGE", lx: 378, ly: 220 },
        { d: "M470 197V125", kind: "ac", label: "AC", lx: 488, ly: 165 },
      ]}
    />
  ),
  inverter: () => (
    <Schematic
      title="Inverter installation: panels connect through a DC distribution box to the inverter, then through an AC distribution box to the building"
      nodes={[
        { id: "p", x: 90, y: 90, label: "Solar panels", glyph: "panel" },
        { id: "d", x: 90, y: 230, label: "DC dist. box", sub: "isolate, protect", glyph: "box" },
        { id: "i", x: 280, y: 230, w: 132, label: "Solar inverter", sub: "MPPT + DC to AC", glyph: "inverter", accent: true },
        { id: "a", x: 470, y: 230, label: "AC dist. box", sub: "breakers, SPD", glyph: "box" },
        { id: "h", x: 470, y: 90, label: "Building", sub: "230 V AC", glyph: "home" },
      ]}
      edges={[
        { d: "M90 123V195", kind: "dc", label: "DC", lx: 108, ly: 163 },
        { d: "M150 230H212", kind: "dc" },
        { d: "M347 230H408", kind: "ac" },
        { d: "M470 197V125", kind: "ac", label: "AC", lx: 488, ly: 165 },
      ]}
    />
  ),
  panels: () => (
    <svg viewBox="0 0 560 320" role="img" aria-label="Elevated mounting structure: panels raised above a terrace on steel columns, tilted toward the sun, leaving the terrace usable" className="h-auto w-full">
      <circle cx="470" cy="58" r="22" fill={C.sun} />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${440 - i * 22} ${80 + i * 10}L${360 - i * 30} ${120 + i * 6}`} stroke={C.sun} strokeWidth={1.6} strokeDasharray="5 6" className="animate-flow" />
      ))}
      <path d="M40 262H520" stroke={C.charcoal} strokeWidth={2} />
      <path d="M40 262v-34h24v34M496 262v-34h24v34" fill="none" stroke={C.line} strokeWidth={2} />
      <rect x="40" y="262" width="480" height="18" fill={C.stone} />
      <path d="M110 262V150M250 262V132M390 262V114" stroke={C.forest} strokeWidth={5} strokeLinecap="round" />
      <path d="M90 156 410 106" stroke={C.forest} strokeWidth={4} strokeLinecap="round" />
      <path d="M92 150 412 100l4 14L96 164z" fill={C.forest} opacity={0.9} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <path key={i} d={`M${132 + i * 40} ${144 - i * 6.25}l3 13`} stroke={C.sprout} strokeWidth={1.2} />
      ))}
      <path d="M150 230c18-6 30-6 44 0M300 236c18-6 30-6 44 0" stroke={C.leaf} strokeWidth={1.8} fill="none" />
      <text x="250" y="304" textAnchor="middle" fontSize={12} fill={C.slate}>Terrace stays usable and shaded below the array</text>
      <text x="420" y="160" fontSize={12} fill={C.charcoal} fontWeight={600}>Tilted to the sun</text>
      <text x="420" y="176" fontSize={11} fill={C.slate}>air flows behind panels</text>
    </svg>
  ),
  "water-heater": () => (
    <svg viewBox="0 0 560 320" role="img" aria-label="Solar water heater: collectors heat water, which rises by natural circulation into an insulated storage tank" className="h-auto w-full">
      <circle cx="80" cy="60" r="22" fill={C.sun} />
      <path d="M40 270H520" stroke={C.charcoal} strokeWidth={2} />
      <path d="M150 262 360 160" stroke={C.forest} strokeWidth={4} strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${160 + i * 32} ${262 - i * 15.5}l-22 -30`} stroke={C.forest} strokeWidth={7} strokeLinecap="round" opacity={0.85} />
      ))}
      <rect x="330" y="96" width="170" height="64" rx="32" fill={C.paper} stroke={C.forest} strokeWidth={2} />
      <rect x="340" y="106" width="150" height="44" rx="22" fill={C.sprout} />
      <path d="M360 160v110M470 160v110" stroke={C.forest} strokeWidth={4} />
      <path d="M150 230 C150 200 300 140 330 130" fill="none" stroke="#c8553d" strokeWidth={2.2} strokeDasharray="6 6" className="animate-flow" />
      <path d="M500 140 C 520 160 430 240 190 262" fill="none" stroke="#3b7dbf" strokeWidth={2.2} strokeDasharray="6 6" className="animate-flow" />
      <text x="415" y="134" textAnchor="middle" fontSize={12} fontWeight={600} fill={C.forest}>Insulated tank</text>
      <text x="215" y="160" fontSize={11} fill="#c8553d" fontWeight={600}>Hot water rises</text>
      <text x="320" y="230" fontSize={11} fill="#3b7dbf" fontWeight={600}>Cold water returns</text>
      <text x="170" y="296" fontSize={12} fill={C.slate}>Evacuated tube or flat plate collector</text>
    </svg>
  ),
  lightning: () => (
    <svg viewBox="0 0 560 320" role="img" aria-label="Lightning protection: an air terminal above the building carries a strike down a dedicated conductor to an earth pit" className="h-auto w-full">
      <path d="M130 30 108 74h16l-14 40" fill="none" stroke={C.sun} strokeWidth={3} strokeLinejoin="round" />
      <rect x="170" y="150" width="240" height="110" fill={C.paper} stroke={C.forest} strokeWidth={2} />
      <path d="M200 140 380 118l2 12-180 22z" fill={C.forest} />
      <path d="M230 150v-20M350 150v-28" stroke={C.forest} strokeWidth={3} />
      <path d="M150 260V64" stroke={C.charcoal} strokeWidth={3} />
      <path d="M150 64l-6 -18h12z" fill={C.charcoal} />
      <path d="M150 70V290" stroke={C.sun} strokeWidth={2.2} strokeDasharray="6 6" className="animate-flow" />
      <path d="M40 270H520" stroke={C.charcoal} strokeWidth={2} />
      <rect x="130" y="276" width="40" height="30" rx="4" fill={C.stone} stroke={C.line} />
      <rect x="380" y="200" width="36" height="44" rx="4" fill={C.sprout} stroke={C.leaf} />
      <text x="186" y="66" fontSize={12} fontWeight={600} fill={C.charcoal}>Air terminal on mast</text>
      <text x="186" y="82" fontSize={11} fill={C.slate}>above the highest point</text>
      <text x="182" y="296" fontSize={12} fontWeight={600} fill={C.charcoal}>Earth pit</text>
      <text x="430" y="218" fontSize={12} fontWeight={600} fill={C.charcoal}>Surge protection</text>
      <text x="430" y="234" fontSize={11} fill={C.slate}>in AC and DC boxes</text>
      <text x="186" y="208" fontSize={11} fill={C.slate}>Dedicated down conductor</text>
    </svg>
  ),
  "garden-lamp": () => (
    <svg viewBox="0 0 560 320" role="img" aria-label="Solar garden lamp: a built-in panel charges the battery by day and the LED switches on automatically at dusk" className="h-auto w-full">
      <circle cx="110" cy="70" r="22" fill={C.sun} />
      <path d="M440 50a24 24 0 1 0 22 34 20 20 0 0 1-22-34z" fill={C.forest} />
      <path d="M40 272H520" stroke={C.charcoal} strokeWidth={2} />
      <path d="M280 272V140" stroke={C.forest} strokeWidth={6} strokeLinecap="round" />
      <path d="M244 116h72l-10 20h-52z" fill={C.forest} />
      <path d="M240 100l80 -6v10l-80 6z" fill={C.forest} opacity={0.8} />
      <path d="M262 140h36l-6 22h-24z" fill={C.sprout} stroke={C.leaf} />
      <path d="M250 170l-40 90M310 170l40 90" stroke={C.sun} strokeWidth={1.4} strokeDasharray="4 6" className="animate-flow" opacity={0.8} />
      <text x="340" y="104" fontSize={12} fontWeight={600} fill={C.charcoal}>Built-in solar panel</text>
      <text x="340" y="150" fontSize={12} fontWeight={600} fill={C.charcoal}>Battery and LED</text>
      <text x="340" y="166" fontSize={11} fill={C.slate}>on at dusk, off at dawn</text>
      <text x="70" y="110" fontSize={11} fill={C.slate}>Charges by day</text>
    </svg>
  ),
};

export function Diagram({ k, legend = true, label = true }: { k: DiagramKey; legend?: boolean; label?: boolean }) {
  const schematic = ["on-grid", "off-grid", "hybrid", "battery", "inverter"].includes(k);
  return (
    <figure className="relative">
      {label && <span className="tag-illustrative absolute right-0 top-0">Illustrative diagram</span>}
      <div className="pt-8">{diagrams[k]()}</div>
      {legend && schematic && <Legend />}
    </figure>
  );
}
