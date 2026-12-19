import type { Dict } from "@/i18n/en";

// How AgriConnect connects the parties. Colors use theme tokens so it works in light and dark.
export function HowDiagram({ t }: { t: Dict["how"] }) {
  const n = [[90, 70, t.diagram.farmers], [90, 290, t.diagram.coops], [510, 70, t.diagram.buyers], [510, 290, t.diagram.transporters]] as const;
  return (
    <svg viewBox="0 0 600 360" role="img" aria-label={t.diagramAlt} className="mx-auto w-full max-w-2xl">
      {n.map(([x, y]) => <line key={`${x}${y}`} x1={x} y1={y} x2={300} y2={180} className="stroke-leaf" strokeWidth={3} strokeDasharray="2 8" strokeLinecap="round" />)}
      {n.map(([x, y, l]) => (
        <g key={l}><rect x={x - 80} y={y - 28} width={160} height={56} rx={28} className="fill-surface stroke-brand" strokeWidth={2.5} />
          <text x={x} y={y + 6} textAnchor="middle" className="fill-fg font-display" fontSize={19} fontWeight={600}>{l}</text></g>
      ))}
      <circle cx={300} cy={180} r={70} className="fill-brand" />
      <text x={300} y={186} textAnchor="middle" className="fill-onbrand font-display" fontSize={20} fontWeight={700}>{t.diagram.center}</text>
    </svg>
  );
}

// Schematic network (not a geographic map): five countries as nodes, echoing the logo's connected dots.
export function RegionNetwork({ t }: { t: Dict["region"] }) {
  const p = { cd: [90, 170], rw: [250, 190], ug: [320, 80], ke: [500, 90], tz: [420, 260] } as const;
  const edges = [["cd", "rw"], ["rw", "ug"], ["ug", "ke"], ["rw", "tz"], ["ke", "tz"], ["ug", "tz"]] as const;
  return (
    <svg viewBox="0 0 600 330" role="img" aria-label={t.alt} className="mx-auto w-full max-w-xl">
      {edges.map(([a, b], index) => <line key={a + b} x1={p[a][0]} y1={p[a][1]} x2={p[b][0]} y2={p[b][1]} className="region-edge stroke-brand" strokeWidth={2.5} style={{ animationDelay: `${0.15 + index * 0.12}s` }} />)}
      {(Object.keys(p) as (keyof typeof p)[]).map((k, index) => (
        <g key={k} className="region-node" style={{ animationDelay: `${0.25 + index * 0.12}s` }}><circle cx={p[k][0]} cy={p[k][1]} r={13} className="fill-gold stroke-brand" strokeWidth={3} />
          <text x={p[k][0]} y={p[k][1] + 38} textAnchor="middle" className="fill-fg font-display" fontSize={19} fontWeight={600}>{t.countries[k]}</text></g>
      ))}
    </svg>
  );
}
