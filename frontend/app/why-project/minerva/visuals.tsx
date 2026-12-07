const font = { fontFamily: "inherit" }

/** 강의형 vs 세미나형 — 발언 흐름 비교 */
export function SeminarSvg() {
  const seats = Array.from({ length: 12 }, (_, i) => {
    const a = ((i / 12) * 360 * Math.PI) / 180
    return { x: 540 + Math.cos(a) * 110, y: 115 + Math.sin(a) * 70 }
  })
  const talk = [[0, 5], [3, 9], [7, 1], [10, 4], [2, 8], [6, 11]]
  return (
    <svg viewBox="0 0 720 240" className="h-auto w-full" style={font} role="img" aria-label="교수 한 명이 말하는 강의와 모든 학생이 서로 토론하는 세미나 비교">
      {/* lecture */}
      <rect x="120" y="30" width="60" height="30" rx="6" fill="#1f2937" stroke="#6b7280" />
      <text x="150" y="50" textAnchor="middle" fontSize="11" fill="#d1d5db">교수</text>
      {Array.from({ length: 4 }).map((_, r) =>
        Array.from({ length: 6 }).map((_, c) => {
          const x = 60 + c * 36
          const y = 100 + r * 26
          return (
            <g key={`${r}-${c}`}>
              <line x1="150" y1="60" x2={x} y2={y} stroke="#6b7280" strokeOpacity="0.15" />
              <circle cx={x} cy={y} r="7" fill="#111827" stroke="#4b5563" />
            </g>
          )
        }),
      )}
      <text x="150" y="228" textAnchor="middle" fontSize="14" fontWeight="700" fill="#9ca3af">강의 — 한 명이 말하고 모두가 듣는다</text>

      <path d="M335 120 H395" stroke="#a78bfa" strokeWidth="3" />
      <path d="M388 112 l9 8 -9 8" fill="none" stroke="#a78bfa" strokeWidth="3" />

      {/* seminar */}
      <ellipse cx="540" cy="115" rx="70" ry="38" fill="#8b5cf6" opacity="0.12" />
      <text x="540" y="120" textAnchor="middle" fontSize="12" fontWeight="700" fill="#c4b5fd">≤ 20명</text>
      {talk.map(([a, b], i) => (
        <line key={i} x1={seats[a].x} y1={seats[a].y} x2={seats[b].x} y2={seats[b].y} stroke="#e879f9" strokeWidth="1.5" strokeOpacity="0.2">
          <animate attributeName="stroke-opacity" values="0.1;0.9;0.1" dur="3s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
        </line>
      ))}
      {seats.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r="12" fill="#1e1035" stroke="#c4b5fd" strokeWidth="1.5">
          <animate attributeName="r" values="12;14;12" dur="3s" begin={`${(i % 6) * 0.5}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <text x="540" y="228" textAnchor="middle" fontSize="14" fontWeight="700" fill="#e9d5ff">세미나 — 모두가 말하고 증명한다</text>
    </svg>
  )
}

/** 6개 렌즈 — 하나의 문제를 둘러싼 여섯 관문 */
export function LensHexSvg({ items }: { items: { title: string; en: string; color: string }[] }) {
  const cx = 360
  const cy = 170
  const pts = items.map((_, i) => {
    const a = ((-90 + i * 60) * Math.PI) / 180
    return { x: cx + Math.cos(a) * 230, y: cy + Math.sin(a) * 118 }
  })
  return (
    <svg viewBox="0 0 720 345" className="h-auto w-full" style={font} role="img" aria-label="실증, 이론, 소통, 시스템, 윤리, 맥락 여섯 렌즈가 하나의 문제를 둘러싼 구조">
      <defs><filter id="lens-glow"><feGaussianBlur stdDeviation="12" /></filter></defs>
      <polygon points={pts.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1.5" />
      {pts.map((p, i) => (
        <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={items[i].color} strokeOpacity="0.4" strokeWidth="2" strokeDasharray="5 6">
          <animate attributeName="stroke-dashoffset" from="0" to="44" dur="2s" repeatCount="indefinite" />
        </line>
      ))}
      <circle cx={cx} cy={cy} r="54" fill="#d946ef" opacity="0.3" filter="url(#lens-glow)" />
      <circle cx={cx} cy={cy} r="48" fill="#160b1f" stroke="#f0abfc" strokeWidth="2" />
      <text x={cx} y={cy - 4} textAnchor="middle" fontSize="14" fontWeight="800" fill="#fdf4ff">실제 문제</text>
      <text x={cx} y={cy + 15} textAnchor="middle" fontSize="11" fill="#f0abfc">기업 · 도시 · 사회</text>
      {items.map((it, i) => {
        const p = pts[i]
        return (
          <g key={it.title}>
            <circle cx={p.x} cy={p.y} r="30" fill="#0b0b12" stroke={it.color} strokeWidth="2">
              <animate attributeName="stroke-opacity" values="1;0.4;1" dur="3s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
            </circle>
            <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill={it.color}>{it.title}</text>
            <text x={p.x} y={p.y + (i === 0 ? -40 : 48)} textAnchor="middle" fontSize="11" fill="#9ca3af">{it.en}</text>
          </g>
        )
      })}
    </svg>
  )
}

/** 글로벌 도시 로테이션 */
export function CityRouteSvg() {
  const cities = [
    { x: 80, y: 120, t: "샌프란시스코", c: "#a78bfa", main: true },
    { x: 620, y: 110, t: "도쿄", c: "#38bdf8", main: true },
    { x: 330, y: 70, t: "베를린", c: "#fbbf24" },
    { x: 220, y: 240, t: "부에노스아이레스", c: "#fbbf24" },
    { x: 470, y: 170, t: "하이데라바드", c: "#fbbf24" },
    { x: 580, y: 60, t: "서울", c: "#f472b6" },
    { x: 560, y: 190, t: "타이베이", c: "#fbbf24" },
  ]
  const route = "M80 120 Q350 -10 620 110"
  return (
    <svg viewBox="0 0 720 280" className="h-auto w-full" style={font} role="img" aria-label="샌프란시스코에서 도쿄, 이후 선택 도시로 이어지는 미네르바 도시 로테이션">
      {[...Array(9)].map((_, r) => (
        <line key={r} x1="20" x2="700" y1={20 + r * 30} y2={20 + r * 30} stroke="#ffffff" strokeOpacity="0.03" />
      ))}
      <path d={route} fill="none" stroke="#a78bfa" strokeWidth="2.5" strokeDasharray="6 7">
        <animate attributeName="stroke-dashoffset" from="130" to="0" dur="3s" repeatCount="indefinite" />
      </path>
      <circle r="5" fill="#f5f3ff">
        <animateMotion dur="4s" repeatCount="indefinite" path={route} />
      </circle>
      {cities.slice(2).map((c) => (
        <path key={c.t} d={`M620 110 Q${(620 + c.x) / 2} ${(110 + c.y) / 2 + 40} ${c.x} ${c.y}`} fill="none" stroke={c.c} strokeOpacity="0.3" strokeDasharray="3 5" />
      ))}
      {cities.map((c) => (
        <g key={c.t}>
          {c.main && (
            <circle cx={c.x} cy={c.y} r="10" fill="none" stroke={c.c}>
              <animate attributeName="r" values="10;24" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0" dur="2.4s" repeatCount="indefinite" />
            </circle>
          )}
          <circle cx={c.x} cy={c.y} r={c.main ? 9 : 6} fill={c.c} />
          <text x={c.x} y={c.y + (c.main ? 30 : 22)} textAnchor="middle" fontSize={c.main ? 14 : 12} fontWeight="700" fill={c.c}>{c.t}</text>
        </g>
      ))}
      <text x="80" y="170" textAnchor="middle" fontSize="11" fill="#9ca3af">1학년</text>
      <text x="620" y="160" textAnchor="middle" fontSize="11" fill="#9ca3af">2학년</text>
    </svg>
  )
}

/** 뒤집힌 교실 — 읽기 → 토론 → 피드백, 그리고 수업 시간 사용 비교 */
export function FlippedFlowSvg() {
  return (
    <svg viewBox="0 0 720 290" className="h-auto w-full" style={font} role="img" aria-label="수업 전 읽기, 수업 중 토론, 수업 후 피드백으로 이어지는 흐름과 전통 수업 대비 수업 시간 사용 비교">
      {/* book */}
      <g fill="#0b1220" stroke="#38bdf8" strokeWidth="2" strokeLinejoin="round">
        <path d="M120 50 Q95 40 68 50 V104 Q95 94 120 104 Z" />
        <path d="M120 50 Q145 40 172 50 V104 Q145 94 120 104 Z" />
      </g>
      {[62, 74, 86].map((y) => (
        <g key={y} stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round">
          <path d={`M80 ${y} Q95 ${y - 5} 110 ${y}`} fill="none" />
          <path d={`M130 ${y} Q145 ${y - 5} 160 ${y}`} fill="none" />
        </g>
      ))}
      {/* debate */}
      <g>
        <path d="M296 46 h58 a10 10 0 0 1 10 10 v18 a10 10 0 0 1 -10 10 h-34 l-12 12 v-12 h-12 a10 10 0 0 1 -10 -10 v-18 a10 10 0 0 1 10 -10 Z" fill="#1e1035" stroke="#a78bfa" strokeWidth="2" />
        <path d="M366 68 h58 a10 10 0 0 1 10 10 v18 a10 10 0 0 1 -10 10 h-12 v12 l-12 -12 h-34 a10 10 0 0 1 -10 -10 v-18 a10 10 0 0 1 10 -10 Z" fill="#2a0f2e" stroke="#e879f9" strokeWidth="2" />
        <text x="325" y="71" textAnchor="middle" fontSize="13" fontWeight="800" fill="#c4b5fd">주장</text>
        <text x="395" y="93" textAnchor="middle" fontSize="13" fontWeight="800" fill="#f0abfc">반박</text>
        <path d="M360 34 l4 9 9 2 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -2 Z" fill="#fde047">
          <animate attributeName="opacity" values="0.2;1;0.2" dur="1.8s" repeatCount="indefinite" />
        </path>
      </g>
      {/* rubric */}
      <rect x="562" y="42" width="76" height="72" rx="10" fill="#07140f" stroke="#34d399" strokeWidth="2" />
      <rect x="584" y="36" width="32" height="12" rx="4" fill="#34d399" />
      {[62, 80, 98].map((y, i) => (
        <g key={y}>
          <path d={`M572 ${y} l4 4 7 -8`} fill="none" stroke="#34d399" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="590" y={y - 4} width="38" height="6" rx="3" fill="#34d399" opacity="0.2" />
          <rect x="590" y={y - 4} height="6" rx="3" fill="#34d399">
            <animate attributeName="width" values={`0;${[38, 26, 32][i]}`} dur="1.6s" begin={`${i * 0.3}s`} fill="freeze" />
          </rect>
        </g>
      ))}
      {/* arrows */}
      {[200, 462].map((x) => (
        <g key={x} stroke="#6b7280" strokeWidth="2.5" fill="none">
          <path d={`M${x} 78 h60`} strokeDasharray="5 6">
            <animate attributeName="stroke-dashoffset" from="22" to="0" dur="1s" repeatCount="indefinite" />
          </path>
          <path d={`M${x + 54} 71 l8 7 -8 7`} />
        </g>
      ))}
      {[
        { x: 120, c: "#38bdf8", t: "수업 전 — 읽고 온다", s: "교과서 · 논문 · 케이스" },
        { x: 365, c: "#c4b5fd", t: "수업 중 — 토론한다", s: "주장 · 반박 · 적용" },
        { x: 600, c: "#34d399", t: "수업 후 — 피드백", s: "사고 습관별 루브릭" },
      ].map((l) => (
        <g key={l.x}>
          <text x={l.x} y="142" textAnchor="middle" fontSize="15" fontWeight="800" fill={l.c}>{l.t}</text>
          <text x={l.x} y="162" textAnchor="middle" fontSize="12" fill="#9ca3af">{l.s}</text>
        </g>
      ))}
      {/* time bars */}
      <text x="20" y="214" fontSize="13" fontWeight="700" fill="#9ca3af">전통 수업 90분</text>
      <rect x="140" y="198" width="448" height="24" rx="6" fill="#374151" />
      <rect x="592" y="198" width="108" height="24" rx="6" fill="#4b5563" opacity="0.5" />
      <text x="364" y="215" textAnchor="middle" fontSize="12" fontWeight="700" fill="#d1d5db">교수 강의 80%</text>
      <text x="646" y="215" textAnchor="middle" fontSize="12" fill="#d1d5db">질문 20%</text>
      <text x="20" y="258" fontSize="13" fontWeight="700" fill="#e9d5ff">미네르바 90분</text>
      <defs>
        <linearGradient id="ff-bar" x1="0" x2="1"><stop offset="0" stopColor="#8b5cf6" /><stop offset="1" stopColor="#d946ef" /></linearGradient>
      </defs>
      <rect x="140" y="242" height="24" rx="6" fill="url(#ff-bar)">
        <animate attributeName="width" values="0;560" dur="1.4s" fill="freeze" />
      </rect>
      <text x="420" y="259" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">토론 · 문제 해결 · 적용 100% (강의 0분)</text>
    </svg>
  )
}

/** 빙산 — 보이는 기술과 수면 아래의 6개 렌즈 */
export function IcebergSvg({ items }: { items: { title: string; color: string }[] }) {
  const chips = [
    { x: 110, y: 160 }, { x: 90, y: 205 }, { x: 110, y: 250 },
    { x: 610, y: 160 }, { x: 630, y: 205 }, { x: 610, y: 250 },
  ]
  return (
    <svg viewBox="0 0 720 300" className="h-auto w-full" style={font} role="img" aria-label="수면 위에는 기술만 보이고, 수면 아래에는 여섯 렌즈로 봐야 하는 사람과 사회에 대한 이해가 숨어 있는 빙산">
      <defs>
        <linearGradient id="ice-deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b5cf6" stopOpacity="0.45" /><stop offset="1" stopColor="#8b5cf6" stopOpacity="0.08" /></linearGradient>
      </defs>
      <rect x="0" y="112" width="720" height="188" fill="#38bdf8" opacity="0.04" />
      <polygon points="360,34 404,112 316,112" fill="#e5e7eb" opacity="0.9" />
      <polygon points="300,112 420,112 505,200 435,284 285,284 215,200" fill="url(#ice-deep)" stroke="#a78bfa" strokeOpacity="0.6" strokeWidth="1.5" />
      <path d="M0 112 Q30 104 60 112 T120 112 T180 112 T240 112 T300 112 T360 112 T420 112 T480 112 T540 112 T600 112 T660 112 T720 112 T780 112" fill="none" stroke="#38bdf8" strokeWidth="2" strokeOpacity="0.7">
        <animateTransform attributeName="transform" type="translate" values="0 0;-60 0;0 0" dur="6s" repeatCount="indefinite" />
      </path>
      <path d="M410 70 H450" stroke="#9ca3af" strokeDasharray="3 4" />
      <text x="458" y="66" fontSize="14" fontWeight="800" fill="#e5e7eb">보이는 것 10%</text>
      <text x="458" y="86" fontSize="12" fill="#9ca3af">기술 · 기능 · 성능</text>
      <text x="360" y="186" textAnchor="middle" fontSize="16" fontWeight="800" fill="#f5f3ff">보이지 않는 것 90%</text>
      <text x="360" y="208" textAnchor="middle" fontSize="12" fill="#c4b5fd">사람 · 사회 · 맥락</text>
      <text x="360" y="246" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fda4af">실패는 여기서 시작됩니다</text>
      {items.map((it, i) => {
        const p = chips[i]
        const left = i < 3
        return (
          <g key={it.title}>
            <line x1={p.x + (left ? 44 : -44)} y1={p.y} x2={left ? 250 + i * 12 : 470 - (i - 3) * 12} y2={p.y} stroke={it.color} strokeOpacity="0.45" strokeDasharray="3 5" />
            <rect x={p.x - 44} y={p.y - 16} width="88" height="32" rx="16" fill="#0b0b12" stroke={it.color} strokeWidth="1.6" />
            <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill={it.color}>{it.title} 렌즈</text>
          </g>
        )
      })}
    </svg>
  )
}

/** 학년별 계단 — 교실 안 케이스에서 실제 세계의 문제로 (학년별 학습·과제·산출물·지표까지) */
type YearItem = { tag: string; city: string; title?: string; color: string; learn?: string[]; output?: string }
const strip = (t: string) => t.replace(/==/g, "")

export function YearStairSvg({ items }: { items: YearItem[] }) {
  const W = 212
  const X0 = 96
  const BASE = 520
  const tops = [330, 270, 210, 150]
  const meta = [
    { short: "생각하는 법", source: "교수가 고른 교실 케이스", who: "강의실 · 세미나", realism: "가상 시나리오" },
    { short: "전공의 언어", source: "도시 산업의 실제 사례", who: "산업 리포트 · 현장 방문", realism: "실제 사례 · 정답 있음" },
    { short: "기업 프로젝트", source: "현지 파트너의 진짜 요청", who: "기업 · NGO · 정부", realism: "실제 의뢰 · 정답 없음" },
    { short: "캡스톤", source: "내가 직접 정의한 문제", who: "외부 공개 · 시장", realism: "내 이름으로 공개" },
  ]
  const dims = [
    { k: "낯섦", v: [1, 2, 3, 4] },
    { k: "실제성", v: [1, 2, 3, 4] },
    { k: "자율성", v: [1, 1, 3, 4] },
  ]
  const cx = (i: number) => X0 + i * W + W / 2
  const path = tops.map((t, i) => `${i ? "L" : "M"}${cx(i)} ${t}`).join(" ")
  return (
    <svg viewBox="0 0 980 700" className="h-auto w-full" style={font} role="img" aria-label="1학년 생각하는 법에서 4학년 캡스톤까지, 학년마다 배우는 것·문제 출처·산출물이 달라지며 문제의 실제성이 계단처럼 높아지는 구조">
      <defs>
        <pattern id="ys-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#ffffff" strokeOpacity="0.035" />
        </pattern>
        <linearGradient id="ys-trail" x1="0" x2="1">
          {items.map((it, i) => <stop key={i} offset={i / 3} stopColor={it.color} />)}
        </linearGradient>
        <filter id="ys-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        {items.map((it, i) => (
          <linearGradient key={i} id={`ys-col-${i}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={it.color} stopOpacity="0.22" />
            <stop offset="1" stopColor={it.color} stopOpacity="0.04" />
          </linearGradient>
        ))}
      </defs>
      <rect x="0" y="0" width="980" height="700" fill="url(#ys-grid)" />

      {/* 세로축: 문제의 실제성 */}
      <path d={`M60 ${BASE} V96`} stroke="#6b7280" strokeWidth="1.5" />
      <path d="M54 104 l6 -9 6 9" fill="none" stroke="#6b7280" strokeWidth="1.5" />
      <text x="0" y="0" transform="translate(40 320) rotate(-90)" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9ca3af">문제의 실제성 ↑</text>
      {tops.map((t, i) => (
        <g key={i}>
          <path d={`M60 ${t} H${X0 + i * W}`} stroke={items[i].color} strokeOpacity="0.35" strokeDasharray="2 4" />
          <circle cx="60" cy={t} r="3" fill={items[i].color} />
        </g>
      ))}

      {/* 계단 블록 */}
      {items.map((it, i) => {
        const x = X0 + i * W
        const t = tops[i]
        const m = meta[i]
        const learn = (it.learn ?? []).slice(0, 3).map(strip)
        return (
          <g key={it.tag}>
            {/* 헤더 */}
            <text x={x + W / 2} y={t - 70} textAnchor="middle" fontSize="12" fontWeight="800" fill={it.color}>{it.tag}</text>
            <text x={x + W / 2} y={t - 52} textAnchor="middle" fontSize="10.5" fill="#9ca3af">✈ {it.city}</text>
            <text x={x + W / 2} y={t - 30} textAnchor="middle" fontSize="16" fontWeight="800" fill="#ffffff">{m.short}</text>
            <rect x={x + 24} y={t - 20} width={W - 48} height="15" rx="7.5" fill={it.color} fillOpacity="0.15" />
            <text x={x + W / 2} y={t - 9} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={it.color}>{m.realism}</text>

            {/* 블록 */}
            <rect x={x + 3} y={t} width={W - 6} height={BASE - t} rx="10" fill={`url(#ys-col-${i})`} stroke={it.color} strokeOpacity="0.75" strokeWidth="1.5" />
            <rect x={x + 3} y={t} width={W - 6} height="4" rx="2" fill={it.color} />

            <text x={x + 16} y={t + 24} fontSize="9.5" fontWeight="800" fill={it.color} letterSpacing="0.5">문제 출처</text>
            <text x={x + 16} y={t + 40} fontSize="11.5" fontWeight="700" fill="#f3f4f6">{m.source}</text>
            <text x={x + 16} y={t + 55} fontSize="10" fill="#9ca3af">{m.who}</text>

            <path d={`M${x + 16} ${t + 66} H${x + W - 16}`} stroke="#ffffff" strokeOpacity="0.08" />
            <text x={x + 16} y={t + 82} fontSize="9.5" fontWeight="800" fill={it.color} letterSpacing="0.5">배우는 것</text>
            {learn.map((l, j) => (
              <g key={j}>
                <circle cx={x + 19} cy={t + 94 + j * 15} r="2" fill={it.color} />
                <text x={x + 27} y={t + 98 + j * 15} fontSize="10" fill="#d1d5db">{l.length > 22 ? l.slice(0, 21) + "…" : l}</text>
              </g>
            ))}
          </g>
        )
      })}

      {/* 산출물 바닥 라벨 */}
      {items.map((it, i) => {
        const x = X0 + i * W
        const out = strip(it.output ?? "").split(/[·→]/)[0].trim()
        return (
          <g key={`o${i}`}>
            <rect x={x + 14} y={BASE - 34} width={W - 28} height="22" rx="6" fill="#0b0f19" stroke={it.color} strokeOpacity="0.6" />
            <text x={x + W / 2} y={BASE - 19} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">📄 {out}</text>
          </g>
        )
      })}

      {/* 성장 궤적 */}
      <path d={path} fill="none" stroke="url(#ys-trail)" strokeWidth="6" strokeOpacity="0.35" filter="url(#ys-glow)" />
      <path d={path} fill="none" stroke="url(#ys-trail)" strokeWidth="2" strokeDasharray="5 6">
        <animate attributeName="stroke-dashoffset" from="22" to="0" dur="1.2s" repeatCount="indefinite" />
      </path>
      {tops.map((t, i) => <circle key={i} cx={cx(i)} cy={t} r="4.5" fill="#0b0f19" stroke={items[i].color} strokeWidth="2" />)}
      <circle r="10" fill="#f5f3ff" opacity="0.25" filter="url(#ys-glow)">
        <animateMotion dur="6s" repeatCount="indefinite" path={path} />
      </circle>
      <circle r="5.5" fill="#f5f3ff">
        <animateMotion dur="6s" repeatCount="indefinite" path={path} />
      </circle>

      {/* 가로축 */}
      <path d={`M${X0} ${BASE + 18} H${X0 + 4 * W}`} stroke="#6b7280" strokeWidth="2" />
      <path d={`M${X0 + 4 * W - 6} ${BASE + 11} l8 7 -8 7`} fill="none" stroke="#6b7280" strokeWidth="2" />
      <text x={X0} y={BASE + 36} fontSize="11.5" fill="#9ca3af">교실 안 연습</text>
      <text x={X0 + 4 * W} y={BASE + 36} textAnchor="end" fontSize="11.5" fontWeight="700" fill="#e5e7eb">실제 세계의 문제</text>

      {/* 3가지 지표 */}
      <rect x="20" y={BASE + 52} width="940" height="118" rx="12" fill="#ffffff" fillOpacity="0.025" stroke="#ffffff" strokeOpacity="0.07" />
      {dims.map((d, r) => {
        const y = BASE + 76 + r * 32
        return (
          <g key={d.k}>
            <text x="40" y={y + 9} fontSize="11.5" fontWeight="700" fill="#e5e7eb">{d.k}</text>
            {items.map((it, i) => {
              const x = X0 + i * W + 16
              return (
                <g key={i}>
                  {[0, 1, 2, 3].map((k) => (
                    <rect key={k} x={x + k * 46} y={y} width="40" height="11" rx="3" fill={k < d.v[i] ? it.color : "#ffffff"} fillOpacity={k < d.v[i] ? 0.85 : 0.06} />
                  ))}
                </g>
              )
            })}
          </g>
        )
      })}
    </svg>
  )
}

/** 문제 정의 구간 vs 문제 풀이 구간 */
export function ProblemFunnelSvg() {
  return (
    <svg viewBox="0 0 720 240" className="h-auto w-full" style={font} role="img" aria-label="모호한 현실 문제를 여섯 렌즈로 명확한 문제로 정의하는 구간은 사람이, 정의된 문제를 푸는 구간은 AI가 잘한다는 비교">
      {/* tangled */}
      <path d="M48 95 C52 45 122 55 102 100 C86 134 56 112 78 84 C100 58 144 80 128 112 C116 134 88 128 94 102 C100 80 132 86 120 100" fill="none" stroke="#fb7185" strokeWidth="2.5" strokeLinecap="round">
        <animate attributeName="stroke-opacity" values="1;0.5;1" dur="2.5s" repeatCount="indefinite" />
      </path>
      <text x="60" y="52" fontSize="16" fontWeight="800" fill="#fb7185">?</text>
      <text x="132" y="62" fontSize="13" fontWeight="800" fill="#fb7185">?</text>
      <text x="90" y="150" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fda4af">모호한 현실 문제</text>
      {/* lens hex */}
      <polygon points="260,52 298,74 298,118 260,140 222,118 222,74" fill="#160b1f" stroke="#e879f9" strokeWidth="2" />
      <text x="260" y="93" textAnchor="middle" fontSize="13" fontWeight="800" fill="#f0abfc">6개</text>
      <text x="260" y="110" textAnchor="middle" fontSize="13" fontWeight="800" fill="#f0abfc">렌즈</text>
      {/* defined */}
      <rect x="368" y="70" width="124" height="52" rx="12" fill="#1e1035" stroke="#a78bfa" strokeWidth="2" />
      <text x="430" y="101" textAnchor="middle" fontSize="14" fontWeight="800" fill="#e9d5ff">명확한 문제</text>
      {/* solved */}
      <rect x="566" y="70" width="114" height="52" rx="12" fill="#111827" stroke="#6b7280" strokeWidth="2" />
      <path d="M584 96 l6 6 11 -13" fill="none" stroke="#9ca3af" strokeWidth="2.5" strokeLinecap="round" />
      <text x="638" y="101" textAnchor="middle" fontSize="14" fontWeight="700" fill="#d1d5db">해결안</text>
      {[[150, 208, "#e879f9"], [306, 358, "#a78bfa"], [500, 556, "#6b7280"]].map(([a, b, c]) => (
        <g key={a} stroke={c as string} strokeWidth="2.5" fill="none">
          <path d={`M${a} 96 H${b}`} strokeDasharray="5 6">
            <animate attributeName="stroke-dashoffset" from="22" to="0" dur="1s" repeatCount="indefinite" />
          </path>
          <path d={`M${(b as number) - 7} 89 l8 7 -8 7`} />
        </g>
      ))}
      {/* brackets */}
      <path d="M40 172 v8 H492 v-8" fill="none" stroke="#e879f9" strokeWidth="2" />
      <text x="266" y="203" textAnchor="middle" fontSize="14" fontWeight="800" fill="#f0abfc">사람이 해야 하는 구간 — 문제를 정의한다</text>
      <text x="266" y="223" textAnchor="middle" fontSize="12" fill="#c4b5fd">미네르바가 4년 동안 훈련하는 곳</text>
      <path d="M512 172 v8 H690 v-8" fill="none" stroke="#6b7280" strokeWidth="2" />
      <text x="601" y="203" textAnchor="middle" fontSize="14" fontWeight="700" fill="#9ca3af">AI가 잘하는 구간</text>
      <text x="601" y="223" textAnchor="middle" fontSize="12" fill="#6b7280">정의된 문제를 푼다</text>
    </svg>
  )
}

/** AI 등장 이후 — 지식의 가치와 판단의 가치 교차 */
export function ValueCrossSvg() {
  return (
    <svg viewBox="0 0 720 290" className="h-auto w-full" style={font} role="img" aria-label="생성형 AI 등장 이후 외운 지식의 가치는 내려가고 질문과 판단의 가치는 올라가는 교차 그래프">
      <rect x="362" y="40" width="318" height="200" fill="#d946ef" opacity="0.05" />
      <path d="M80 40 V240 H680" fill="none" stroke="#4b5563" strokeWidth="2" />
      <text x="70" y="48" textAnchor="end" fontSize="12" fill="#9ca3af">가치</text>
      <path d="M362 40 V240" stroke="#fde047" strokeOpacity="0.6" strokeDasharray="4 5" />
      <text x="362" y="28" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fde047">생성형 AI 등장</text>
      <path d="M80 70 C300 80 380 200 680 225" fill="none" stroke="#9ca3af" strokeWidth="3" strokeLinecap="round" />
      <path d="M80 220 C320 215 420 90 680 55" fill="none" stroke="#e879f9" strokeWidth="3.5" strokeLinecap="round" />
      <circle r="5" fill="#f5d0fe">
        <animateMotion dur="4s" repeatCount="indefinite" path="M80 220 C320 215 420 90 680 55" />
      </circle>
      <circle cx="362" cy="146" r="6" fill="#fde047" />
      <circle cx="362" cy="146" r="6" fill="none" stroke="#fde047">
        <animate attributeName="r" values="6;20" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.8;0" dur="2s" repeatCount="indefinite" />
      </circle>
      <text x="96" y="62" fontSize="13" fontWeight="700" fill="#d1d5db">외운 지식의 가치</text>
      <text x="672" y="212" textAnchor="end" fontSize="12" fill="#9ca3af">AI가 대신한다</text>
      <text x="676" y="36" textAnchor="end" fontSize="14" fontWeight="800" fill="#f0abfc">질문 · 판단 · 맥락의 가치</text>
      <text x="220" y="266" textAnchor="middle" fontSize="13" fill="#9ca3af">‘무엇을 아는가’의 시대</text>
      <text x="520" y="266" textAnchor="middle" fontSize="13" fontWeight="800" fill="#f0abfc">‘무엇을 묻는가’의 시대</text>
    </svg>
  )
}

/** 입학 파이프라인 — 점수 필터 대신 사고력·실행력 필터, 준비 전략 → 평가 단계 매핑 */
export function AdmissionPipelineSvg() {
  const stages = [
    { x: 250, t: "온라인 지원", s: "자체 플랫폼 · Common App", c: "#94a3b8" },
    { x: 420, t: "인터랙티브 챌린지", s: "사고력 측정 (Who you are · How you think)", c: "#a78bfa" },
    { x: 590, t: "성취 · 프로젝트", s: "실행력 측정 (What you've done)", c: "#f472b6" },
    { x: 760, t: "합격", s: "연 3개 라운드", c: "#34d399" },
  ]
  const challenge = ["수리", "논리", "독해", "확산적 사고", "서면 소통", "구술 소통"]
  const prep = [
    { t: "지역사회 문제해결 프로젝트", to: 2, c: "#f472b6" },
    { t: "AI 활용 프로젝트 1개", to: 2, c: "#f472b6" },
    { t: "성취 자료 5개 축적", to: 2, c: "#f472b6" },
    { t: "근거 들어 토론하는 습관", to: 1, c: "#a78bfa" },
    { t: "Practice Challenge 연습", to: 1, c: "#a78bfa" },
    { t: "TOEFL 100+ 수준 영어", to: 1, c: "#a78bfa" },
  ]
  const Y = 120
  return (
    <svg viewBox="0 0 900 470" className="h-auto w-full" style={font} role="img" aria-label="점수 대신 사고력과 실행력으로 평가하는 미네르바 입학 파이프라인과, 고등학생 준비 전략이 각 평가 단계로 연결되는 구조">
      <defs>
        <pattern id="ad-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#fff" strokeOpacity="0.035" /></pattern>
        <linearGradient id="ad-pipe" gradientUnits="userSpaceOnUse" x1="250" y1="0" x2="800" y2="0"><stop offset="0" stopColor="#94a3b8" /><stop offset="0.4" stopColor="#a78bfa" /><stop offset="0.7" stopColor="#f472b6" /><stop offset="1" stopColor="#34d399" /></linearGradient>
        <filter id="ad-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" /></filter>
      </defs>
      <rect width="900" height="470" fill="url(#ad-grid)" />

      {/* 기존 필터 — 쓰지 않는 것 */}
      <text x="30" y="34" fontSize="11" fontWeight="800" fill="#f87171" letterSpacing="0.5">보지 않는 것</text>
      {["SAT", "ACT", "TOEFL 점수", "동문 · 기부"].map((t, i) => (
        <g key={t}>
          <rect x="30" y={48 + i * 32} width="150" height="24" rx="6" fill="#ef4444" fillOpacity="0.07" stroke="#ef4444" strokeOpacity="0.35" />
          <text x="105" y={64 + i * 32} textAnchor="middle" fontSize="11" fill="#9ca3af" textDecoration="line-through">{t}</text>
          <path d={`M40 ${52 + i * 32}L170 ${68 + i * 32}`} stroke="#ef4444" strokeOpacity="0.6" />
        </g>
      ))}
      <path d="M190 112 H228" stroke="#4b5563" strokeWidth="1.5" strokeDasharray="3 4" />
      <text x="209" y="104" textAnchor="middle" fontSize="16" fill="#ef4444">✕</text>

      {/* 파이프라인 */}
      <path d={`M250 ${Y} H800`} stroke="url(#ad-pipe)" strokeWidth="8" strokeOpacity="0.3" filter="url(#ad-glow)" />
      <path d={`M250 ${Y} H800`} stroke="url(#ad-pipe)" strokeWidth="2.5" strokeDasharray="6 6">
        <animate attributeName="stroke-dashoffset" from="24" to="0" dur="1s" repeatCount="indefinite" />
      </path>
      <circle r="6" fill="#fff"><animateMotion dur="5s" repeatCount="indefinite" path={`M250 ${Y} H800`} /></circle>
      {stages.map((s, i) => (
        <g key={s.t}>
          <circle cx={s.x + 40} cy={Y} r="22" fill="#0b0f19" stroke={s.c} strokeWidth="2" />
          <text x={s.x + 40} y={Y + 5} textAnchor="middle" fontSize="13" fontWeight="900" fill={s.c}>{i + 1}</text>
          <text x={s.x + 40} y={Y - 52} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">{s.t}</text>
          <text x={s.x + 40} y={Y - 36} textAnchor="middle" fontSize="9.5" fill="#9ca3af">{s.s.length > 24 ? s.s.split(" (")[0] : s.s}</text>
        </g>
      ))}

      {/* 챌린지 세부 6영역 */}
      <rect x="380" y="160" width="160" height="112" rx="10" fill="#a78bfa" fillOpacity="0.07" stroke="#a78bfa" strokeOpacity="0.4" />
      <path d={`M460 ${Y + 22} V160`} stroke="#a78bfa" strokeOpacity="0.5" strokeDasharray="2 3" />
      <text x="392" y="178" fontSize="9.5" fontWeight="800" fill="#c4b5fd">챌린지 6영역</text>
      {challenge.map((t, i) => (
        <g key={t}>
          <rect x={392 + (i % 2) * 72} y={188 + Math.floor(i / 2) * 26} width="66" height="20" rx="5" fill="#0b0f19" stroke="#a78bfa" strokeOpacity="0.5" />
          <text x={425 + (i % 2) * 72} y={202 + Math.floor(i / 2) * 26} textAnchor="middle" fontSize="10" fill="#e9d5ff">{t}</text>
        </g>
      ))}

      {/* 성취 자료 */}
      <rect x="560" y="160" width="140" height="112" rx="10" fill="#f472b6" fillOpacity="0.07" stroke="#f472b6" strokeOpacity="0.4" />
      <path d={`M630 ${Y + 22} V160`} stroke="#f472b6" strokeOpacity="0.5" strokeDasharray="2 3" />
      <text x="572" y="178" fontSize="9.5" fontWeight="800" fill="#f9a8d4">성취 자료 (최대 5개)</text>
      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k}>
          <rect x={574 + k * 24} y={192} width="18" height="24" rx="2" fill="#0b0f19" stroke="#f472b6" strokeOpacity="0.7" />
          <path d={`M${578 + k * 24} 200h10M${578 + k * 24} 205h10M${578 + k * 24} 210h6`} stroke="#f472b6" strokeOpacity="0.6" />
        </g>
      ))}
      <text x="572" y="238" fontSize="10" fill="#fbcfe8">프로젝트 · 수상 · 창업</text>
      <text x="572" y="254" fontSize="10" fill="#fbcfe8">봉사 · 작품 · 연구</text>

      {/* 라운드 */}
      <rect x="730" y="160" width="140" height="112" rx="10" fill="#34d399" fillOpacity="0.07" stroke="#34d399" strokeOpacity="0.4" />
      <path d={`M800 ${Y + 22} V160`} stroke="#34d399" strokeOpacity="0.5" strokeDasharray="2 3" />
      <text x="742" y="178" fontSize="9.5" fontWeight="800" fill="#6ee7b7">연 3개 라운드</text>
      {["Early", "Regular 1", "Regular 2"].map((t, i) => (
        <g key={t}>
          <circle cx="752" cy={196 + i * 24} r="5" fill="#34d399" fillOpacity={1 - i * 0.25} />
          <text x="764" y={200 + i * 24} fontSize="10.5" fill="#d1fae5">{t}</text>
        </g>
      ))}
      <text x="742" y="264" fontSize="9.5" fill="#6ee7b7">↻ 같은 해 재도전 가능</text>

      {/* 준비 전략 → 평가 단계 매핑 */}
      <path d="M30 300 H870" stroke="#fff" strokeOpacity="0.08" />
      <text x="30" y="324" fontSize="11" fontWeight="800" fill="#34d399" letterSpacing="0.5">고등학생 준비 전략 → 어느 단계에서 평가되나</text>
      {prep.map((p, i) => {
        const x = 30 + (i % 3) * 280
        const y = 344 + Math.floor(i / 3) * 56
        return (
          <g key={p.t}>
            <rect x={x} y={y} width="262" height="40" rx="8" fill="#0b0f19" stroke={p.c} strokeOpacity="0.45" />
            <text x={x + 14} y={y + 17} fontSize="11.5" fontWeight="700" fill="#f3f4f6">✓ {p.t}</text>
            <text x={x + 14} y={y + 32} fontSize="9.5" fill={p.c}>→ STEP {p.to + 1} {p.to === 1 ? "사고력" : "실행력"}</text>
          </g>
        )
      })}
    </svg>
  )
}

/** 브리지 단계별 커스텀 일러스트 (세미나 · 렌즈 · 도시×기업 · 캡스톤 배포) */
function BridgeArt({ i, x, y, c }: { i: number; x: number; y: number; c: string }) {
  const bg = (
    <>
      <circle cx={x} cy={y} r="50" fill={c} fillOpacity="0.18" style={{ filter: "blur(6px)" }} />
      <circle cx={x} cy={y} r="44" fill="#0b0f19" stroke={c} strokeWidth="1.5" />
      <circle cx={x} cy={y} r="38" fill="none" stroke={c} strokeOpacity="0.25" strokeDasharray="2 4">
        <animateTransform attributeName="transform" type="rotate" from={`0 ${x} ${y}`} to={`${i % 2 ? -360 : 360} ${x} ${y}`} dur="24s" repeatCount="indefinite" />
      </circle>
    </>
  )
  if (i === 0) {
    // 원탁 세미나: 책 + 4명 + 말풍선
    const seats = [[-22, -6], [22, -6], [-14, 16], [14, 16]]
    return (
      <g>
        {bg}
        <ellipse cx={x} cy={y + 4} rx="20" ry="9" fill={c} fillOpacity="0.25" stroke={c} />
        <path d={`M${x - 7} ${y + 1} l7 3 7 -3 v5 l-7 3 -7 -3z`} fill="#fff" fillOpacity="0.85" />
        {seats.map(([dx, dy], k) => (
          <g key={k}>
            <circle cx={x + dx} cy={y + dy - 6} r="4.5" fill="#e9d5ff" />
            <path d={`M${x + dx - 6} ${y + dy + 5} q6 -9 12 0`} fill={c} />
          </g>
        ))}
        <g>
          <rect x={x - 4} y={y - 34} width="24" height="13" rx="6" fill="#fff" />
          <path d={`M${x} ${y - 21} l-2 5 6 -5`} fill="#fff" />
          <circle cx={x + 3} cy={y - 27.5} r="1.4" fill={c}><animate attributeName="opacity" values="1;0.2;1" dur="1.2s" repeatCount="indefinite" /></circle>
          <circle cx={x + 8} cy={y - 27.5} r="1.4" fill={c}><animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" repeatCount="indefinite" /></circle>
          <circle cx={x + 13} cy={y - 27.5} r="1.4" fill={c}><animate attributeName="opacity" values="1;0.2;1" dur="1.2s" begin="0.4s" repeatCount="indefinite" /></circle>
        </g>
      </g>
    )
  }
  if (i === 1) {
    // 돋보기 속 6렌즈 헥사곤
    const hex = Array.from({ length: 6 }, (_, k) => {
      const a = (-90 + k * 60) * (Math.PI / 180)
      return [x - 5 + 13 * Math.cos(a), y - 5 + 13 * Math.sin(a)]
    })
    const cols = ["#60a5fa", "#a78bfa", "#f472b6", "#34d399", "#fbbf24", "#fb923c"]
    return (
      <g>
        {bg}
        <path d={`M${x + 12} ${y + 12} L${x + 27} ${y + 27}`} stroke={c} strokeWidth="6" strokeLinecap="round" />
        <circle cx={x - 5} cy={y - 5} r="21" fill={c} fillOpacity="0.1" stroke="#fff" strokeWidth="2.5" />
        <polygon points={hex.map((p) => p.join(",")).join(" ")} fill="none" stroke="#fff" strokeOpacity="0.35" />
        {hex.map(([hx, hy], k) => (
          <g key={k}>
            <path d={`M${x - 5} ${y - 5}L${hx} ${hy}`} stroke={cols[k]} strokeOpacity="0.5" />
            <circle cx={hx} cy={hy} r="3.2" fill={cols[k]} />
          </g>
        ))}
        <text x={x - 5} y={y - 1.5} textAnchor="middle" fontSize="9" fontWeight="900" fill="#fff">?</text>
      </g>
    )
  }
  if (i === 2) {
    // 도시 스카이라인 + 기업 건물 + 위치 핀 + AI 칩
    const b = [[-28, 18], [-19, 30], [-8, 22], [3, 36], [14, 26], [23, 16]]
    return (
      <g>
        {bg}
        <clipPath id="ba-city"><circle cx={x} cy={y} r="43" /></clipPath>
        <g clipPath="url(#ba-city)">
          {b.map(([dx, h], k) => (
            <g key={k}>
              <rect x={x + dx} y={y + 24 - h} width="9" height={h} fill={k === 3 ? c : "#1e293b"} fillOpacity={k === 3 ? 0.6 : 1} stroke={c} strokeOpacity="0.5" strokeWidth="0.7" />
              {Array.from({ length: Math.floor(h / 7) }, (_, w) => (
                <rect key={w} x={x + dx + 2.5} y={y + 27 - h + w * 7} width="4" height="2.5" fill="#fde68a" fillOpacity={(k + w) % 3 ? 0.7 : 0.15} />
              ))}
            </g>
          ))}
          <rect x={x - 44} y={y + 24} width="88" height="20" fill={c} fillOpacity="0.15" />
        </g>
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" dur="1.6s" repeatCount="indefinite" />
          <path d={`M${x + 7.5} ${y - 30} c-7 0 -9 8 -5 13 l5 7 5 -7 c4 -5 2 -13 -5 -13z`} fill="#f87171" />
          <circle cx={x + 7.5} cy={y - 24} r="2.5" fill="#fff" />
        </g>
        <rect x={x - 32} y={y - 28} width="18" height="14" rx="3" fill="#0b0f19" stroke={c} />
        <text x={x - 23} y={y - 18} textAnchor="middle" fontSize="7.5" fontWeight="900" fill={c}>AI</text>
      </g>
    )
  }
  // 캡스톤: 노트북에서 발사되는 로켓 + 실사용자
  return (
    <g>
      {bg}
      <rect x={x - 22} y={y + 4} width="44" height="24" rx="3" fill="#1e293b" stroke={c} />
      <path d={`M${x - 28} ${y + 28} h56 l-4 5 h-48z`} fill={c} fillOpacity="0.6" />
      <path d={`M${x - 16} ${y + 22} l7 -6 6 4 8 -9 9 5`} fill="none" stroke={c} strokeWidth="1.5" />
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 2;0 -4;0 2" dur="1.4s" repeatCount="indefinite" />
        <path d={`M${x} ${y - 34} c6 6 7 16 4 24 h-8 c-3 -8 -2 -18 4 -24z`} fill="#fff" />
        <circle cx={x} cy={y - 22} r="2.5" fill={c} />
        <path d={`M${x - 4} ${y - 14} l-5 5 4 0z M${x + 4} ${y - 14} l5 5 -4 0z`} fill={c} />
        <path d={`M${x - 3} ${y - 9} q3 9 6 0`} fill="#fbbf24"><animate attributeName="opacity" values="1;0.4;1" dur="0.3s" repeatCount="indefinite" /></path>
      </g>
      {[-30, 30].map((dx, k) => (
        <g key={k}>
          <circle cx={x + dx} cy={y - 8} r="4" fill="#d1fae5" />
          <path d={`M${x + dx - 5} ${y + 3} q5 -8 10 0`} fill={c} />
          <text x={x + dx} y={y - 15} textAnchor="middle" fontSize="7" fill="#fbbf24">★</text>
        </g>
      ))}
    </g>
  )
}

/** 미네르바 4년 ↔ AI Maker Lab 프로젝트 — 두 트랙이 같은 구조로 맞물리는 다리 */
export function MinervaBridgeSvg({ mapping }: { mapping: { mv: string; ours: string; color: string }[] }) {
  const xs = [200, 372, 544, 716]
  const skills = ["읽기·토론", "문제 재정의", "현장 과제", "배포·공개"]
  return (
    <svg viewBox="0 0 900 400" className="h-auto w-full" style={font} role="img" aria-label="미네르바 대학 4년 과정과 AI Maker Lab 프로젝트 과정이 4단계로 대응하며, 결과물이 입학 성취 자료로 이어지는 구조">
      <defs>
        <pattern id="mb-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#fff" strokeOpacity="0.035" /></pattern>
        <linearGradient id="mb-track" gradientUnits="userSpaceOnUse" x1="112" y1="0" x2="800" y2="0">{mapping.map((m, i) => <stop key={i} offset={i / 3} stopColor={m.color} />)}</linearGradient>
        <filter id="mb-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" /></filter>
      </defs>
      <rect width="900" height="400" fill="url(#mb-grid)" />

      {/* 트랙 라벨 */}
      <rect x="16" y="52" width="92" height="40" rx="8" fill="#a78bfa" fillOpacity="0.12" stroke="#a78bfa" strokeOpacity="0.5" />
      <text x="62" y="70" textAnchor="middle" fontSize="11" fontWeight="800" fill="#e9d5ff">Minerva</text>
      <text x="62" y="84" textAnchor="middle" fontSize="9" fill="#a78bfa">대학 4년</text>
      <rect x="16" y="282" width="92" height="40" rx="8" fill="#34d399" fillOpacity="0.12" stroke="#34d399" strokeOpacity="0.5" />
      <text x="62" y="300" textAnchor="middle" fontSize="11" fontWeight="800" fill="#d1fae5">AI Maker Lab</text>
      <text x="62" y="314" textAnchor="middle" fontSize="9" fill="#34d399">고교 시절 미리</text>

      {[72, 302].map((y, r) => (
        <g key={y}>
          <path d={`M112 ${y} H800`} stroke="url(#mb-track)" strokeWidth="8" strokeOpacity="0.25" filter="url(#mb-glow)" />
          <path d={`M112 ${y} H800`} stroke="url(#mb-track)" strokeWidth="2" strokeDasharray="6 6">
            <animate attributeName="stroke-dashoffset" from={r ? "0" : "24"} to={r ? "24" : "0"} dur="1.2s" repeatCount="indefinite" />
          </path>
        </g>
      ))}

      {mapping.map((m, i) => {
        const x = xs[i]
        return (
          <g key={m.mv}>
            {/* 상단 노드 */}
            <rect x={x - 80} y="44" width="160" height="56" rx="10" fill="#0b0f19" stroke={m.color} strokeWidth="1.5" />
            <text x={x} y="66" textAnchor="middle" fontSize="9" fontWeight="800" fill={m.color}>{i + 1}학년 방식</text>
            <text x={x} y="85" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">{m.mv}</text>
            {/* 다리 */}
            <path d={`M${x} 100 V274`} stroke={m.color} strokeOpacity="0.35" strokeWidth="14" />
            <path d={`M${x} 100 V274`} stroke={m.color} strokeWidth="1.5" strokeDasharray="3 5">
              <animate attributeName="stroke-dashoffset" from="16" to="0" dur="0.9s" repeatCount="indefinite" />
            </path>
            <circle r="4" fill="#fff"><animateMotion dur={`${2 + i * 0.3}s`} repeatCount="indefinite" path={`M${x} 104 V270`} /></circle>
            {/* 일러스트 + 역량 배지 */}
            <BridgeArt i={i} x={x} y={168} c={m.color} />
            <rect x={x - 44} y="226" width="88" height="22" rx="11" fill="#0b0f19" stroke={m.color} strokeOpacity="0.8" />
            <text x={x} y="241" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={m.color}>{skills[i]}</text>
            {/* 하단 노드 */}
            <rect x={x - 84} y="274" width="168" height="56" rx="10" fill={m.color} fillOpacity="0.1" stroke={m.color} strokeWidth="1.5" />
            <text x={x} y="296" textAnchor="middle" fontSize="9" fontWeight="800" fill={m.color}>STEP {i + 1} · 우리 수업</text>
            <text x={x} y="315" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">{m.ours}</text>
          </g>
        )
      })}

      {/* 결과물 → 입학 */}
      <path d="M804 302 C850 302 850 230 850 200" fill="none" stroke="#34d399" strokeWidth="1.5" />
      <path d="M804 72 C850 72 850 140 850 160" fill="none" stroke="#a78bfa" strokeWidth="1.5" />
      <rect x="810" y="160" width="84" height="40" rx="8" fill="#fbbf24" fillOpacity="0.15" stroke="#fbbf24" />
      <text x="852" y="177" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fde68a">포트폴리오</text>
      <text x="852" y="191" textAnchor="middle" fontSize="9" fill="#fbbf24">= 성취 자료</text>

      <text x="450" y="368" textAnchor="middle" fontSize="11" fill="#9ca3af">같은 4단계를 먼저 걸어 보면 — 입학 시 “무엇을 해냈는가”에 결과물로 답할 수 있습니다</text>
    </svg>
  )
}
