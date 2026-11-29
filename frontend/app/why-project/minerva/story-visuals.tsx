// 미네르바 — 한눈에 보는 SVG (글자는 최소, 그림으로 이해)

/** 혁신대학 1위 — 5년 연속 시상대 */
export function MvRankingSvg() {
  const years = ["2022", "2023", "2024", "2025", "2026"]
  return (
    <svg viewBox="0 0 760 300" className="h-auto w-full" role="img" aria-label="WURI 세계 혁신 대학 5년 연속 1위">
      {/* 시상대 */}
      <rect x="130" y="190" width="160" height="70" rx="8" fill="rgba(148,163,184,0.15)" stroke="rgba(148,163,184,0.5)" />
      <text x="210" y="232" textAnchor="middle" fontSize="15" fill="rgba(255,255,255,0.6)">기존 명문대</text>
      <rect x="300" y="130" width="160" height="130" rx="8" fill="rgba(250,204,21,0.15)" stroke="#facc15" strokeWidth="2" />
      <text x="380" y="190" textAnchor="middle" fontSize="44" fontWeight="900" fill="#facc15">1</text>
      <text x="380" y="222" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">미네르바</text>
      <rect x="470" y="210" width="160" height="50" rx="8" fill="rgba(148,163,184,0.1)" stroke="rgba(148,163,184,0.4)" />
      <text x="550" y="241" textAnchor="middle" fontSize="15" fill="rgba(255,255,255,0.5)">전통 캠퍼스 대학</text>
      {/* 왕관 */}
      <path d="M350 112 l10 -30 l20 20 l20 -20 l10 30 z" fill="#facc15" />
      {/* 연도 메달 */}
      {years.map((y, i) => (
        <g key={y} transform={`translate(${200 + i * 90} 40)`}>
          <circle r="22" fill="rgba(250,204,21,0.18)" stroke="#facc15" strokeWidth="1.5" />
          <text y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fde68a">{y}</text>
        </g>
      ))}
      <text x="380" y="290" textAnchor="middle" fontSize="14" fill="rgba(255,255,255,0.55)">WURI 세계 혁신 대학 순위 · 5년 연속 1위</text>
    </svg>
  )
}

/** 4가지 핵심 역량 — 가운데 '나', 네 방향의 힘 */
export function MvCompetencySvg() {
  const items = [
    { t: "비판적 사고", s: "근거를 따진다", c: "#a78bfa", x: 190, y: 90, icon: "🔍" },
    { t: "창의적 사고", s: "새 해법을 만든다", c: "#fbbf24", x: 570, y: 90, icon: "💡" },
    { t: "효과적 소통", s: "설득력 있게 말한다", c: "#38bdf8", x: 190, y: 270, icon: "🗣️" },
    { t: "효과적 협업", s: "다른 사람과 해낸다", c: "#34d399", x: 570, y: 270, icon: "🤝" },
  ]
  return (
    <svg viewBox="0 0 760 360" className="h-auto w-full" role="img" aria-label="미네르바의 4가지 핵심 역량">
      {items.map((it) => (
        <line key={it.t} x1="380" y1="180" x2={it.x} y2={it.y} stroke={it.c} strokeWidth="2" strokeDasharray="5 5" opacity="0.6" />
      ))}
      <circle cx="380" cy="180" r="62" fill="rgba(232,121,249,0.15)" stroke="#e879f9" strokeWidth="2" />
      <text x="380" y="176" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff">글로벌 리더</text>
      <text x="380" y="200" textAnchor="middle" fontSize="12" fill="#f5d0fe">80여 개 사고 습관(HC)</text>
      {items.map((it) => (
        <g key={it.t}>
          <rect x={it.x - 110} y={it.y - 46} width="220" height="92" rx="20" fill={`${it.c}1f`} stroke={it.c} strokeWidth="1.5" />
          <text x={it.x - 78} y={it.y + 10} textAnchor="middle" fontSize="30">{it.icon}</text>
          <text x={it.x - 40} y={it.y - 4} fontSize="18" fontWeight="800" fill="#fff">{it.t}</text>
          <text x={it.x - 40} y={it.y + 20} fontSize="13" fill="rgba(255,255,255,0.65)">{it.s}</text>
        </g>
      ))}
    </svg>
  )
}

/** 졸업생은 어디로 — 세계 지도 위 행선지 */
export function MvAlumniMapSvg() {
  const spots = [
    { n: "Google · DeepMind", x: 120, y: 150, c: "#38bdf8" },
    { n: "NASA", x: 175, y: 190, c: "#38bdf8" },
    { n: "UN · World Bank", x: 250, y: 110, c: "#34d399" },
    { n: "McKinsey", x: 395, y: 115, c: "#a78bfa" },
    { n: "칭화대 (슈워츠먼 장학생)", x: 620, y: 150, c: "#fbbf24" },
    { n: "창업 · 스타트업", x: 560, y: 230, c: "#f472b6" },
  ]
  const legend = [
    { t: "빅테크·연구", c: "#38bdf8" }, { t: "컨설팅", c: "#a78bfa" },
    { t: "국제기구", c: "#34d399" }, { t: "명문 대학원", c: "#fbbf24" }, { t: "창업", c: "#f472b6" },
  ]
  return (
    <svg viewBox="0 0 760 360" className="h-auto w-full" role="img" aria-label="미네르바 졸업생의 진로 지도">
      {/* 대륙 실루엣 (단순화) */}
      <g fill="rgba(139,92,246,0.08)" stroke="rgba(167,139,250,0.3)">
        <path d="M60 90 L250 70 L280 130 L220 200 L200 260 L150 300 L130 230 L80 180 Z" />
        <path d="M200 260 L250 250 L270 320 L230 345 Z" />
        <path d="M350 70 L460 60 L470 120 L420 140 L360 130 Z" />
        <path d="M380 150 L460 150 L470 250 L420 310 L390 240 Z" />
        <path d="M470 60 L700 70 L710 170 L640 220 L560 200 L480 140 Z" />
        <path d="M620 270 L700 260 L710 310 L640 315 Z" />
      </g>
      {spots.map((s) => (
        <g key={s.n}>
          <circle cx={s.x} cy={s.y} r="14" fill={s.c} opacity="0.2" />
          <circle cx={s.x} cy={s.y} r="6" fill={s.c} />
          <text x={s.x + 12} y={s.y - 10} fontSize="13" fontWeight="700" fill="#fff">{s.n}</text>
        </g>
      ))}
      {legend.map((l, i) => (
        <g key={l.t} transform={`translate(${40 + i * 140} 345)`}>
          <circle r="5" fill={l.c} />
          <text x="10" y="4" fontSize="12" fill="rgba(255,255,255,0.65)">{l.t}</text>
        </g>
      ))}
    </svg>
  )
}

/** 졸업 성과 — 도넛 2개 */
export function MvOutcomeDonutsSvg() {
  const d = [
    { v: 91, t: "졸업 6개월 내", s: "취업 · 대학원", c: "#34d399" },
    { v: 97, t: "졸업 전", s: "인턴십 1회 이상", c: "#38bdf8" },
  ]
  const R = 60, C = 2 * Math.PI * R
  return (
    <svg viewBox="0 0 520 200" className="mx-auto h-auto w-full max-w-lg" role="img" aria-label="졸업 성과">
      {d.map((x, i) => (
        <g key={x.t} transform={`translate(${130 + i * 260} 90)`}>
          <circle r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="16" />
          <circle r={R} fill="none" stroke={x.c} strokeWidth="16" strokeLinecap="round" strokeDasharray={`${(C * x.v) / 100} ${C}`} transform="rotate(-90)" />
          <text y="10" textAnchor="middle" fontSize="30" fontWeight="900" fill="#fff">{x.v}%</text>
          <text y="96" textAnchor="middle" fontSize="13" fill="rgba(255,255,255,0.6)">{x.t} {x.s}</text>
        </g>
      ))}
    </svg>
  )
}
