/** 마이스터고 · 특성화고 페이지 SVG */

const HERO_PATH = "M50 250 C 150 250, 170 170, 250 170 S 360 230, 440 200 S 560 110, 640 120 S 760 70, 800 60"

/** 히어로 — 중학교 → 마이스터고 → 취업 → 재직자 전형 로드맵 일러스트 */
export function MeisterHeroSvg() {
  const stations = [
    { x: 110, y: 240, age: "14–16세", label: "중학교", sub: "방학 × 5 · 탐색", c: "#a78bfa", icon: "school" },
    { x: 300, y: 190, age: "17–19세", label: "마이스터고 · 특성화고", sub: "작품 · 자격증 · 실습", c: "#38bdf8", icon: "gear" },
    { x: 520, y: 160, age: "20세", label: "스무 살 취업", sub: "경력 시작", c: "#34d399", icon: "brief" },
    { x: 730, y: 82, age: "22세+", label: "재직자 전형", sub: "왜 배우는지 아는 공부", c: "#fbbf24", icon: "cap" },
  ] as const
  const badges = [
    { x: 205, y: 120, t: "진로 탐색", c: "#a78bfa" },
    { x: 395, y: 105, t: "자격증 3+", c: "#38bdf8" },
    { x: 420, y: 278, t: "포트폴리오", c: "#38bdf8" },
    { x: 615, y: 222, t: "채용 약정", c: "#34d399" },
    { x: 650, y: 40, t: "학비 지원", c: "#fbbf24" },
  ]
  const Icon = ({ kind, c }: { kind: string; c: string }) => {
    switch (kind) {
      case "school":
        return <g stroke={c} strokeWidth="2" fill="none" strokeLinejoin="round"><path d="M-12 8 V-2 L0 -10 L12 -2 V8 Z" /><rect x="-3" y="1" width="6" height="7" /><path d="M0 -10 V-16 L6 -14 L0 -12" /></g>
      case "gear":
        return <g stroke={c} strokeWidth="2" fill="none"><circle r="5" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <line key={a} x1="0" y1="-8" x2="0" y2="-12" transform={`rotate(${a})`} strokeLinecap="round" />)}<circle r="8.5" strokeDasharray="0" opacity="0.5" /></g>
      case "brief":
        return <g stroke={c} strokeWidth="2" fill="none" strokeLinejoin="round"><rect x="-11" y="-6" width="22" height="15" rx="2" /><path d="M-4 -6 V-10 H4 V-6 M-11 1 H11" /></g>
      default:
        return <g stroke={c} strokeWidth="2" fill="none" strokeLinejoin="round"><path d="M-13 -3 L0 -10 L13 -3 L0 4 Z" /><path d="M-7 0 V7 C -3 11, 3 11, 7 7 V0 M13 -3 V6" /></g>
    }
  }
  return (
    <svg viewBox="0 0 840 320" className="h-auto w-full" role="img" aria-label="중학교 방학에서 마이스터고·특성화고, 스무 살 취업, 재직자 전형 진학으로 이어지는 성장 로드맵">
      <defs>
        <linearGradient id="mh-road" x1="0" x2="1"><stop offset="0" stopColor="#a78bfa" /><stop offset="0.4" stopColor="#38bdf8" /><stop offset="0.7" stopColor="#34d399" /><stop offset="1" stopColor="#fbbf24" /></linearGradient>
        <radialGradient id="mh-glow"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="1" stopColor="#38bdf8" stopOpacity="0" /></radialGradient>
        <pattern id="mh-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0 H0 V28" fill="none" stroke="#ffffff" strokeOpacity="0.04" /></pattern>
        <filter id="mh-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>
      <rect width="840" height="320" fill="url(#mh-grid)" />

      {/* 성장 곡선 영역 */}
      <path d={`${HERO_PATH} V300 H50 Z`} fill="url(#mh-road)" opacity="0.06" />
      <path d={HERO_PATH} fill="none" stroke="url(#mh-road)" strokeWidth="14" opacity="0.15" filter="url(#mh-blur)" />
      <path d={HERO_PATH} fill="none" stroke="#1f2937" strokeWidth="10" strokeLinecap="round" />
      <path d={HERO_PATH} fill="none" stroke="url(#mh-road)" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 7">
        <animate attributeName="stroke-dashoffset" from="34" to="0" dur="1.6s" repeatCount="indefinite" />
      </path>

      {/* 이동하는 빛 */}
      <circle r="10" fill="url(#mh-glow)">
        <animateMotion dur="7s" repeatCount="indefinite" path={HERO_PATH} />
      </circle>

      {/* 나이 눈금 */}
      <line x1="40" y1="300" x2="810" y2="300" stroke="#374151" />
      {stations.map((s) => (
        <g key={s.age}>
          <line x1={s.x} y1={s.y + 24} x2={s.x} y2="300" stroke={s.c} strokeOpacity="0.35" strokeDasharray="2 4" />
          <text x={s.x} y="314" textAnchor="middle" fontSize="10" fill="#6b7280">{s.age}</text>
        </g>
      ))}

      {/* 성과 배지 */}
      {badges.map((b) => (
        <g key={b.t} transform={`translate(${b.x} ${b.y})`}>
          <rect x="-36" y="-11" width="72" height="22" rx="11" fill="#030712" stroke={b.c} strokeOpacity="0.5" />
          <circle cx="-25" cy="0" r="3" fill={b.c} />
          <text x="4" y="4" textAnchor="middle" fontSize="10.5" fill="#d1d5db">{b.t}</text>
        </g>
      ))}

      {/* 정거장 */}
      {stations.map((s, i) => {
        const above = i % 2 === 1 || i === 3
        const ty = above ? s.y - 52 : s.y + 50
        return (
          <g key={s.label}>
            <circle cx={s.x} cy={s.y} r="34" fill={s.c} opacity="0.12">
              <animate attributeName="r" values="28;38;28" dur="3s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.2;0;0.2" dur="3s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
            </circle>
            <circle cx={s.x} cy={s.y} r="24" fill="#030712" stroke={s.c} strokeWidth="3" />
            <g transform={`translate(${s.x} ${s.y + 2})`}><Icon kind={s.icon} c={s.c} /></g>
            <circle cx={s.x + 18} cy={s.y - 18} r="9" fill={s.c} />
            <text x={s.x + 18} y={s.y - 14.5} textAnchor="middle" fontSize="10" fontWeight="800" fill="#030712">{i + 1}</text>
            <text x={s.x} y={ty} textAnchor="middle" fontSize="14" fontWeight="700" fill="#f3f4f6">{s.label}</text>
            <text x={s.x} y={ty + 17} textAnchor="middle" fontSize="11" fill={s.c}>{s.sub}</text>
          </g>
        )
      })}

      {/* 중3 가을 원서 마커 */}
      <g transform="translate(200 182)">
        <path d="M0 0 V-34" stroke="#f472b6" strokeWidth="2" />
        <path d="M0 -34 L22 -28 L0 -22 Z" fill="#f472b6" />
        <text x="4" y="14" fontSize="10.5" fontWeight="700" fill="#f472b6">중3 가을 · 원서</text>
      </g>
    </svg>
  )
}

export function VacationTimelineSvg({ items }: { items: { when: string; emoji: string; goal: string; output?: string }[] }) {
  const W = 900, H = 470, x0 = 90, step = (W - 180) / (items.length - 1)
  const pos = items.map((_, i) => ({ x: x0 + step * i, y: 330 - i * 40 }))
  const applyX = x0 + step * 4.5
  const phases = [
    { t: "따라 만들기 · 문제 찾기", from: 0, to: 1, c: "#a78bfa" },
    { t: "팀 작품 · 대표작", from: 2, to: 3, c: "#38bdf8" },
    { t: "포트폴리오 · 다음 프로젝트", from: 4, to: 5, c: "#34d399" },
  ]
  const wrap = (s: string, n = 12) => {
    if (s.length <= n) return [s]
    const cut = s.lastIndexOf(" ", n) > 4 ? s.lastIndexOf(" ", n) : n
    const rest = s.slice(cut).trim()
    return [s.slice(0, cut).trim(), rest.length > n ? rest.slice(0, n - 1) + "…" : rest]
  }
  const curve = pos.map((p, i) => (i === 0 ? `M${p.x} ${p.y}` : `C ${pos[i - 1].x + step / 2} ${pos[i - 1].y}, ${p.x - step / 2} ${p.y}, ${p.x} ${p.y}`)).join(" ")
  const Sun = ({ c }: { c: string }) => (
    <g stroke={c} strokeWidth="1.8" fill="none" strokeLinecap="round"><circle r="5" fill={c} fillOpacity="0.3" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <line key={a} y1="-8" y2="-11" transform={`rotate(${a})`} />)}</g>
  )
  const Snow = ({ c }: { c: string }) => (
    <g stroke={c} strokeWidth="1.8" strokeLinecap="round">{[0, 60, 120].map((a) => <g key={a} transform={`rotate(${a})`}><line y1="-11" y2="11" /><path d="M-3 -8 L0 -5 L3 -8 M-3 8 L0 5 L3 8" fill="none" /></g>)}</g>
  )
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="중1 여름부터 중3 겨울까지 방학 여섯 번 — 원서 전 다섯 번의 방학으로 실력을 계단처럼 쌓는 로드맵">
      <defs>
        <linearGradient id="vt-path" x1="0" x2="1"><stop offset="0" stopColor="#a78bfa" /><stop offset="0.5" stopColor="#38bdf8" /><stop offset="0.8" stopColor="#34d399" /><stop offset="1" stopColor="#6b7280" /></linearGradient>
        <linearGradient id="vt-area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#38bdf8" stopOpacity="0.18" /><stop offset="1" stopColor="#38bdf8" stopOpacity="0" /></linearGradient>
      </defs>

      {/* 학년 띠 */}
      {["중1", "중2", "중3"].map((g, i) => {
        const a = x0 + step * (i * 2) - step / 2, b = a + step * 2
        return (
          <g key={g}>
            <rect x={a} y="20" width={step * 2} height={H - 60} fill={i % 2 ? "#ffffff05" : "transparent"} />
            <text x={(a + b) / 2} y="40" textAnchor="middle" fontSize="13" fontWeight="800" fill="#4b5563" letterSpacing="2">{g}</text>
          </g>
        )
      })}

      {/* 성장 곡선 */}
      <path d={`${curve} V380 H${x0} Z`} fill="url(#vt-area)" />
      <path d={curve} fill="none" stroke="url(#vt-path)" strokeWidth="4" strokeLinecap="round" />
      <path d={curve} fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="2 14">
        <animate attributeName="stroke-dashoffset" from="32" to="0" dur="1.5s" repeatCount="indefinite" />
      </path>

      {/* 원서 마커 */}
      <line x1={applyX} y1="60" x2={applyX} y2="392" stroke="#f472b6" strokeWidth="2" strokeDasharray="5 4" />
      <rect x={applyX - 58} y="56" width="116" height="26" rx="13" fill="#f472b6" />
      <text x={applyX} y="73" textAnchor="middle" fontSize="12" fontWeight="800" fill="#030712">중3 가을 · 원서</text>

      {/* 방학 노드 */}
      {pos.map((p, i) => {
        const it = items[i]
        const summer = it.when.includes("여름")
        const c = summer ? "#fbbf24" : "#38bdf8"
        const after = i === items.length - 1
        const lines = wrap(it.goal)
        const by = p.y - 118
        return (
          <g key={it.when} opacity={after ? 0.75 : 1}>
            <line x1={p.x} y1={by + 76} x2={p.x} y2={p.y - 12} stroke={c} strokeOpacity="0.5" strokeDasharray="2 3" />
            <rect x={p.x - 62} y={by} width="124" height="76" rx="12" fill="#0b0f1a" stroke={c} strokeOpacity={after ? 0.35 : 0.7} strokeDasharray={after ? "4 3" : undefined} />
            <g transform={`translate(${p.x - 44} ${by + 18})`}>{summer ? <Sun c={c} /> : <Snow c={c} />}</g>
            <text x={p.x - 28} y={by + 23} fontSize="12.5" fontWeight="800" fill={c}>{it.when}</text>
            <text x={p.x + 52} y={by + 23} textAnchor="end" fontSize="10" fontWeight="700" fill="#6b7280">{after ? "합격 후" : `#${i + 1}`}</text>
            {lines.map((l, k) => <text key={k} x={p.x} y={by + 44 + k * 15} textAnchor="middle" fontSize="10.5" fill="#e5e7eb">{l}</text>)}
            <circle cx={p.x} cy={p.y} r="13" fill={c} opacity="0.18" />
            <circle cx={p.x} cy={p.y} r="8" fill={c} stroke="#030712" strokeWidth="2" />
            {/* 결과물 누적 막대 */}
            {it.output && (
              <g transform={`translate(${p.x} 400)`}>
                <rect x="-60" y="-2" width="120" height="6" rx="3" fill="#1f2937" />
                <rect x="-60" y="-2" width={(120 * (i + 1)) / items.length} height="6" rx="3" fill={c} />
                <text y="20" textAnchor="middle" fontSize="9.5" fill="#9ca3af">→ {it.output.length > 13 ? it.output.slice(0, 12) + "…" : it.output}</text>
              </g>
            )}
          </g>
        )
      })}

      {/* 단계 라벨 */}
      {phases.map((ph) => {
        const a = pos[ph.from].x - 50, b = pos[ph.to].x + 50
        return (
          <g key={ph.t}>
            <path d={`M${a} 436 V442 H${b} V436`} fill="none" stroke={ph.c} strokeOpacity="0.6" />
            <text x={(a + b) / 2} y="460" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={ph.c}>{ph.t}</text>
          </g>
        )
      })}
      <text x={W - 20} y="392" textAnchor="end" fontSize="9.5" fill="#6b7280">막대 = 쌓인 프로젝트</text>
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

/** 01 · 인식 전환 — 막다른 길(예전) → 계단처럼 쌓이는 실력(지금) */
export function PerceptionShiftSvg() {
  const steps = [
    { label: "입학", sub: "분야 선택", c: "#a78bfa" },
    { label: "실습 · 자격증", sub: "작품 쌓기", c: "#38bdf8" },
    { label: "스무 살 취업", sub: "경력 시작", c: "#34d399" },
    { label: "재직자 전형", sub: "다시 배움", c: "#fbbf24" },
  ]
  return (
    <svg viewBox="0 0 840 260" className="h-auto w-full" role="img" aria-label="예전에는 막다른 길로 여겨졌지만, 지금은 입학·실습·취업·재직자 전형으로 계단처럼 실력을 쌓는 길">
      <defs>
        <linearGradient id="ps-up" x1="0" x2="1" y1="1" y2="0">
          <stop offset="0" stopColor="#a78bfa" /><stop offset="0.5" stopColor="#38bdf8" /><stop offset="1" stopColor="#fbbf24" />
        </linearGradient>
        <marker id="ps-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#34d399" />
        </marker>
      </defs>

      {/* 예전: 막다른 길 */}
      <text x="150" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="#9ca3af">예전의 인식</text>
      <path d="M40 190 H220" stroke="#4b5563" strokeWidth="6" strokeLinecap="round" strokeDasharray="14 8" />
      <g transform="translate(236 150)">
        <rect x="0" y="0" width="16" height="60" rx="3" fill="#1f2937" stroke="#f43f5e" strokeWidth="2" />
        <path d="M-12 14 L28 4 M-12 34 L28 24" stroke="#f43f5e" strokeWidth="5" strokeLinecap="round" />
      </g>
      <text x="130" y="224" textAnchor="middle" fontSize="12" fill="#6b7280">성적순 · 대학 포기 · 되돌릴 수 없음</text>
      <g transform="translate(130 120)" opacity="0.8">
        <circle r="26" fill="none" stroke="#4b5563" strokeWidth="2" />
        <text y="8" textAnchor="middle" fontSize="22" fill="#6b7280">?</text>
      </g>

      {/* 전환 화살표 */}
      <path d="M290 150 C 320 110, 340 110, 370 140" fill="none" stroke="#34d399" strokeWidth="3" markerEnd="url(#ps-arrow)" />
      <text x="330" y="100" textAnchor="middle" fontSize="12" fontWeight="700" fill="#34d399">AI 시대</text>

      {/* 지금: 계단 */}
      <text x="600" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="#34d399">지금의 현실</text>
      {steps.map((s, i) => {
        const x = 390 + i * 108, h = 44 + i * 36, y = 220 - h
        return (
          <g key={s.label}>
            <rect x={x} y={y} width="100" height={h} rx="10" fill={`${s.c}22`} stroke={s.c} strokeWidth="2" />
            <text x={x + 50} y={y + 22} textAnchor="middle" fontSize="13" fontWeight="700" fill="#f3f4f6">{s.label}</text>
            <text x={x + 50} y={y + 38} textAnchor="middle" fontSize="11" fill={s.c}>{s.sub}</text>
          </g>
        )
      })}
      <path d="M400 168 L 508 132 L 616 96 L 724 60 L 800 40" fill="none" stroke="url(#ps-up)" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 8" />
      <circle cx="800" cy="40" r="7" fill="#fbbf24" />
      <line x1="380" y1="222" x2="820" y2="222" stroke="#374151" strokeWidth="2" />
      <text x="600" y="246" textAnchor="middle" fontSize="12" fill="#9ca3af">먼저 실력을 쌓고, 배울 이유가 분명해진 뒤 대학으로</text>
    </svg>
  )
}

/** 01 · 이유 카드 아이콘 */
export function ReasonIconSvg({ kind, color }: { kind: string; color: string }) {
  const g = { stroke: color, strokeWidth: 2, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill={color} opacity="0.1" />
      <circle cx="32" cy="32" r="30" fill="none" stroke={color} strokeOpacity="0.3" strokeDasharray="3 4" />
      {kind === "factory" && (
        <g {...g}>
          <path d="M14 46 V30 L24 36 V30 L34 36 V22 H42 V46 Z" />
          <path d="M38 22 V14 M38 14 c3 -3 6 0 9 -3" />
          <rect x="18" y="39" width="4" height="4" /><rect x="27" y="39" width="4" height="4" /><rect x="36" y="39" width="4" height="4" />
          <path d="M10 46 H54" />
        </g>
      )}
      {kind === "coin" && (
        <g {...g}>
          <ellipse cx="28" cy="40" rx="12" ry="4" /><path d="M16 40 v-6 M40 40 v-6" /><ellipse cx="28" cy="34" rx="12" ry="4" />
          <path d="M16 34 v-6 M40 34 v-6" /><ellipse cx="28" cy="28" rx="12" ry="4" />
          <path d="M42 18 l4 4 8 -9" strokeWidth="2.5" />
        </g>
      )}
      {kind === "cap" && (
        <g {...g}>
          <path d="M12 26 L32 17 L52 26 L32 35 Z" /><path d="M21 30 V40 c6 5 16 5 22 0 V30" /><path d="M52 26 V38" />
          <path d="M12 50 H24 M28 50 H36 M40 50 H52" strokeDasharray="1 0" opacity="0.6" />
        </g>
      )}
      {kind === "folder" && (
        <g {...g}>
          <path d="M12 22 H26 L30 26 H52 V46 H12 Z" />
          <path d="M20 34 l4 4 8 -8" /><path d="M38 34 h8 M38 39 h6" />
          <circle cx="46" cy="16" r="3" fill={color} stroke="none" />
        </g>
      )}
    </svg>
  )
}

/** 01 · 동아리 프로젝트 사이클 */
export function ClubProjectSvg() {
  const steps = [
    { t: "문제 발견", s: "생활 속 불편", c: "#a78bfa" },
    { t: "설계", s: "역할 · 회로 · 코드", c: "#38bdf8" },
    { t: "제작 · 테스트", s: "실패하고 고치기", c: "#34d399" },
    { t: "대회 · 전시", s: "외부 평가", c: "#fbbf24" },
    { t: "포트폴리오", s: "면접 시연", c: "#f472b6" },
  ]
  const cx = 200, cy = 150, R = 105
  const pts = steps.map((_, i) => {
    const a = (-90 + i * 72) * (Math.PI / 180)
    return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) }
  })
  return (
    <svg viewBox="0 0 400 300" className="h-auto w-full" role="img" aria-label="동아리 프로젝트 순환: 문제 발견, 설계, 제작·테스트, 대회·전시, 포트폴리오">
      <defs>
        <marker id="cp-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#6b7280" /></marker>
      </defs>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#374151" strokeWidth="2" strokeDasharray="4 6">
        <animateTransform attributeName="transform" type="rotate" from={`0 ${cx} ${cy}`} to={`360 ${cx} ${cy}`} dur="40s" repeatCount="indefinite" />
      </circle>
      {pts.map((p, i) => {
        const q = pts[(i + 1) % pts.length]
        const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2
        const k = 0.18
        return <path key={i} d={`M${p.x} ${p.y} Q ${mx + (mx - cx) * k} ${my + (my - cy) * k} ${q.x} ${q.y}`} fill="none" stroke="#6b7280" strokeWidth="1.5" markerEnd="url(#cp-a)" opacity="0.7" />
      })}
      <circle cx={cx} cy={cy} r="44" fill="#f472b6" opacity="0.08" />
      <circle cx={cx} cy={cy} r="44" fill="none" stroke="#f472b6" strokeWidth="2" />
      <text x={cx} y={cy - 4} textAnchor="middle" fontSize="14" fontWeight="800" fill="#f9a8d4">동아리</text>
      <text x={cx} y={cy + 14} textAnchor="middle" fontSize="12" fill="#f3f4f6">프로젝트</text>
      {steps.map((s, i) => (
        <g key={s.t} transform={`translate(${pts[i].x} ${pts[i].y})`}>
          <rect x="-50" y="-22" width="100" height="44" rx="12" fill="#030712" stroke={s.c} strokeWidth="2" />
          <text y="-3" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#f3f4f6">{s.t}</text>
          <text y="13" textAnchor="middle" fontSize="10" fill={s.c}>{s.s}</text>
        </g>
      ))}
    </svg>
  )
}

/** 05 · 고등학교 3년 프로젝트 성장 — 규모가 커지며 포트폴리오로 모임 */
export function HighSchoolProjectSvg() {
  const yrs = [
    { y: "고1", t: "기초 프로젝트", s: "동아리 · 2~3명", size: 46, c: "#a78bfa", tags: ["기능사", "협업"] },
    { y: "고2", t: "실전 프로젝트", s: "팀 · 대회 출품", size: 64, c: "#38bdf8", tags: ["공모전", "개선 기록"] },
    { y: "고3", t: "기업 연계 프로젝트", s: "현장실습 · 실제 과제", size: 82, c: "#34d399", tags: ["기업 과제", "시연 영상"] },
  ]
  return (
    <svg viewBox="0 0 900 260" className="h-auto w-full" role="img" aria-label="고1 기초 프로젝트, 고2 실전 프로젝트, 고3 기업 연계 프로젝트가 포트폴리오로 모이는 3년">
      <defs>
        <marker id="hs-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#fbbf24" /></marker>
      </defs>
      <line x1="40" y1="210" x2="650" y2="210" stroke="#374151" strokeWidth="2" />
      {yrs.map((p, i) => {
        const cx = 120 + i * 210, top = 210 - p.size * 1.6
        return (
          <g key={p.y}>
            <rect x={cx - p.size} y={top} width={p.size * 2} height={p.size * 1.6} rx="14" fill={`${p.c}1a`} stroke={p.c} strokeWidth="2" />
            {Array.from({ length: i + 1 }).map((_, k) => (
              <circle key={k} cx={cx - (i * 9) + k * 18} cy={top + 22} r="6" fill={p.c} opacity="0.8" />
            ))}
            <text x={cx} y={top + 50} textAnchor="middle" fontSize="13" fontWeight="800" fill="#f3f4f6">{p.t}</text>
            <text x={cx} y={top + 67} textAnchor="middle" fontSize="10.5" fill={p.c}>{p.s}</text>
            {p.tags.map((tg, k) => (
              <g key={tg} transform={`translate(${cx - 44 + k * 88 - (p.tags.length === 1 ? 0 : 0)} ${Math.min(top + 90, 196)})`}>
                {p.size > 50 && <><rect x="-36" y="-10" width="72" height="20" rx="10" fill="#030712" stroke={p.c} strokeOpacity="0.5" /><text y="4" textAnchor="middle" fontSize="10" fill="#d1d5db">{tg}</text></>}
              </g>
            ))}
            <text x={cx} y="234" textAnchor="middle" fontSize="13" fontWeight="800" fill={p.c}>{p.y}</text>
            {i < 2 && <path d={`M${cx + p.size + 6} ${190} L${cx + 210 - yrs[i + 1].size - 8} 190`} stroke="#4b5563" strokeWidth="2" strokeDasharray="4 4" />}
          </g>
        )
      })}
      <path d="M560 120 C 640 60, 690 60, 720 100" fill="none" stroke="#fbbf24" strokeWidth="2.5" markerEnd="url(#hs-a)" />
      <g transform="translate(780 130)">
        <rect x="-70" y="-60" width="140" height="120" rx="16" fill="#fbbf241a" stroke="#fbbf24" strokeWidth="2" />
        <path d="M-40 -34 H-12 L-6 -28 H40 V14 H-40 Z" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinejoin="round" />
        <path d="M-14 -8 l8 8 16 -16" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />
        <text y="36" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fde68a">포트폴리오</text>
        <text y="52" textAnchor="middle" fontSize="10" fill="#9ca3af">취업 · 진학 면접</text>
      </g>
    </svg>
  )
}
