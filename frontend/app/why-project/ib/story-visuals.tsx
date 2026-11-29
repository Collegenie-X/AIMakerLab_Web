// IB 페이지 스토리 흐름용 SVG

/** 인증 단계 깔때기 — 관심 → 후보 → 월드스쿨 */
export function IbCertFunnelSvg({ steps }: { steps: { name: string; count: number; desc: string }[] }) {
  const max = Math.max(...steps.map((s) => s.count))
  const colors = ["#a78bfa", "#e879f9", "#f472b6"]
  return (
    <svg viewBox="0 0 640 210" className="h-auto w-full" role="img" aria-label="IB 인증 3단계와 학교 수">
      {steps.map((s, i) => {
        const bw = 140 + (s.count / max) * 460
        const x = (640 - bw) / 2
        const y = 8 + i * 66
        return (
          <g key={s.name}>
            <rect x={x} y={y} width={bw} height="56" rx="14" fill={`${colors[i]}22`} stroke={colors[i]} strokeWidth="1.5" />
            <text x="320" y={y + 25} textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">{s.name} · {s.count}개교</text>
            <text x="320" y={y + 44} textAnchor="middle" fontSize="12" fill="rgba(255,255,255,0.6)">{s.desc}</text>
          </g>
        )
      })}
    </svg>
  )
}

/** 대입 경로 — 원서는 9월, IB 점수는 1월 → 국내는 학종, 해외는 IB 점수 */
export function IbAdmissionRouteSvg() {
  const months = [
    { m: "고3 9월", t: "수시 원서", c: "#f472b6", x: 120 },
    { m: "11월", t: "IB 외부평가", c: "#fbbf24", x: 360 },
    { m: "이듬해 1월", t: "IB 점수 발표", c: "#38bdf8", x: 600 },
  ]
  return (
    <svg viewBox="0 0 760 330" className="h-auto w-full" role="img" aria-label="IB 학생의 대입 경로">
      <line x1="60" y1="60" x2="700" y2="60" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
      {months.map((m) => (
        <g key={m.m}>
          <circle cx={m.x} cy="60" r="9" fill={m.c} />
          <text x={m.x} y="34" textAnchor="middle" fontSize="13" fill="rgba(255,255,255,0.6)">{m.m}</text>
          <text x={m.x} y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill={m.c}>{m.t}</text>
        </g>
      ))}
      {/* 국내 */}
      <path d="M120 100 C120 150 150 170 200 175" fill="none" stroke="#f472b6" strokeWidth="2" markerEnd="url(#arr)" />
      <rect x="205" y="140" width="300" height="78" rx="16" fill="rgba(244,114,182,0.1)" stroke="#f472b6" />
      <text x="225" y="168" fontSize="15" fontWeight="800" fill="#fff">국내 대학 → 학생부종합전형</text>
      <text x="225" y="190" fontSize="12" fill="rgba(255,255,255,0.65)">IB 점수 없이 내신 · 세특으로 평가</text>
      <text x="225" y="207" fontSize="12" fill="rgba(255,255,255,0.65)">EE · IA 탐구가 세특의 깊이를 만든다</text>
      {/* 해외 */}
      <path d="M600 100 C600 200 600 230 560 255" fill="none" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arr2)" />
      <rect x="255" y="236" width="300" height="78" rx="16" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" />
      <text x="275" y="264" fontSize="15" fontWeight="800" fill="#fff">해외 대학 → IB 점수 그대로</text>
      <text x="275" y="286" fontSize="12" fill="rgba(255,255,255,0.65)">45점 만점 = 세계 공통 ‘학업 여권’</text>
      <text x="275" y="303" fontSize="12" fill="rgba(255,255,255,0.65)">2028 면접 강화 → 내 탐구를 말로 방어</text>
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#f472b6" /></marker>
        <marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#38bdf8" /></marker>
      </defs>
    </svg>
  )
}
