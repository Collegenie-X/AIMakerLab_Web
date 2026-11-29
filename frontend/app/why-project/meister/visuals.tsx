/** 마이스터고 · 특성화고 페이지 SVG */

export function MeisterHeroSvg() {
  const nodes = [
    { x: 120, label: "중학교", sub: "방학 × 6", c: "#a78bfa" },
    { x: 320, label: "마이스터고 · 특성화고", sub: "작품 · 자격증", c: "#38bdf8" },
    { x: 540, label: "스무 살 취업", sub: "경력 시작", c: "#34d399" },
    { x: 720, label: "재직자 전형", sub: "다시 배움", c: "#fbbf24" },
  ]
  return (
    <svg viewBox="0 0 840 200" className="h-auto w-full" role="img" aria-label="중학교에서 마이스터고·특성화고, 취업, 재직자 전형으로 이어지는 길">
      <path d="M60 120 C 200 60, 260 160, 420 110 S 640 60, 790 110" fill="none" stroke="url(#mh)" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 10" />
      <defs>
        <linearGradient id="mh" x1="0" x2="1"><stop offset="0" stopColor="#a78bfa" /><stop offset="0.5" stopColor="#38bdf8" /><stop offset="1" stopColor="#fbbf24" /></linearGradient>
      </defs>
      {nodes.map((n, i) => (
        <g key={n.label}>
          <circle cx={n.x} cy={i % 2 ? 92 : 128} r="22" fill="#030712" stroke={n.c} strokeWidth="3" />
          <text x={n.x} y={(i % 2 ? 92 : 128) + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={n.c}>{i + 1}</text>
          <text x={n.x} y={i % 2 ? 48 : 178} textAnchor="middle" fontSize="14" fontWeight="700" fill="#f3f4f6">{n.label}</text>
          <text x={n.x} y={i % 2 ? 66 : 196} textAnchor="middle" fontSize="11" fill="#9ca3af">{n.sub}</text>
        </g>
      ))}
    </svg>
  )
}

export function VacationTimelineSvg({ items }: { items: { when: string; emoji: string; goal: string }[] }) {
  const w = 840, step = (w - 120) / (items.length - 1)
  const applyX = 60 + step * 4.5
  return (
    <svg viewBox={`0 0 ${w} 230`} className="h-auto w-full" role="img" aria-label="중학교 방학 여섯 번과 중3 가을 원서 시점">
      <line x1="40" y1="120" x2={w - 40} y2="120" stroke="#374151" strokeWidth="2" />
      <line x1="40" y1="120" x2={applyX} y2="120" stroke="#a78bfa" strokeWidth="3" />
      {items.map((it, i) => {
        const x = 60 + step * i
        const summer = it.when.includes("여름")
        const c = summer ? "#fbbf24" : "#38bdf8"
        const up = i % 2 === 0
        return (
          <g key={it.when}>
            <rect x={x - 46} y={up ? 30 : 140} width="92" height="62" rx="12" fill="#0b0f1a" stroke={c} strokeOpacity="0.6" />
            <text x={x} y={up ? 52 : 162} textAnchor="middle" fontSize="12" fontWeight="700" fill={c}>{it.when}</text>
            <text x={x} y={up ? 72 : 182} textAnchor="middle" fontSize="10" fill="#d1d5db">{it.goal.length > 11 ? it.goal.slice(0, 11) + "…" : it.goal}</text>
            <line x1={x} y1={up ? 92 : 140} x2={x} y2="120" stroke={c} strokeOpacity="0.5" />
            <circle cx={x} cy="120" r="7" fill={c} />
          </g>
        )
      })}
      <g>
        <line x1={applyX} y1="96" x2={applyX} y2="214" stroke="#f472b6" strokeWidth="2" strokeDasharray="4 4" />
        <rect x={applyX - 52} y="198" width="104" height="26" rx="13" fill="#f472b6" />
        <text x={applyX} y="215" textAnchor="middle" fontSize="12" fontWeight="800" fill="#030712">중3 가을 · 원서</text>
      </g>
    </svg>
  )
}

export function ChoiceForkSvg({ items }: { items: { when: string; title: string; turn: number }[] }) {
  const colW = 160
  return (
    <svg viewBox="0 0 680 240" className="h-auto w-full" role="img" aria-label="네 번의 큰 선택과 되돌리는 비용">
      <line x1="20" y1="190" x2="660" y2="190" stroke="#374151" strokeWidth="2" />
      {items.map((it, i) => {
        const x = 40 + i * colW + colW / 2 - 20
        const h = it.turn * 36
        const c = it.turn >= 3 ? "#f472b6" : it.turn === 2 ? "#fbbf24" : "#34d399"
        return (
          <g key={it.title}>
            <rect x={x - 26} y={190 - h} width="52" height={h} rx="8" fill={c} fillOpacity="0.25" stroke={c} />
            <text x={x} y={190 - h - 10} textAnchor="middle" fontSize="11" fontWeight="700" fill={c}>{["", "쉬움", "보통", "큼"][it.turn]}</text>
            <path d={`M${x} 190 l-10 14 M${x} 190 l10 14`} stroke={c} strokeWidth="2" fill="none" />
            <text x={x} y="222" textAnchor="middle" fontSize="12" fontWeight="700" fill="#f3f4f6">{it.when}</text>
            <text x={x} y="238" textAnchor="middle" fontSize="10" fill="#9ca3af">{it.title.length > 14 ? it.title.slice(0, 14) + "…" : it.title}</text>
          </g>
        )
      })}
    </svg>
  )
}
