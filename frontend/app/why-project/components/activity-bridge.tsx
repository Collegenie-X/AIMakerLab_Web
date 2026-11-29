/** 학교 밖 활동(공모전·캠프·봉사) → 경험과 배움으로 번역 → 고입·대입 */
type Act = { title: string; color: string }

export function ActivityBridgeSvg({ items }: { items: Act[] }) {
  const ys = [70, 170, 270]
  const mid = [
    { y: 70, t: "문제의식 · 질문", s: "무엇을 발견했나" },
    { y: 170, t: "교내 탐구 · 세특", s: "수업 주제로 잇기" },
    { y: 270, t: "결과물 · 면접 답변", s: "직접 해 본 사람의 말" },
  ]
  const out = [
    { y: 110, t: "고입", s: "자기소개서 · 면접" },
    { y: 230, t: "대입", s: "학종 · 면접 · 특기자" },
  ]
  return (
    <svg viewBox="0 0 900 340" className="h-auto w-full" role="img" aria-label="공모전·캠프·봉사의 경험이 질문·교내 탐구·결과물로 번역되어 고입과 대입으로 이어지는 흐름">
      <defs>
        <linearGradient id="abOut" x1="0" x2="1"><stop offset="0" stopColor="#a78bfa" /><stop offset="1" stopColor="#e879f9" /></linearGradient>
      </defs>

      {/* 열 제목 */}
      {[["학교 밖 활동", 110], ["경험과 배움으로 번역", 450], ["입시에서 보이는 곳", 780]].map(([t, x]) => (
        <text key={t as string} x={x as number} y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#6b7280" letterSpacing="2">{t}</text>
      ))}

      {/* 활동 → 번역 */}
      {items.map((a, i) =>
        mid.map((m) => (
          <path key={`${i}-${m.y}`} d={`M200 ${ys[i]} C 270 ${ys[i]}, 290 ${m.y}, 350 ${m.y}`} fill="none" stroke={a.color} strokeOpacity="0.3" strokeWidth="1.5" />
        )),
      )}
      {/* 번역 → 입시 */}
      {mid.map((m) =>
        out.map((o) => (
          <path key={`${m.y}-${o.y}`} d={`M550 ${m.y} C 610 ${m.y}, 630 ${o.y}, 690 ${o.y}`} fill="none" stroke="url(#abOut)" strokeOpacity="0.45" strokeWidth="2" />
        )),
      )}

      {items.map((a, i) => (
        <g key={a.title}>
          <rect x="20" y={ys[i] - 26} width="180" height="52" rx="14" fill="#0b0f1a" stroke={a.color} strokeOpacity="0.7" strokeWidth="1.5" />
          <circle cx="46" cy={ys[i]} r="8" fill={a.color} />
          <text x="66" y={ys[i] + 5} fontSize="15" fontWeight="700" fill={a.color}>{a.title}</text>
        </g>
      ))}

      {mid.map((m, i) => (
        <g key={m.t}>
          <rect x="350" y={m.y - 30} width="200" height="60" rx="16" fill="#0b0f1a" stroke="#a78bfa" strokeOpacity="0.6" />
          <text x="372" y={m.y - 4} fontSize="11" fontWeight="800" fill="#a78bfa">0{i + 1}</text>
          <text x="396" y={m.y - 4} fontSize="14" fontWeight="700" fill="#f3f4f6">{m.t}</text>
          <text x="396" y={m.y + 16} fontSize="11" fill="#9ca3af">{m.s}</text>
        </g>
      ))}

      {out.map((o) => (
        <g key={o.t}>
          <rect x="690" y={o.y - 34} width="190" height="68" rx="18" fill="#e879f9" fillOpacity="0.08" stroke="#e879f9" strokeOpacity="0.7" strokeWidth="1.5" />
          <rect x="708" y={o.y - 14} width="46" height="28" rx="8" fill="#e879f9" fillOpacity="0.25" />
          <text x="731" y={o.y + 5} textAnchor="middle" fontSize="13" fontWeight="800" fill="#f5d0fe">{o.t}</text>
          <text x="766" y={o.y + 5} fontSize="12" fill="#e5e7eb">{o.s}</text>
        </g>
      ))}

      <text x="450" y="330" textAnchor="middle" fontSize="12" fill="#c4b5fd">'참가했다'가 아니라 — 무엇을 발견하고, 무엇을 만들었는가</text>
    </svg>
  )
}
