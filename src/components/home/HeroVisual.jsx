const linePoints = [
  [0, 70], [40, 64], [80, 68], [120, 52], [160, 56], [200, 40], [240, 44], [280, 28], [320, 32], [360, 18],
]
const comparePoints = [
  [0, 82], [40, 80], [80, 76], [120, 74], [160, 70], [200, 66], [240, 64], [280, 58], [320, 56], [360, 50],
]
const toPath = (points) => points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join(' ')
const bars = [38, 56, 44, 72, 60, 84, 68]

function Panel({ className = '', children }) {
  return <div className={`rounded-lg border border-white/10 bg-navy-800/80 ${className}`}>{children}</div>
}

function PanelLabel({ children }) {
  return <p className="font-display text-[0.6875rem] font-semibold tracking-[0.12em] text-white/50 uppercase">{children}</p>
}

export function HeroVisual() {
  return (
    <div className="relative" role="img" aria-label="Illustration of an analytics dashboard connected to a data pipeline and software services">
      <div className="relative overflow-hidden rounded-xl bg-navy p-3 shadow-[0_30px_80px_-20px_rgb(16_27_53/0.45)] sm:p-4">
        <div aria-hidden="true" className="grid-lines-dark absolute inset-0" />

        <div className="relative flex items-center justify-between border-b border-white/10 px-2 pb-3">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </div>
          <p className="font-mono text-[0.6875rem] text-white/40">insights / operations-overview</p>
          <span className="h-2 w-10 rounded-full bg-white/10" />
        </div>

        <div className="relative grid grid-cols-6 gap-3 pt-3">
          <Panel className="col-span-6 p-4 sm:col-span-4">
            <div className="flex items-start justify-between">
              <div>
                <PanelLabel>Performance trend</PanelLabel>
                <div className="mt-2 flex items-center gap-4 text-[0.6875rem] text-white/60">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-3 bg-electric" />
                    Current
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-3 border-t border-dashed border-white/40" />
                    Baseline
                  </span>
                </div>
              </div>
              <div className="flex gap-1 rounded-md border border-white/10 p-0.5 text-[0.625rem] text-white/50">
                <span className="rounded bg-white/10 px-1.5 py-0.5 text-white">Q</span>
                <span className="px-1.5 py-0.5">Y</span>
              </div>
            </div>
            <svg viewBox="0 0 360 92" className="mt-4 h-28 w-full" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="hero-area" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#5C8DFF" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#5C8DFF" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[20, 45, 70].map((y) => (
                <line key={y} x1="0" x2="360" y1={y} y2={y} stroke="white" strokeOpacity="0.06" />
              ))}
              <path d={`${toPath(linePoints)} L360 92 L0 92 Z`} fill="url(#hero-area)" />
              <path d={toPath(comparePoints)} fill="none" stroke="white" strokeOpacity="0.35" strokeDasharray="4 4" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
              <path d={toPath(linePoints)} fill="none" stroke="#5C8DFF" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <line x1="280" x2="280" y1="0" y2="92" stroke="white" strokeOpacity="0.2" strokeDasharray="2 3" />
            </svg>
          </Panel>

          <Panel className="col-span-3 p-4 sm:col-span-2">
            <PanelLabel>Data quality</PanelLabel>
            <div className="mt-4 flex items-center justify-center">
              <svg viewBox="0 0 80 80" className="size-24" aria-hidden="true">
                <circle cx="40" cy="40" r="30" fill="none" stroke="white" strokeOpacity="0.08" strokeWidth="8" />
                <circle cx="40" cy="40" r="30" fill="none" stroke="#3157D5" strokeWidth="8" strokeDasharray="188.5" strokeDashoffset="38" transform="rotate(-90 40 40)" />
                <circle cx="40" cy="40" r="30" fill="none" stroke="#5C8DFF" strokeWidth="8" strokeDasharray="188.5" strokeDashoffset="160" transform="rotate(-90 40 40)" />
              </svg>
            </div>
            <div className="mt-3 flex flex-col gap-1.5 text-[0.6875rem] text-white/55">
              <span className="flex items-center gap-2"><span className="size-1.5 rounded-sm bg-royal" />Validated</span>
              <span className="flex items-center gap-2"><span className="size-1.5 rounded-sm bg-electric" />In review</span>
            </div>
          </Panel>

          <Panel className="col-span-3 p-4 sm:col-span-3">
            <PanelLabel>By segment</PanelLabel>
            <div className="mt-4 flex h-24 items-end gap-2" aria-hidden="true">
              {bars.map((height, index) => (
                <span
                  key={index}
                  className={index === 5 ? 'flex-1 rounded-t-sm bg-electric' : 'flex-1 rounded-t-sm bg-white/15'}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </Panel>

          <Panel className="col-span-6 p-4 sm:col-span-3">
            <PanelLabel>Pipeline</PanelLabel>
            <svg viewBox="0 0 240 96" className="mt-3 h-24 w-full" aria-hidden="true">
              <g stroke="#5C8DFF" strokeOpacity="0.5" fill="none" strokeWidth="1.25">
                <path d="M46 24 C 80 24, 80 48, 108 48" />
                <path d="M46 72 C 80 72, 80 48, 108 48" />
                <path d="M146 48 H 190" strokeDasharray="3 3" />
              </g>
              {[
                { x: 6, y: 12, label: 'CRM' },
                { x: 6, y: 60, label: 'ERP' },
              ].map((node) => (
                <g key={node.label}>
                  <rect x={node.x} y={node.y} width="40" height="24" rx="4" fill="#22325C" stroke="white" strokeOpacity="0.12" />
                  <text x={node.x + 20} y={node.y + 15.5} textAnchor="middle" fill="white" fillOpacity="0.7" fontSize="9" fontFamily="Inter">{node.label}</text>
                </g>
              ))}
              <rect x="108" y="34" width="38" height="28" rx="4" fill="#3157D5" />
              <text x="127" y="51.5" textAnchor="middle" fill="white" fontSize="9" fontFamily="Inter" fontWeight="600">ETL</text>
              <rect x="190" y="34" width="44" height="28" rx="4" fill="#22325C" stroke="#5C8DFF" strokeOpacity="0.6" />
              <text x="212" y="51.5" textAnchor="middle" fill="white" fillOpacity="0.85" fontSize="9" fontFamily="Inter">Warehouse</text>
              <circle cx="168" cy="48" r="2.5" fill="#5C8DFF" />
            </svg>
          </Panel>
        </div>
      </div>

      <div className="absolute -bottom-8 -left-6 hidden w-60 rounded-lg border border-line bg-white p-4 shadow-[0_20px_50px_-20px_rgb(16_27_53/0.3)] sm:block lg:-left-12">
        <p className="font-mono text-[0.6875rem] text-muted">GET /api/v1/reports</p>
        <div className="mt-3 space-y-2 font-mono text-[0.6875rem] leading-none">
          <p><span className="text-royal">{'{'}</span></p>
          <p className="pl-3"><span className="text-ink">"status"</span><span className="text-muted">: </span><span className="text-royal">"ok"</span>,</p>
          <p className="pl-3"><span className="text-ink">"source"</span><span className="text-muted">: </span><span className="text-royal">"warehouse"</span>,</p>
          <p className="pl-3"><span className="text-ink">"refresh"</span><span className="text-muted">: </span><span className="text-royal">"scheduled"</span></p>
          <p><span className="text-royal">{'}'}</span></p>
        </div>
      </div>
    </div>
  )
}
