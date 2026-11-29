/** 하나의 질문 → 논·서술 5단계 → 5개 프로젝트 결과물 */
type Item = { essay: string; project: string; lang: string; color: string }

function Icon({ i, x, y, c }: { i: number; x: number; y: number; c: string }) {
  const s = { fill: "none", stroke: c, strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
  const g = `translate(${x - 14} ${y - 14})`
  switch (i) {
    case 0: // 논문
      return <g transform={g}><rect x="4" y="1" width="20" height="26" rx="2" {...s} /><path d="M9 8h10M9 13h10M9 18h6" {...s} /></g>
    case 1: // 리서치
      return <g transform={g}><path d="M3 25V12M10 25V5M17 25V15M24 25V8" {...s} /></g>
    case 2: // 캠페인
      return <g transform={g}><path d="M3 11v7l4 1 3 7h3l-2-7 13 5V3L11 9H3z" {...s} /></g>
    case 3: // 서비스
      return <g transform={g}><rect x="7" y="1" width="14" height="26" rx="3" {...s} /><path d="M11 22h6M11 8h6v6h-6z" {...s} /></g>
    default: // 제품
      return <g transform={g}><path d="M14 2l11 6v12l-11 6-11-6V8z M3 8l11 6 11-6 M14 14v12" {...s} /></g>
  }
}

export function EssayFiveSvg({ items }: { items: Item[] }) {
  const W = 900, cx = W / 2
  const xs = items.map((_, i) => 90 + i * 180)
  return (
    <svg viewBox={`0 0 ${W} 380`} className="h-auto w-full" role="img" aria-label="하나의 탐구 질문이 주장·근거·설득·대안·실증을 거쳐 논문·리서치·캠페인·서비스·제품으로 완성되는 흐름">
      <defs>
        <linearGradient id="e5line" x1="0" x2="1">
          {items.map((it, i) => <stop key={it.essay} offset={i / (items.length - 1)} stopColor={it.color} />)}
        </linearGradient>
        <radialGradient id="e5glow"><stop offset="0" stopColor="#a78bfa" stopOpacity="0.45" /><stop offset="1" stopColor="#a78bfa" stopOpacity="0" /></radialGradient>
      </defs>

      {/* 하나의 질문 */}
      <circle cx={cx} cy="46" r="70" fill="url(#e5glow)" />
      <rect x={cx - 110} y="22" width="220" height="48" rx="24" fill="#0b0f1a" stroke="#a78bfa" strokeWidth="2" />
      <text x={cx} y="52" textAnchor="middle" fontSize="16" fontWeight="800" fill="#ede9fe">? 하나의 탐구 질문</text>

      {/* 질문에서 다섯 갈래 */}
      {xs.map((x, i) => (
        <path key={i} d={`M${cx} 70 C ${cx} 110, ${x} 100, ${x} 140`} fill="none" stroke={items[i].color} strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 5" />
      ))}

      {/* 논·서술 체인 */}
      <line x1={xs[0]} y1="166" x2={xs[xs.length - 1]} y2="166" stroke="url(#e5line)" strokeWidth="3" />
      {items.map((it, i) => (
        <g key={it.essay}>
          {i > 0 && <path d={`M${xs[i] - 52} 160 l8 6 -8 6`} fill="none" stroke={it.color} strokeWidth="2" />}
          <rect x={xs[i] - 40} y="142" width="80" height="48" rx="14" fill="#030712" stroke={it.color} strokeWidth="2" />
          <text x={xs[i]} y="173" textAnchor="middle" fontSize="18" fontWeight="800" fill={it.color}>{it.essay}</text>
          <text x={xs[i]} y="132" textAnchor="middle" fontSize="10" fill="#6b7280">{i + 1}단계</text>
          {/* 아래로 */}
          <path d={`M${xs[i]} 192 V232`} stroke={it.color} strokeWidth="2" strokeDasharray="2 4" />
          <path d={`M${xs[i] - 5} 226 l5 7 5 -7`} fill="none" stroke={it.color} strokeWidth="2" />
          {/* 결과물 */}
          <circle cx={xs[i]} cy="270" r="32" fill={it.color} fillOpacity="0.1" stroke={it.color} strokeOpacity="0.6" />
          <Icon i={i} x={xs[i]} y={270} c={it.color} />
          <text x={xs[i]} y="326" textAnchor="middle" fontSize="15" fontWeight="700" fill="#f3f4f6">{it.project}</text>
          <text x={xs[i]} y="346" textAnchor="middle" fontSize="11" fill="#9ca3af">{it.lang}</text>
        </g>
      ))}

      {/* 융합 */}
      <path d={`M${xs[0]} 362 Q ${cx} 386 ${xs[xs.length - 1]} 362`} fill="none" stroke="url(#e5line)" strokeWidth="2" strokeOpacity="0.7" />
      <text x={cx} y="378" textAnchor="middle" fontSize="11" fontWeight="700" fill="#c4b5fd">다섯 언어가 엮여 하나의 융합 지식으로</text>
    </svg>
  )
}
