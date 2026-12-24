import type { VehicleKind } from "./demo/state";

const wheel = (cx: number, cy: number, r: number) => (
  <g key={cx} data-wheel>
    <circle cx={cx} cy={cy} r={r} className="va-tyre" />
    <circle cx={cx} cy={cy} r={r * 0.56} className="va-rim" />
    <path d={`M${cx - r * 0.56} ${cy}H${cx + r * 0.56}M${cx} ${cy - r * 0.56}V${cy + r * 0.56}`} className="va-stroke" />
  </g>
);

const ART: Record<VehicleKind, React.ReactNode> = {
  Pikipiki: (
    <>
      <path d="M54 102L104 74M150 72L122 100H54" className="va-frame" />
      <path d="M186 102L161 42" className="va-frame" />
      <path d="M110 104H46" className="va-frame" />
      <path d="M104 74H146L138 104H110Z" className="va-dark" />
      <path d="M112 82H138M111 90H136M110 97H134" className="va-stroke" />
      <path d="M26 74Q36 58 58 62L96 66L92 76H58Q40 72 26 82Z" className="va-body" />
      <path d="M40 56Q58 46 84 53L112 57Q110 68 100 68H56Q42 67 40 56Z" className="va-dark" />
      <path d="M108 62Q114 42 137 43Q152 45 157 60L148 74H114Z" className="va-body" />
      <path d="M157 78Q180 62 212 86Q190 78 160 86Z" className="va-body" />
      <path d="M161 42L145 33M161 42L170 37M163 34L168 22" className="va-frame" />
      <circle cx="169" cy="20" r="5" className="va-dark" />
      <circle cx="172" cy="52" r="9" className="va-glass" />
      {wheel(54, 102, 27)}
      {wheel(186, 102, 27)}
    </>
  ),
  Bajaji: (
    <>
      <path d="M42 34V68M104 34V68M140 34V68M164 36L178 68" className="va-frame" />
      <path d="M46 38H100V66H46Z" className="va-glass" />
      <path d="M146 38H161L174 66H146Z" className="va-glass" />
      <path d="M108 90V62Q108 56 114 56H118V80H136V90Z" className="va-dark" />
      <path d="M24 106V76Q24 66 35 66H106V94H138V66H175Q191 69 197 87L200 100H168Q163 106 156 106Z" className="va-body" />
      <path d="M36 76H94M36 84H94" className="va-stroke" />
      <path d="M36 36Q36 18 54 18H146Q157 18 162 28L167 37Z" className="va-body" />
      <path d="M150 62L160 52" className="va-frame" />
      <circle cx="188" cy="82" r="6" className="va-glass" />
      <path d="M162 108Q167 90 186 90Q205 90 210 108Q198 98 186 98Q172 98 162 108Z" className="va-dark" />
      {wheel(60, 112, 18)}
      {wheel(186, 114, 16)}
    </>
  ),
  Guta: (
    <>
      <path d="M16 96H152M204 110L181 48M150 96L180 72" className="va-frame" />
      <path d="M14 50H124V92H14Z" className="va-body" />
      <path d="M14 62H124M42 50V92M69 50V92M96 50V92" className="va-stroke" />
      <path d="M146 80H180L174 104H150Z" className="va-dark" />
      <path d="M128 66Q138 60 156 64V76H130Z" className="va-dark" />
      <path d="M154 76Q156 56 174 57Q184 60 187 74L180 82H158Z" className="va-body" />
      <path d="M181 48L165 40M181 48L190 43" className="va-frame" />
      <circle cx="193" cy="60" r="8" className="va-glass" />
      <path d="M182 94Q202 80 226 98Q206 92 184 102Z" className="va-body" />
      {wheel(52, 110, 19)}
      {wheel(204, 110, 19)}
    </>
  ),
};

/** Side view of a vehicle, facing right. `line` draws it as an outline (not owned yet). */
export function VehicleArt({ kind, line, className = "" }: { kind: VehicleKind; line?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 240 134" className={`va ${line ? "va-line" : ""} ${className}`} aria-hidden="true">
      {ART[kind]}
    </svg>
  );
}
