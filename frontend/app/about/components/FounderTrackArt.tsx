/**
 * 대표 소개 — 두 트랙 일러스트 (SVG)
 * physical: 본다 → 판단한다 → 움직인다 루프
 * vibe: 말한다 → 본다 → 다듬는다 루프 + 배포
 */

type Props = { steps?: string[] }

function split(step: string) {
  const [a, b] = step.split("·").map((s) => s.trim())
  return { title: a, sub: b ?? "" }
}

export function PhysicalAiArt({ steps = [] }: Props) {
  const s = steps.map(split)
  const nodes = [
    { x: 90, color: "#38bdf8", icon: "camera" },
    { x: 240, color: "#c084fc", icon: "brain" },
    { x: 390, color: "#fb923c", icon: "motor" },
  ]
  return (
    <svg viewBox="0 0 480 260" className="h-auto w-full" role="img" aria-label="본다, 판단한다, 움직인다 반복 구조">
      <defs>
        <linearGradient id="pa-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1e1b4b" />
          <stop offset="1" stopColor="#431407" />
        </linearGradient>
        <marker id="pa-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L10 5L0 10z" fill="#fdba74" />
        </marker>
      </defs>
      <rect width="480" height="260" fill="url(#pa-bg)" />
      {/* grid */}
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={i * 40} y1="0" x2={i * 40} y2="260" stroke="#ffffff" strokeOpacity="0.04" />
      ))}
      {/* forward arrows */}
      <line x1="138" y1="105" x2="188" y2="105" stroke="#fdba74" strokeWidth="2.5" markerEnd="url(#pa-arrow)" strokeDasharray="5 4">
        <animate attributeName="stroke-dashoffset" from="18" to="0" dur="1s" repeatCount="indefinite" />
      </line>
      <line x1="288" y1="105" x2="338" y2="105" stroke="#fdba74" strokeWidth="2.5" markerEnd="url(#pa-arrow)" strokeDasharray="5 4">
        <animate attributeName="stroke-dashoffset" from="18" to="0" dur="1s" repeatCount="indefinite" />
      </line>
      {/* feedback loop */}
      <path d="M390 160 Q390 220 240 220 Q90 220 90 160" fill="none" stroke="#fdba74" strokeOpacity="0.6" strokeWidth="2" markerEnd="url(#pa-arrow)" strokeDasharray="6 5">
        <animate attributeName="stroke-dashoffset" from="22" to="0" dur="1.2s" repeatCount="indefinite" />
      </path>
      <rect x="170" y="208" width="140" height="24" rx="12" fill="#0f172a" stroke="#fdba74" strokeOpacity="0.5" />
      <text x="240" y="225" textAnchor="middle" fontSize="12" fill="#fed7aa" fontWeight="600">1초에 30번 반복</text>

      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy="105" r="48" fill="#0f172a" stroke={n.color} strokeWidth="3" />
          <circle cx={n.x} cy="105" r="48" fill={n.color} fillOpacity="0.12">
            <animate attributeName="r" values="48;54;48" dur="2.4s" begin={`${i * 0.8}s`} repeatCount="indefinite" />
            <animate attributeName="fill-opacity" values="0.15;0;0.15" dur="2.4s" begin={`${i * 0.8}s`} repeatCount="indefinite" />
          </circle>
          {n.icon === "camera" && (
            <g stroke={n.color} strokeWidth="2.5" fill="none">
              <rect x={n.x - 20} y="78" width="40" height="28" rx="5" />
              <circle cx={n.x} cy="92" r="8" />
              <rect x={n.x - 8} y="72" width="14" height="6" rx="2" />
            </g>
          )}
          {n.icon === "brain" && (
            <g stroke={n.color} strokeWidth="2.5" fill="none">
              <path d={`M${n.x} 72 C${n.x - 26} 70 ${n.x - 26} 110 ${n.x} 108 C${n.x + 26} 110 ${n.x + 26} 70 ${n.x} 72 Z`} />
              <path d={`M${n.x} 72 V108 M${n.x - 14} 86 h10 M${n.x + 4} 94 h10`} />
            </g>
          )}
          {n.icon === "motor" && (
            <g stroke={n.color} strokeWidth="2.5" fill="none">
              <circle cx={n.x} cy="90" r="16" />
              <g>
                <path d={`M${n.x} 74 V106 M${n.x - 16} 90 H${n.x + 16}`} />
                <animateTransform attributeName="transform" type="rotate" from={`0 ${n.x} 90`} to={`360 ${n.x} 90`} dur="3s" repeatCount="indefinite" />
              </g>
            </g>
          )}
          <text x={n.x} y="128" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">{s[i]?.title}</text>
          <text x={n.x} y="143" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">{s[i]?.sub}</text>
        </g>
      ))}
      <text x="24" y="32" fontSize="13" fontWeight="700" fill="#fdba74" letterSpacing="2">PHYSICAL AI</text>
      <text x="456" y="32" textAnchor="end" fontSize="11" fill="#94a3b8">ESP32 · Raspberry Pi · Vision</text>
    </svg>
  )
}

export function VibeCodingArt({ steps = [] }: Props) {
  const s = steps.map(split)
  return (
    <svg viewBox="0 0 480 260" className="h-auto w-full" role="img" aria-label="말한다, 본다, 다듬는다 반복 후 배포">
      <defs>
        <linearGradient id="vc-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1e1b4b" />
          <stop offset="1" stopColor="#3b0764" />
        </linearGradient>
        <marker id="vc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L10 5L0 10z" fill="#d8b4fe" />
        </marker>
      </defs>
      <rect width="480" height="260" fill="url(#vc-bg)" />
      <text x="24" y="32" fontSize="13" fontWeight="700" fill="#d8b4fe" letterSpacing="2">VIBE CODING</text>
      <text x="456" y="32" textAnchor="end" fontSize="11" fill="#94a3b8">v0 · Cursor · Claude Code → Vercel</text>

      {/* 말한다 — 말풍선 */}
      <g>
        <rect x="28" y="62" width="120" height="66" rx="14" fill="#0f172a" stroke="#f0abfc" strokeWidth="2.5" />
        <path d="M58 128 l-6 16 l20 -16z" fill="#0f172a" stroke="#f0abfc" strokeWidth="2.5" strokeLinejoin="round" />
        <text x="88" y="90" textAnchor="middle" fontSize="11" fill="#f5d0fe">"이런 화면</text>
        <text x="88" y="106" textAnchor="middle" fontSize="11" fill="#f5d0fe">만들어 줘"</text>
        <text x="88" y="168" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">{s[0]?.title}</text>
        <text x="88" y="183" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">{s[0]?.sub}</text>
      </g>

      {/* 본다 — 브라우저 창 */}
      <g>
        <rect x="180" y="56" width="120" height="84" rx="8" fill="#0f172a" stroke="#a78bfa" strokeWidth="2.5" />
        <line x1="180" y1="72" x2="300" y2="72" stroke="#a78bfa" strokeWidth="1.5" />
        <circle cx="190" cy="64" r="2.5" fill="#f87171" />
        <circle cx="199" cy="64" r="2.5" fill="#fbbf24" />
        <circle cx="208" cy="64" r="2.5" fill="#4ade80" />
        <rect x="190" y="80" width="60" height="8" rx="3" fill="#a78bfa" fillOpacity="0.7">
          <animate attributeName="width" values="10;60;60" dur="2.5s" repeatCount="indefinite" />
        </rect>
        <rect x="190" y="94" width="100" height="6" rx="3" fill="#ffffff" fillOpacity="0.2" />
        <rect x="190" y="104" width="80" height="6" rx="3" fill="#ffffff" fillOpacity="0.2" />
        <rect x="190" y="118" width="44" height="14" rx="4" fill="#fb923c" />
        <text x="240" y="168" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">{s[1]?.title}</text>
        <text x="240" y="183" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">{s[1]?.sub}</text>
      </g>

      {/* 다듬는다 — 슬라이더 */}
      <g>
        <rect x="332" y="62" width="120" height="66" rx="14" fill="#0f172a" stroke="#c084fc" strokeWidth="2.5" />
        {[78, 95, 112].map((y, i) => (
          <g key={y}>
            <line x1="346" y1={y} x2="438" y2={y} stroke="#ffffff" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" />
            <circle cy={y} r="6" fill="#c084fc">
              <animate attributeName="cx" values={i === 1 ? "420;360;420" : "360;420;360"} dur={`${2.6 + i * 0.4}s`} repeatCount="indefinite" />
            </circle>
          </g>
        ))}
        <text x="392" y="168" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">{s[2]?.title}</text>
        <text x="392" y="183" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">{s[2]?.sub}</text>
      </g>

      {/* arrows */}
      <line x1="150" y1="95" x2="176" y2="95" stroke="#d8b4fe" strokeWidth="2.5" markerEnd="url(#vc-arrow)" />
      <line x1="302" y1="95" x2="328" y2="95" stroke="#d8b4fe" strokeWidth="2.5" markerEnd="url(#vc-arrow)" />
      <path d="M392 196 Q392 222 240 222 Q100 222 92 198" fill="none" stroke="#d8b4fe" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="6 5" markerEnd="url(#vc-arrow)">
        <animate attributeName="stroke-dashoffset" from="22" to="0" dur="1.2s" repeatCount="indefinite" />
      </path>
      <rect x="182" y="210" width="116" height="26" rx="13" fill="#f97316" />
      <text x="240" y="228" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">마음에 들면 → 배포 🚀</text>
    </svg>
  )
}
