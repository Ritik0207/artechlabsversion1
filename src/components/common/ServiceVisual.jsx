import { cn } from '../../utils/cn'

const palette = {
  light: { frame: 'bg-white border-line', stroke: '#E4E9F1', soft: '#EEF2F9', ink: '#172033', muted: '#687386', node: '#FFFFFF' },
  dark: { frame: 'bg-navy-800 border-white/10', stroke: 'rgba(255,255,255,0.12)', soft: 'rgba(255,255,255,0.06)', ink: '#FFFFFF', muted: '#B6C1D6', node: '#22325C' },
}

function AnalyticsVisual({ c }) {
  const bars = [42, 64, 50, 78, 58, 92, 70, 84]
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full">
      {[40, 80, 120, 160].map((y) => (
        <line key={y} x1="24" x2="300" y1={y} y2={y} stroke={c.stroke} />
      ))}
      {bars.map((h, i) => (
        <rect key={i} x={36 + i * 33} y={168 - h * 1.4} width="18" height={h * 1.4} rx="2" fill={i === 5 ? '#3157D5' : c.soft} stroke={i === 5 ? 'none' : c.stroke} />
      ))}
      <path d="M45 120 L78 98 L111 108 L144 72 L177 86 L210 46 L243 62 L276 40" fill="none" stroke="#5C8DFF" strokeWidth="2" />
      {[[45, 120], [144, 72], [210, 46], [276, 40]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3.5" fill={c.node} stroke="#5C8DFF" strokeWidth="2" />
      ))}
      <line x1="24" x2="300" y1="168" y2="168" stroke={c.muted} strokeOpacity="0.4" />
    </svg>
  )
}

function PipelineVisual({ c }) {
  const sources = [36, 88, 140]
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full">
      {sources.map((y) => (
        <path key={y} d={`M86 ${y + 14} C 130 ${y + 14}, 120 100, 150 100`} fill="none" stroke="#5C8DFF" strokeOpacity="0.6" strokeWidth="1.5" />
      ))}
      <path d="M210 100 H 236" stroke="#5C8DFF" strokeWidth="1.5" strokeDasharray="4 4" />
      {sources.map((y, i) => (
        <g key={y}>
          <rect x="20" y={y} width="66" height="28" rx="4" fill={c.node} stroke={c.stroke} />
          <rect x="30" y={y + 10} width={[30, 40, 24][i]} height="3" rx="1.5" fill={c.muted} fillOpacity="0.5" />
          <rect x="30" y={y + 16} width={[20, 28, 34][i]} height="3" rx="1.5" fill={c.muted} fillOpacity="0.3" />
        </g>
      ))}
      <rect x="150" y="76" width="60" height="48" rx="6" fill="#3157D5" />
      <path d="M166 92 h28 M166 100 h20 M166 108 h24" stroke="white" strokeOpacity="0.85" strokeWidth="2" strokeLinecap="round" />
      <g transform="translate(236 70)">
        <ellipse cx="32" cy="8" rx="32" ry="8" fill={c.node} stroke="#5C8DFF" />
        <path d="M0 8 v44 c0 4.4 14.3 8 32 8 s32 -3.6 32 -8 v-44" fill={c.node} stroke="#5C8DFF" />
        <path d="M0 23 c0 4.4 14.3 8 32 8 s32 -3.6 32 -8 M0 38 c0 4.4 14.3 8 32 8 s32 -3.6 32 -8" fill="none" stroke="#5C8DFF" strokeOpacity="0.5" />
      </g>
    </svg>
  )
}

function ArchitectureVisual({ c }) {
  const services = [
    { x: 30, label: 'Auth' },
    { x: 125, label: 'Orders' },
    { x: 220, label: 'Reports' },
  ]
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" fontFamily="Inter">
      <rect x="110" y="16" width="100" height="30" rx="4" fill="#3157D5" />
      <text x="160" y="35" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">API Gateway</text>
      {services.map((s) => (
        <g key={s.label}>
          <path d={`M160 46 V 66 H ${s.x + 35} V 84`} fill="none" stroke="#5C8DFF" strokeOpacity="0.6" strokeWidth="1.5" />
          <rect x={s.x} y="84" width="70" height="34" rx="4" fill={c.node} stroke={c.stroke} />
          <text x={s.x + 35} y="105" textAnchor="middle" fill={c.ink} fontSize="11">{s.label}</text>
          <path d={`M${s.x + 35} 118 V 146`} stroke={c.muted} strokeOpacity="0.4" strokeDasharray="3 3" />
        </g>
      ))}
      <rect x="30" y="146" width="260" height="34" rx="4" fill={c.soft} stroke={c.stroke} />
      <text x="160" y="167" textAnchor="middle" fill={c.muted} fontSize="11">PostgreSQL · Cache · Queue</text>
    </svg>
  )
}

function WebsiteVisual({ c }) {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full">
      <rect x="20" y="16" width="200" height="168" rx="6" fill={c.node} stroke={c.stroke} />
      <path d="M20 36 H220" stroke={c.stroke} />
      {[32, 42, 52].map((x) => <circle key={x} cx={x} cy="26" r="3" fill={c.muted} fillOpacity="0.3" />)}
      <rect x="36" y="52" width="90" height="8" rx="2" fill={c.ink} fillOpacity="0.85" />
      <rect x="36" y="66" width="70" height="8" rx="2" fill={c.ink} fillOpacity="0.85" />
      <rect x="36" y="84" width="110" height="4" rx="2" fill={c.muted} fillOpacity="0.4" />
      <rect x="36" y="94" width="90" height="4" rx="2" fill={c.muted} fillOpacity="0.4" />
      <rect x="36" y="108" width="44" height="14" rx="3" fill="#3157D5" />
      <rect x="150" y="52" width="54" height="70" rx="3" fill={c.soft} />
      {[36, 96, 156].map((x) => <rect key={x} x={x} y="138" width="48" height="32" rx="3" fill={c.soft} stroke={c.stroke} />)}
      <rect x="236" y="56" width="64" height="128" rx="8" fill={c.node} stroke="#5C8DFF" strokeOpacity="0.7" />
      <rect x="246" y="72" width="36" height="5" rx="2" fill={c.ink} fillOpacity="0.85" />
      <rect x="246" y="82" width="28" height="5" rx="2" fill={c.ink} fillOpacity="0.85" />
      <rect x="246" y="96" width="44" height="34" rx="3" fill={c.soft} />
      <rect x="246" y="138" width="24" height="10" rx="2" fill="#3157D5" />
      <rect x="258" y="172" width="20" height="3" rx="1.5" fill={c.muted} fillOpacity="0.4" />
    </svg>
  )
}

function WebAppVisual({ c }) {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full">
      <rect x="16" y="16" width="288" height="168" rx="6" fill={c.node} stroke={c.stroke} />
      <rect x="16" y="16" width="64" height="168" rx="6" fill={c.soft} />
      {[40, 60, 80, 100].map((y, i) => (
        <rect key={y} x="28" y={y} width={i === 1 ? 40 : 32} height="6" rx="2" fill={i === 1 ? '#3157D5' : c.muted} fillOpacity={i === 1 ? 1 : 0.35} />
      ))}
      {[96, 166, 236].map((x, i) => (
        <g key={x}>
          <rect x={x} y="32" width="56" height="34" rx="3" fill={c.node} stroke={c.stroke} />
          <rect x={x + 8} y="40" width="22" height="4" rx="2" fill={c.muted} fillOpacity="0.45" />
          <rect x={x + 8} y="50" width={[30, 24, 34][i]} height="7" rx="2" fill={c.ink} fillOpacity="0.8" />
        </g>
      ))}
      <rect x="96" y="76" width="196" height="96" rx="3" fill={c.node} stroke={c.stroke} />
      {[92, 112, 132, 152].map((y, i) => (
        <g key={y}>
          <rect x="106" y={y} width="60" height="5" rx="2" fill={c.muted} fillOpacity="0.4" />
          <rect x="186" y={y} width="40" height="5" rx="2" fill={c.muted} fillOpacity="0.25" />
          <rect x="246" y={y - 2} width="34" height="9" rx="4.5" fill={i === 0 ? '#5C8DFF' : c.soft} fillOpacity={i === 0 ? 0.25 : 1} stroke={i === 0 ? '#5C8DFF' : c.stroke} />
        </g>
      ))}
    </svg>
  )
}

function AutomationVisual({ c }) {
  const steps = [
    { x: 20, label: 'Trigger' },
    { x: 120, label: 'Validate' },
    { x: 220, label: 'Notify' },
  ]
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" fontFamily="Inter">
      <path d="M100 62 H120 M200 62 H220" stroke="#5C8DFF" strokeWidth="1.5" />
      <path d="M160 82 V 118" stroke="#5C8DFF" strokeOpacity="0.6" strokeDasharray="3 3" />
      <path d="M260 82 V 150 H 200" stroke={c.muted} strokeOpacity="0.4" fill="none" strokeDasharray="3 3" />
      {steps.map((s, i) => (
        <g key={s.label}>
          <rect x={s.x} y="42" width="80" height="40" rx="4" fill={i === 1 ? '#3157D5' : c.node} stroke={i === 1 ? 'none' : c.stroke} />
          <text x={s.x + 40} y="66" textAnchor="middle" fill={i === 1 ? '#FFFFFF' : c.ink} fontSize="11" fontWeight={i === 1 ? 600 : 400}>{s.label}</text>
        </g>
      ))}
      <path d="M160 118 L188 134 L160 150 L132 134 Z" fill={c.node} stroke="#5C8DFF" />
      <text x="160" y="137.5" textAnchor="middle" fill={c.ink} fontSize="9">Rule</text>
      <rect x="200" y="136" width="80" height="28" rx="4" fill={c.soft} stroke={c.stroke} />
      <text x="240" y="154" textAnchor="middle" fill={c.muted} fontSize="10">Update record</text>
      <circle cx="110" cy="62" r="3" fill="#5C8DFF" />
      <circle cx="210" cy="62" r="3" fill="#5C8DFF" />
    </svg>
  )
}

const visuals = {
  analytics: AnalyticsVisual,
  pipeline: PipelineVisual,
  architecture: ArchitectureVisual,
  website: WebsiteVisual,
  webapp: WebAppVisual,
  automation: AutomationVisual,
}

export function ServiceVisual({ type, tone = 'light', className, framed = true }) {
  const Visual = visuals[type]
  const c = palette[tone]
  if (!Visual) return null
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative overflow-hidden',
        framed && cn('rounded-lg border p-5 sm:p-6', c.frame),
        className,
      )}
    >
      {framed && <div className={cn('absolute inset-0', tone === 'dark' ? 'grid-lines-dark' : 'grid-lines')} />}
      <div className="relative aspect-[8/5]">
        <Visual c={c} />
      </div>
    </div>
  )
}
