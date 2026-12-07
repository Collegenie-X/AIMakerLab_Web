/**
 * ‘왜 프로젝트인가’ 메인 페이지의 장면 · 목업 일러스트.
 * 캐릭터와 그림자 · 그라데이션 정의는 바이브 코딩 페이지의 부품을 함께 씁니다.
 */
import { Kid, Robo } from "../vibe-coding/scenes"
import { Defs } from "../vibe-coding/mockups"

const font = { fontFamily: "inherit" }
const mono = { fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }
const BG = "#0b0b12"
const INK = "#1f2937"
const halo = { paintOrder: "stroke" as const }

type Kind = "paper" | "research" | "campaign" | "service" | "product"

/** 결과물 종류별 작은 그림 (중심 원점, 약 72×52) */
function MiniArtifact({ kind, c }: { kind: Kind; c: string }) {
  if (kind === "paper")
    return (
      <g>
        <rect x="-20" y="-26" width="40" height="52" rx="4" fill="#f8fafc" />
        <rect x="-14" y="-19" width="20" height="5" rx="2.5" fill={c} />
        {[0, 1, 2, 3, 4].map((k) => <rect key={k} x="-14" y={-8 + k * 7} width={[28, 24, 28, 18, 26][k]} height="3" rx="1.5" fill="#cbd5e1" />)}
      </g>
    )
  if (kind === "research")
    return (
      <g>
        <path d="M-26 22 V-24 M-26 22 H28" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" fill="none" />
        {[14, 26, 20, 38].map((h, k) => <rect key={k} x={-18 + k * 12} y={20 - h} width="8" height={h} rx="2" fill={c} fillOpacity={0.55 + k * 0.15} />)}
        <path d="M-18 -4 L-6 -16 L6 -10 L24 -26" stroke="#f9fafb" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    )
  if (kind === "campaign")
    return (
      <g>
        <rect x="-16" y="-27" width="32" height="54" rx="7" fill={BG} stroke={c} strokeWidth="2" />
        <rect x="-12" y="-21" width="24" height="34" rx="3" fill={c} fillOpacity="0.3" />
        <path d="M-4 -11 L7 -4 L-4 3 Z" fill="#ffffff" />
        <rect x="-9" y="17" width="18" height="3.5" rx="1.75" fill={c} />
      </g>
    )
  if (kind === "service")
    return (
      <g>
        <rect x="-30" y="-22" width="60" height="44" rx="6" fill={BG} stroke={c} strokeWidth="2" />
        <rect x="-30" y="-22" width="60" height="10" rx="5" fill={c} fillOpacity="0.35" />
        <rect x="-24" y="-6" width="22" height="20" rx="4" fill={c} fillOpacity="0.4" />
        <rect x="3" y="-6" width="21" height="5" rx="2.5" fill="#e5e7eb" fillOpacity="0.8" />
        <rect x="3" y="3" width="15" height="4" rx="2" fill="#6b7280" />
        <rect x="3" y="10" width="21" height="6" rx="3" fill={c} />
      </g>
    )
  return (
    <g>
      <rect x="-28" y="-18" width="56" height="36" rx="5" fill="#064e3b" stroke={c} strokeWidth="2" />
      <rect x="-20" y="-10" width="18" height="18" rx="2" fill="#0b0b12" stroke={c} />
      {[-14, -8].map((x) => <path key={x} d={`M${x} -18 V-24 M${x} 18 V24`} stroke={c} strokeWidth="2" />)}
      <rect x="4" y="-10" width="18" height="9" rx="2" fill="#0b0b12" />
      <circle cx="18" cy="8" r="4" fill="#f87171">
        <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" repeatCount="indefinite" />
      </circle>
      <circle cx="8" cy="8" r="2.5" fill="#fbbf24" />
    </g>
  )
}

/** 히어로 — 하나의 질문에서 다섯 가지 결과물이 태어난다 */
export function WhyHeroSceneSvg() {
  const items: { k: Kind; t: string; c: string; x: number; y: number }[] = [
    { k: "paper", t: "논문", c: "#c084fc", x: 86, y: 196 },
    { k: "research", t: "리서치", c: "#4ade80", x: 200, y: 92 },
    { k: "campaign", t: "캠페인", c: "#fbbf24", x: 360, y: 50 },
    { k: "service", t: "서비스", c: "#818cf8", x: 520, y: 92 },
    { k: "product", t: "제품", c: "#22d3ee", x: 634, y: 196 },
  ]
  return (
    <svg viewBox="0 0 720 360" className="mx-auto h-auto w-full max-w-4xl" style={font} role="img" aria-label="학생과 AI 로봇이 하나의 질문을 들어 올리고, 그 질문에서 논문, 리서치, 캠페인, 서비스, 제품 다섯 가지 결과물이 뻗어 나오는 장면">
      <defs>
        <radialGradient id="wh-orb" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#c4b5fd" />
          <stop offset="1" stopColor="#6d28d9" />
        </radialGradient>
        <radialGradient id="wh-floor" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#8b5cf6" stopOpacity="0.4" />
          <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
        </radialGradient>
        <filter id="wh-glow"><feGaussianBlur stdDeviation="14" /></filter>
      </defs>
      {[[30, 60], [120, 30], [290, 20], [450, 26], [600, 40], [690, 110], [40, 300], [680, 300]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.3" fill="#ffffff">
          <animate attributeName="opacity" values="0.15;0.9;0.15" dur={`${2 + (i % 3)}s`} begin={`${i * 0.3}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <ellipse cx="360" cy="318" rx="250" ry="24" fill="url(#wh-floor)" />

      {items.map((it, i) => (
        <g key={it.k}>
          <path d={`M360 176 Q${(360 + it.x) / 2} ${it.y - 20} ${it.x} ${it.y}`} fill="none" stroke={it.c} strokeWidth="1.6" strokeDasharray="4 6" strokeOpacity="0.7">
            <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.4s" repeatCount="indefinite" />
          </path>
          <g>
            <animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur={`${3 + i * 0.4}s`} repeatCount="indefinite" />
            <rect x={it.x - 50} y={it.y - 40} width="100" height="80" rx="18" fill={BG} stroke={it.c} strokeWidth="1.8" />
            <rect x={it.x - 50} y={it.y - 40} width="100" height="80" rx="18" fill={it.c} fillOpacity="0.07" />
            <g transform={`translate(${it.x} ${it.y - 4}) scale(0.92)`}><MiniArtifact kind={it.k} c={it.c} /></g>
            <rect x={it.x - 28} y={it.y + 30} width="56" height="22" rx="11" fill={it.c} />
            <text x={it.x} y={it.y + 45} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0b0b12">{it.t}</text>
          </g>
        </g>
      ))}

      {/* question orb */}
      <circle cx="360" cy="176" r="46" fill="#8b5cf6" opacity="0.55" filter="url(#wh-glow)" />
      <circle cx="360" cy="176" r="38" fill="url(#wh-orb)" stroke="#f5f3ff" strokeWidth="2">
        <animate attributeName="r" values="36;40;36" dur="3s" repeatCount="indefinite" />
      </circle>
      <text x="360" y="192" textAnchor="middle" fontSize="44" fontWeight="800" fill="#ffffff">?</text>

      <Kid x={300} y={320} s={1.28} arm="cheer" />
      <Robo x={424} y={314} s={1.12} arm="cheer" />
      <text x="360" y="352" textAnchor="middle" fontSize="14" fontWeight="800" fill="#f5f3ff">하나의 질문 → 다섯 가지 결과물</text>
    </svg>
  )
}

/** 06 — 사람은 기획 · 판단, AI 에이전트 팀은 실행 */
export function AgentTeamSceneSvg() {
  const human = ["문제 정의", "기획 · 설계", "프롬프트로 지시", "결과 검증 · 판단"]
  const agents = [
    { t: "코드 작성", x: 440, y: 136, c: "#818cf8" },
    { t: "테스트", x: 612, y: 136, c: "#34d399" },
    { t: "자료 조사", x: 440, y: 276, c: "#fbbf24" },
    { t: "디자인 · 문서", x: 612, y: 276, c: "#f472b6" },
  ]
  const M = { fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }
  const task = (i: number, c: string) => {
    if (i === 0)
      return (
        <g>
          {[0, 1, 2].map((k) => <circle key={k} cx={10 + k * 7} cy="9" r="2.2" fill={["#f87171", "#fbbf24", "#34d399"][k]} />)}
          <text x="146" y="11.5" textAnchor="end" fontSize="7" fill="#9ca3af" style={M}>app.tsx</text>
          {[
            [["function", "#c084fc"], [" save()", "#93c5fd"]],
            [["  const", "#c084fc"], [" db", "#e5e7eb"], [" = ", "#9ca3af"], ["open", "#fbbf24"]],
            [["  return", "#c084fc"], [" db", "#e5e7eb"], [".put()", "#4ade80"]],
            [["}", "#e5e7eb"]],
          ].map((ln, k) => (
            <text key={k} x="10" y={30 + k * 13} fontSize="8.5" style={{ ...M, whiteSpace: "pre" }}>
              <tspan fill="#4b5563">{k + 1} </tspan>
              {ln.map(([t, col], j) => <tspan key={j} fill={col}>{t}</tspan>)}
            </text>
          ))}
          <rect x="44" y="65" width="5" height="9" fill={c}><animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" /></rect>
        </g>
      )
    if (i === 1)
      return (
        <g>
          <text x="10" y="13" fontSize="8" fontWeight="800" fill={c}>테스트 실행</text>
          <text x="146" y="13" textAnchor="end" fontSize="8" fontWeight="800" fill={c}>12 / 12 통과</text>
          {["로그인", "저장 기능", "알림 전송", "모바일 화면"].map((t, k) => (
            <g key={t}>
              <rect x="10" y={21 + k * 14} width="136" height="11" rx="3" fill={c} fillOpacity="0.08" />
              <circle cx="17" cy={26.5 + k * 14} r="4" fill={c} />
              <path d={`M15 ${26.5 + k * 14} l1.6 1.6 3 -3`} stroke="#052e1a" strokeWidth="1.4" fill="none" />
              <text x="26" y={29.5 + k * 14} fontSize="7.5" fill="#d1fae5">{t}</text>
              <text x="142" y={29.5 + k * 14} textAnchor="end" fontSize="7" fill="#6ee7b7" style={M}>PASS</text>
            </g>
          ))}
          <rect x="10" y="78" width="136" height="4" rx="2" fill={c}><animate attributeName="width" values="0;136" dur="2.5s" repeatCount="indefinite" /></rect>
        </g>
      )
    if (i === 2)
      return (
        <g>
          <rect x="10" y="6" width="136" height="16" rx="8" fill="#ffffff" fillOpacity="0.06" stroke={c} strokeOpacity="0.6" />
          <circle cx="20" cy="14" r="3.5" fill="none" stroke={c} strokeWidth="1.4" />
          <path d="M22.5 16.5 l3 3" stroke={c} strokeWidth="1.4" />
          <text x="30" y="17" fontSize="7.5" fill="#fde68a">교실 CO₂ 기준치</text>
          {[0, 1].map((k) => (
            <g key={k}>
              <rect x="10" y={28 + k * 20} width="12" height="15" rx="2" fill={c} fillOpacity="0.3" />
              <rect x="27" y={29 + k * 20} width={[70, 58][k]} height="4" rx="2" fill={c} fillOpacity="0.8" />
              <rect x="27" y={37 + k * 20} width={[54, 64][k]} height="3" rx="1.5" fill="#6b7280" />
            </g>
          ))}
          {[12, 20, 16, 26].map((h, k) => <rect key={k} x={110 + k * 9} y={68 - h} width="6" height={h} rx="1.5" fill={c} fillOpacity={0.5 + k * 0.12} />)}
          <text x="10" y="80" fontSize="7" fill="#9ca3af">논문 3 · 통계 2 · 기사 5</text>
        </g>
      )
    return (
      <g>
        <rect x="10" y="6" width="66" height="76" rx="5" fill="#ffffff" fillOpacity="0.05" stroke={c} strokeOpacity="0.6" />
        <rect x="16" y="12" width="54" height="26" rx="3" fill={c} fillOpacity="0.35" />
        <circle cx="30" cy="25" r="6" fill="#fde68a" />
        <path d="M40 36 l10 -12 l12 14 z" fill={c} />
        <rect x="16" y="44" width="40" height="5" rx="2.5" fill="#f9fafb" fillOpacity="0.8" />
        <rect x="16" y="54" width="30" height="3" rx="1.5" fill="#6b7280" />
        <rect x="16" y="66" width="32" height="10" rx="5" fill={c} />
        <rect x="84" y="6" width="62" height="76" rx="4" fill="#f8fafc" />
        <text x="90" y="18" fontSize="7" fontWeight="800" fill="#be185d">보고서</text>
        {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x="90" y={24 + k * 8} width={[50, 44, 48, 30, 46, 38][k]} height="3" rx="1.5" fill="#cbd5e1" />)}
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 0;-14 6;0 0" dur="3s" repeatCount="indefinite" />
          <path d="M66 60 L74 52 L77 55 L69 63 L65 64 Z" fill={c} stroke="#fff" strokeWidth="0.8" />
        </g>
      </g>
    )
  }
  return (
    <svg viewBox="0 0 720 340" className="h-auto w-full" style={font} role="img" aria-label="왼쪽의 학생이 문제 정의, 기획과 설계, 프롬프트 지시, 결과 검증을 맡고, 오른쪽의 AI 로봇 네 대가 코드 작성, 테스트, 자료 조사, 디자인과 문서를 실행하는 협업 장면">
      <defs>
        <marker id="ag-arrow-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#c4b5fd" /></marker>
        <marker id="ag-arrow-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#34d399" /></marker>
      </defs>
      {/* human */}
      <rect x="16" y="20" width="250" height="300" rx="22" fill="#1e1035" stroke="#c4b5fd" strokeWidth="1.8" />
      <Kid x={70} y={118} s={1.05} arm="point" />
      <text x="116" y="62" fontSize="19" fontWeight="800" fill="#ffffff">사람</text>
      <text x="116" y="82" fontSize="11" fill="#c4b5fd">기획자 · 설계자 · 판단자</text>
      {human.map((h, i) => (
        <g key={h}>
          <rect x="34" y={140 + i * 42} width="214" height="34" rx="10" fill="#2e1065" stroke="#a78bfa" strokeOpacity="0.4" />
          <circle cx="54" cy={157 + i * 42} r="10" fill="#a78bfa" />
          <text x="54" y={161 + i * 42} textAnchor="middle" fontSize="11" fontWeight="800" fill="#0b0b12">{i + 1}</text>
          <text x="74" y={162 + i * 42} fontSize="13" fontWeight="700" fill="#ede9fe">{h}</text>
        </g>
      ))}

      {/* flows */}
      <path d="M270 130 H346" stroke="#c4b5fd" strokeWidth="2.5" markerEnd="url(#ag-arrow-v)" />
      <circle r="4" fill="#f5f3ff"><animateMotion dur="1.6s" repeatCount="indefinite" path="M270 130 H342" /></circle>
      <text x="308" y="120" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#c4b5fd">지시</text>
      <path d="M346 196 H274" stroke="#34d399" strokeWidth="2.5" strokeDasharray="5 5" markerEnd="url(#ag-arrow-g)">
        <animate attributeName="stroke-dashoffset" from="0" to="20" dur="1s" repeatCount="indefinite" />
      </path>
      <text x="310" y="216" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#6ee7b7">결과 · 검증</text>

      {/* agent team */}
      <rect x="352" y="20" width="352" height="300" rx="22" fill="#38bdf8" fillOpacity="0.04" stroke="#38bdf8" strokeOpacity="0.35" strokeDasharray="6 5" />
      <text x="528" y="36" textAnchor="middle" fontSize="11" fontWeight="800" letterSpacing="1.5" fill="#7dd3fc">AI 에이전트 팀 — 실행</text>
      {agents.map((a, i) => (
        <g key={a.t}>
          <rect x={a.x - 78} y={a.y - 90} width="156" height="128" rx="14" fill={BG} stroke={a.c} strokeWidth="1.6" />
          <rect x={a.x - 78} y={a.y - 90} width="156" height="128" rx="14" fill={a.c} fillOpacity="0.05" />
          <g transform={`translate(${a.x - 78} ${a.y - 86})`}>{task(i, a.c)}</g>
          <rect x={a.x - 78} y={a.y + 12} width="156" height="14" rx="0" fill={a.c} fillOpacity="0.9" />
          <rect x={a.x - 78} y={a.y + 12} width="156" height="26" rx="14" fill={a.c} />
          <text x={a.x} y={a.y + 29.5} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0b0b12">{a.t}</text>
        </g>
      ))}
    </svg>
  )
}

function StopIcon({ i, c }: { i: number; c: string }) {
  const s = { fill: "none", stroke: c, strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
  if (i === 0) return <g {...s}><circle cx="-3" cy="-3" r="8.5" fill={c} fillOpacity="0.15" /><path d="M4 4 L12 12" strokeWidth="3.5" /></g>
  if (i === 1) return <g {...s}><path d="M0 -8 C-5 -12, -11 -12, -13 -9 V10 C-11 7, -5 7, 0 11 C5 7, 11 7, 13 10 V-9 C11 -12, 5 -12, 0 -8 Z" fill={c} fillOpacity="0.15" /><path d="M0 -8 V11" /></g>
  if (i === 2) return <g {...s}><rect x="-12" y="-11" width="24" height="22" rx="3" fill={c} fillOpacity="0.15" /><path d="M-12 -3 H12 M-4 -11 V11" strokeWidth="1.6" /></g>
  if (i === 3) return <g {...s}><rect x="-9" y="-9" width="18" height="18" rx="2" fill={c} fillOpacity="0.15" /><path d="M-5 -13 V-9 M5 -13 V-9 M-5 9 V13 M5 9 V13 M-13 -4 H-9 M-13 4 H-9 M9 -4 H13 M9 4 H13" strokeWidth="1.8" /></g>
  if (i === 4) return <g {...s}><circle cx="-6" cy="-5" r="4.5" fill={c} fillOpacity="0.15" /><circle cx="7" cy="-5" r="4.5" fill={c} fillOpacity="0.15" /><path d="M-13 10 q7 -10 13 0 M0 10 q7 -10 13 0" /></g>
  if (i === 5) return <g {...s}><path d="M0 -14 C7 -8, 8 3, 5 9 H-5 C-8 3, -7 -8, 0 -14 Z" fill={c} fillOpacity="0.25" /><circle cx="0" cy="-3" r="2.6" /><path d="M-5 5 L-10 12 L-5 10 M5 5 L10 12 L5 10" /></g>
  return <g {...s}><path d="M-10 -12 H5 L11 -6 V12 H-10 Z" fill={c} fillOpacity="0.15" /><path d="M-5 -3 H6 M-5 3 H6 M-5 8 H2" strokeWidth="1.6" /></g>
}

/** 08 — 7단계 프로젝트 여정 지도 */
export function ProcessJourneySvg({ steps }: { steps: { step: string; title: string; output: string }[] }) {
  const colors = ["#c084fc", "#a78bfa", "#818cf8", "#38bdf8", "#2dd4bf", "#34d399", "#fbbf24"]
  const pts = [[82, 250], [176, 186], [274, 226], [372, 152], [470, 190], [568, 110], [660, 150]]
  // 정거장 사이를 수평 접선 베지어로 이어 길이 그림 밖으로 튀지 않게 한다
  const road = [[16, 276], ...pts].reduce((d, [x, y], i, arr) => {
    if (i === 0) return `M${x} ${y}`
    const [px, py] = arr[i - 1]
    const h = (x - px) / 2
    return `${d} C${px + h} ${py}, ${x - h} ${y}, ${x} ${y}`
  }, "")
  return (
    <svg viewBox="0 0 720 330" className="h-auto w-full" style={font} role="img" aria-label="문제 발견, 리서치, 기획과 설계, 프로토타입, 테스트와 개선, 서비스 출시, 보고서와 발표로 이어지는 7단계 여정. 프로토타입과 테스트 사이는 될 때까지 반복한다">
      <defs>
        <linearGradient id="pj-road" x1="0" x2="1">
          {colors.map((c, i) => <stop key={c} offset={i / (colors.length - 1)} stopColor={c} />)}
        </linearGradient>
        <marker id="pj-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#fde68a" /></marker>
      </defs>
      <path d="M0 330 V298 Q120 256 240 298 T480 284 T720 262 V330 Z" fill="#ffffff" fillOpacity="0.03" />
      <path d={road} fill="none" stroke="#1f2937" strokeWidth="20" strokeLinecap="round" />
      <path d={road} fill="none" stroke="url(#pj-road)" strokeWidth="20" strokeLinecap="round" strokeOpacity="0.22" />
      <path d={road} fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="8 10">
        <animate attributeName="stroke-dashoffset" from="36" to="0" dur="1.6s" repeatCount="indefinite" />
      </path>
      <g>
        <animateMotion dur="13s" repeatCount="indefinite" path={road} />
        <circle r="11" fill="#fde68a" opacity="0.25" />
        <circle r="6" fill="#fde68a" />
      </g>
      {/* iterate loop between prototype and test */}
      <path d={`M${pts[4][0]} ${pts[4][1] - 34} C${pts[4][0]} ${pts[4][1] - 96}, ${pts[3][0]} ${pts[3][1] - 80}, ${pts[3][0]} ${pts[3][1] - 34}`} fill="none" stroke="#fde68a" strokeWidth="1.8" strokeDasharray="5 5" markerEnd="url(#pj-arrow)" />
      <rect x="366" y="52" width="110" height="22" rx="11" fill={BG} stroke="#fde68a" strokeOpacity="0.7" />
      <text x="421" y="67" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fde68a">될 때까지 반복</text>

      <Kid x={28} y={278} s={0.7} arm="wave" />
      {steps.map((st, i) => {
        const [x, y] = pts[i]
        const c = colors[i]
        const launch = i === 5
        return (
          <g key={st.step}>
            {launch && (
              <circle cx={x} cy={y} r="30" fill="none" stroke={c} strokeWidth="2">
                <animate attributeName="r" values="28;40;28" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.8;0;0.8" dur="2s" repeatCount="indefinite" />
              </circle>
            )}
            <circle cx={x} cy={y} r="27" fill={launch ? "#052e1a" : BG} stroke={c} strokeWidth={launch ? 3.5 : 2.5} />
            <g transform={`translate(${x} ${y})`}><StopIcon i={i} c={c} /></g>
            <circle cx={x - 20} cy={y - 20} r="10" fill={c} />
            <text x={x - 20} y={y - 16} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0b0b12">{i + 1}</text>
            <text x={x} y={y + 46} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#f9fafb" stroke={BG} strokeWidth="5" style={halo}>{st.title}</text>
            <text x={x} y={y + 61} textAnchor="middle" fontSize="10" fill={c} stroke={BG} strokeWidth="4" style={halo}>{st.output}</text>
          </g>
        )
      })}
    </svg>
  )
}

type Output = { kind: string; title: string; color: string; output: string }

/** 09 — 하나의 질문에서 나온 다섯 가지 실제 결과물 */
export function FiveOutputsMockSvg({ items }: { items: Output[] }) {
  const id = "fo"
  const W = 172
  const X = (i: number) => 24 + i * 185
  return (
    <svg viewBox="0 0 960 430" className="h-auto w-full" style={font} role="img" aria-label="우리 교실 공기 괜찮을까라는 하나의 탐구 질문에서 소논문, 측정 리포트, 30초 캠페인 영상, 환기 알림 웹 대시보드, 아두이노 이산화탄소 측정기 다섯 가지 결과물이 만들어진 모습">
      <Defs id={id} />
      {/* question */}
      <rect x="290" y="10" width="380" height="54" rx="27" fill={BG} filter={`url(#${id}-soft)`} />
      <rect x="290" y="10" width="380" height="54" rx="27" fill="#8b5cf6" fillOpacity="0.14" stroke={`url(#${id}-brand)`} strokeWidth="2" />
      <text x="480" y="32" textAnchor="middle" fontSize="10.5" fontWeight="800" letterSpacing="1.5" fill="#c4b5fd">하나의 탐구 질문</text>
      <text x="480" y="53" textAnchor="middle" fontSize="16" fontWeight="800" fill="#ffffff">우리 교실 공기, 괜찮을까?</text>
      {items.map((it, i) => {
        const cx = X(i) + W / 2
        return (
          <path key={it.kind} d={`M480 64 C480 92, ${cx} 78, ${cx} 108`} fill="none" stroke={it.color} strokeWidth="1.6" strokeDasharray="4 5" strokeOpacity="0.8">
            <animate attributeName="stroke-dashoffset" from="18" to="0" dur="1.2s" repeatCount="indefinite" />
          </path>
        )
      })}
      {items.map((it, i) => <ellipse key={it.kind} cx={X(i) + W / 2} cy="230" rx="80" ry="90" fill={it.color} opacity="0.13" filter={`url(#${id}-blur)`} />)}

      {/* 1 paper */}
      <g transform={`translate(${X(0)} 112)`}>
        <g transform="rotate(-3 86 115)">
          <rect x="18" y="4" width="136" height="216" rx="6" fill="#f8fafc" filter={`url(#${id}-soft)`} />
          <text x="30" y="26" fontSize="7.5" fontWeight="700" fill="#7c3aed">소논문 · 과학 탐구</text>
          <text x="30" y="44" fontSize="11" fontWeight="800" fill={INK}>교실 CO₂ 농도와</text>
          <text x="30" y="58" fontSize="11" fontWeight="800" fill={INK}>집중도의 관계</text>
          <rect x="30" y="66" width="112" height="1" fill="#cbd5e1" />
          <text x="30" y="80" fontSize="7" fontWeight="800" fill="#64748b">초록</text>
          {[0, 1, 2, 3].map((k) => <rect key={k} x="30" y={86 + k * 8} width={[112, 106, 110, 70][k]} height="3.5" rx="1.75" fill="#cbd5e1" />)}
          <rect x="30" y="124" width="112" height="60" rx="4" fill="#f1f5f9" stroke="#e2e8f0" />
          <path d="M40 176 V132 M40 176 H134" stroke="#94a3b8" />
          {[[52, 142], [62, 150], [74, 148], [86, 158], [98, 160], [110, 168], [122, 166]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="2.6" fill={items[0].color} />)}
          <path d="M46 138 L128 170" stroke="#7c3aed" strokeWidth="1.2" strokeDasharray="3 2" />
          {[0, 1, 2].map((k) => <rect key={k} x="30" y={192 + k * 8} width={[112, 104, 60][k]} height="3.5" rx="1.75" fill="#cbd5e1" />)}
        </g>
      </g>

      {/* 2 research report */}
      <g transform={`translate(${X(1)} 112)`}>
        <rect x="14" y="6" width="144" height="212" rx="10" fill={`url(#${id}-glass)`} filter={`url(#${id}-soft)`} />
        <rect x="14" y="6" width="144" height="212" rx="10" fill="none" stroke={items[1].color} strokeOpacity="0.7" />
        <text x="26" y="28" fontSize="10" fontWeight="800" fill="#f9fafb">측정 리포트</text>
        <text x="146" y="28" textAnchor="end" fontSize="8.5" fill={items[1].color}>2주 · 3개 학급</text>
        <text x="26" y="48" fontSize="8" fill="#9ca3af">평균 CO₂ (ppm)</text>
        {[["1반", 62, 1180], ["2반", 84, 1420], ["3반", 46, 960]].map(([n, h, v], k) => (
          <g key={n as string}>
            <rect x={36 + k * 40} y={132 - (h as number)} width="24" height={h as number} rx="4" fill={items[1].color} fillOpacity={0.5 + k * 0.15} />
            <text x={48 + k * 40} y={126 - (h as number)} textAnchor="middle" fontSize="8" fontWeight="700" fill="#e5e7eb">{v}</text>
            <text x={48 + k * 40} y="144" textAnchor="middle" fontSize="8.5" fill="#9ca3af">{n}</text>
          </g>
        ))}
        <path d="M26 90 H146" stroke="#f87171" strokeDasharray="3 3" />
        <path d="M104 45 H114" stroke="#f87171" strokeDasharray="3 2" />
        <text x="146" y="48" textAnchor="end" fontSize="7.5" fill="#fca5a5">권고 1,000</text>
        <text x="26" y="164" fontSize="8" fill="#9ca3af">시간대별 변화</text>
        <path d="M26 204 L46 196 L66 184 L86 176 L100 200 L120 188 L146 172" fill="none" stroke={items[1].color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="100" cy="200" r="3" fill="#f9fafb" />
        <text x="100" y="212" textAnchor="middle" fontSize="7" fill="#d1d5db">환기</text>
      </g>

      {/* 3 campaign video */}
      <g transform={`translate(${X(2)} 112)`}>
        <rect x="34" y="0" width="104" height="222" rx="20" fill="#05050a" filter={`url(#${id}-soft)`} />
        <rect x="34" y="0" width="104" height="222" rx="20" fill="none" stroke={items[2].color} strokeWidth="1.8" />
        <rect x="40" y="6" width="92" height="210" rx="15" fill="#1c1917" />
        <rect x="40" y="6" width="92" height="210" rx="15" fill={items[2].color} fillOpacity="0.16" />
        {/* window opening */}
        <rect x="58" y="40" width="56" height="70" rx="3" fill="#7dd3fc" fillOpacity="0.35" stroke="#f9fafb" strokeWidth="2" />
        <path d="M86 40 V110 M58 75 H114" stroke="#f9fafb" strokeWidth="2" />
        {[0, 1, 2].map((k) => (
          <path key={k} d={`M118 ${56 + k * 18} q8 -5 16 0`} fill="none" stroke="#f9fafb" strokeWidth="2" strokeLinecap="round">
            <animate attributeName="opacity" values="0;1;0" dur="1.8s" begin={`${k * 0.3}s`} repeatCount="indefinite" />
          </path>
        ))}
        <circle cx="86" cy="140" r="15" fill="#000000" fillOpacity="0.5" stroke="#ffffff" strokeOpacity="0.6" />
        <path d="M82 133 L93 140 L82 147 Z" fill="#ffffff" />
        <rect x="46" y="166" width="80" height="22" rx="6" fill="#000000" fillOpacity="0.7" />
        <text x="86" y="181" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff">쉬는 시간, 창문 열기!</text>
        <rect x="48" y="198" width="76" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.25" />
        <rect x="48" y="198" width="30" height="3" rx="1.5" fill={items[2].color} />
        <text x="124" y="24" textAnchor="end" fontSize="8" fontWeight="700" fill="#ffffff" style={mono}>0:30</text>
      </g>

      {/* 4 service dashboard */}
      <g transform={`translate(${X(3)} 112)`}>
        <rect x="4" y="18" width="164" height="188" rx="10" fill="#0e0e18" filter={`url(#${id}-soft)`} />
        <rect x="4" y="18" width="164" height="188" rx="10" fill="none" stroke={items[3].color} strokeOpacity="0.8" />
        <rect x="4" y="18" width="164" height="18" rx="9" fill={items[3].color} fillOpacity="0.25" />
        {[0, 1, 2].map((k) => <circle key={k} cx={15 + k * 9} cy="27" r="2.6" fill={items[3].color} />)}
        <text x="96" y="30.5" textAnchor="middle" fontSize="7.5" fill="#c7d2fe" style={mono}>air-alert.vercel.app</text>
        <text x="16" y="56" fontSize="8.5" fill="#9ca3af">2학년 3반 · 지금</text>
        <text x="16" y="88" fontSize="28" fontWeight="800" fill="#ffffff">1,240<tspan fontSize="10" fill="#fca5a5"> ppm</tspan></text>
        <rect x="16" y="98" width="140" height="7" rx="3.5" fill="#ffffff" fillOpacity="0.1" />
        <rect x="16" y="98" width="104" height="7" rx="3.5" fill="#f87171" />
        <rect x="16" y="116" width="140" height="28" rx="8" fill="#f87171" fillOpacity="0.16" stroke="#f87171" strokeOpacity="0.7">
          <animate attributeName="fill-opacity" values="0.1;0.3;0.1" dur="1.6s" repeatCount="indefinite" />
        </rect>
        <text x="86" y="134" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fecaca">지금 환기하세요</text>
        <path d="M16 190 L40 180 L62 184 L86 168 L110 172 L134 158 L156 162" fill="none" stroke={items[3].color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="16" y="160" fontSize="7.5" fill="#6b7280">오늘 추이</text>
      </g>

      {/* 5 product */}
      <g transform={`translate(${X(4)} 112)`}>
        <rect x="8" y="40" width="156" height="150" rx="10" fill="#064e3b" filter={`url(#${id}-soft)`} />
        <rect x="8" y="40" width="156" height="150" rx="10" fill="none" stroke={items[4].color} strokeWidth="1.8" />
        {Array.from({ length: 12 }).map((_, k) => <circle key={k} cx={22 + k * 11.6} cy="52" r="2" fill="#fbbf24" />)}
        {Array.from({ length: 12 }).map((_, k) => <circle key={k} cx={22 + k * 11.6} cy="178" r="2" fill="#fbbf24" />)}
        <rect x="24" y="66" width="72" height="40" rx="4" fill="#0b0b12" stroke="#22d3ee" />
        <text x="60" y="82" textAnchor="middle" fontSize="7.5" fill="#67e8f9" style={mono}>CO2</text>
        <text x="60" y="98" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ecfeff" style={mono}>1240</text>
        <rect x="108" y="66" width="40" height="40" rx="4" fill="#e5e7eb" />
        <circle cx="128" cy="86" r="12" fill="#94a3b8" />
        <circle cx="128" cy="86" r="5" fill="#475569" />
        <text x="128" y="118" textAnchor="middle" fontSize="7" fill="#a7f3d0">센서</text>
        <rect x="24" y="122" width="56" height="42" rx="3" fill="#1e293b" />
        <text x="52" y="147" textAnchor="middle" fontSize="8" fontWeight="700" fill="#e2e8f0">Arduino</text>
        <circle cx="104" cy="142" r="7" fill="#f87171">
          <animate attributeName="opacity" values="1;0.25;1" dur="1.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="126" cy="142" r="7" fill="#fbbf24" fillOpacity="0.4" />
        <circle cx="148" cy="142" r="7" fill="#34d399" fillOpacity="0.4" />
        <path d="M80 136 C92 120, 100 112, 108 100 M80 150 C90 160, 96 156, 100 148" fill="none" stroke="#f472b6" strokeWidth="1.6" />
      </g>

      {items.map((it, i) => (
        <g key={it.kind}>
          <rect x={X(i) + W / 2 - 62} y="352" width="124" height="26" rx="13" fill={it.color} />
          <text x={X(i) + W / 2} y="370" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0b0b12">{it.title}</text>
          <text x={X(i) + W / 2} y="400" textAnchor="middle" fontSize="11" fill="#d1d5db">{it.output}</text>
        </g>
      ))}
    </svg>
  )
}

/** 01 — 질문하고, 연결하고, 만든다 (풍부한 장면 버전) */
export function QuestionConnectCreateSceneSvg() {
  const subjects = [
    { t: "과학", c: "#4ade80", a: -90 },
    { t: "수학", c: "#38bdf8", a: -38 },
    { t: "기술", c: "#818cf8", a: 14 },
    { t: "예술", c: "#f472b6", a: 66 },
    { t: "사회", c: "#fbbf24", a: 118 },
    { t: "국어", c: "#fb923c", a: 170 },
    { t: "윤리", c: "#2dd4bf", a: 222 },
  ]
  const CX = 360, CY = 150, R = 86
  const pos = subjects.map((s) => ({ ...s, x: CX + R * Math.cos((s.a * Math.PI) / 180), y: CY + R * Math.sin((s.a * Math.PI) / 180) }))
  const links = [[0, 2], [1, 3], [2, 4], [3, 5], [4, 6], [5, 0], [6, 1], [0, 3], [1, 5]]
  const qs = [
    { t: "왜 교실 공기가 답답할까?", x: 30, y: 40 },
    { t: "어떻게 측정하지?", x: 70, y: 70 },
    { t: "누구에게 도움이 될까?", x: 40, y: 100 },
  ]
  return (
    <svg viewBox="0 0 720 320" className="h-auto w-full" style={font} role="img" aria-label="학생이 여러 질문을 떠올리고, 과학 수학 기술 예술 사회 국어 윤리 일곱 과목이 융합 코어를 중심으로 연결되며, AI 로봇과 함께 실제 사용자가 쓰는 웹 서비스와 앱을 완성하는 세 단계 장면">
      <defs>
        <radialGradient id="qs-core" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#e0f2fe" />
          <stop offset="0.5" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#6d28d9" />
        </radialGradient>
        <radialGradient id="qs-halo-v" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#8b5cf6" stopOpacity="0.45" /><stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="qs-halo-s" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#38bdf8" stopOpacity="0.35" /><stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="qs-halo-g" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#34d399" stopOpacity="0.4" /><stop offset="1" stopColor="#34d399" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="qs-flow" x1="0" x2="1">
          <stop offset="0" stopColor="#a78bfa" /><stop offset="0.5" stopColor="#38bdf8" /><stop offset="1" stopColor="#34d399" />
        </linearGradient>
        <filter id="qs-blur"><feGaussianBlur stdDeviation="8" /></filter>
      </defs>

      {[[20, 14], [200, 22], [300, 8], [470, 20], [560, 10], [700, 30], [690, 200], [250, 250], [520, 260], [14, 210]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.3" fill="#fff">
          <animate attributeName="opacity" values="0.1;0.9;0.1" dur={`${2 + (i % 3)}s`} begin={`${i * 0.3}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <ellipse cx="110" cy="160" rx="120" ry="110" fill="url(#qs-halo-v)" />
      <ellipse cx="360" cy="150" rx="150" ry="130" fill="url(#qs-halo-s)" />
      <ellipse cx="610" cy="160" rx="120" ry="110" fill="url(#qs-halo-g)" />

      {/* flow river */}
      <path d="M120 150 C200 110, 240 190, 290 150 M430 150 C480 110, 520 190, 560 150" fill="none" stroke="url(#qs-flow)" strokeWidth="10" strokeOpacity="0.12" strokeLinecap="round" />
      {[0, 1, 2].map((k) => (
        <circle key={k} r="3.5" fill="#f5f3ff">
          <animateMotion dur="3s" begin={`${k}s`} repeatCount="indefinite" path="M120 150 C200 110, 240 190, 290 150" />
        </circle>
      ))}
      {[0, 1, 2].map((k) => (
        <circle key={k} r="3.5" fill="#bbf7d0">
          <animateMotion dur="3s" begin={`${k + 0.5}s`} repeatCount="indefinite" path="M430 150 C480 110, 520 190, 560 150" />
        </circle>
      ))}

      {/* ① question */}
      {qs.map((q, i) => (
        <g key={q.t}>
          <animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur={`${3 + i * 0.5}s`} repeatCount="indefinite" />
          <rect x={q.x} y={q.y - 13} width={q.t.length * 9.5 + 14} height="20" rx="10" fill={BG} stroke="#a78bfa" strokeOpacity={0.9 - i * 0.2} />
          <text x={q.x + 8} y={q.y + 1} fontSize="10" fontWeight="700" fill="#ddd6fe">{q.t}</text>
        </g>
      ))}
      <g>
        <circle cx="160" cy="150" r="30" fill="#8b5cf6" opacity="0.5" filter="url(#qs-blur)" />
        <path d="M134 128 h52 a10 10 0 0 1 10 10 v26 a10 10 0 0 1 -10 10 h-30 l-12 12 v-12 h-10 a10 10 0 0 1 -10 -10 v-26 a10 10 0 0 1 10 -10z" fill="#1e1b2e" stroke="#c4b5fd" strokeWidth="2" />
        <text x="160" y="162" textAnchor="middle" fontSize="30" fontWeight="800" fill="#ede9fe">?
          <animate attributeName="fill" values="#ede9fe;#c084fc;#ede9fe" dur="2s" repeatCount="indefinite" />
        </text>
      </g>
      <Kid x={78} y={250} s={1.05} arm="point" mood="wow" />
      <rect x="40" y="268" width="140" height="28" rx="14" fill="#8b5cf6" />
      <text x="110" y="287" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">① 질문하기</text>

      {/* ② connect */}
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="#38bdf8" strokeOpacity="0.25" strokeDasharray="2 6">
        <animateTransform attributeName="transform" type="rotate" from={`0 ${CX} ${CY}`} to={`360 ${CX} ${CY}`} dur="40s" repeatCount="indefinite" />
      </circle>
      <circle cx={CX} cy={CY} r={R + 22} fill="none" stroke="#a78bfa" strokeOpacity="0.15" />
      {links.map(([a, b], i) => (
        <line key={i} x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y} stroke={pos[a].c} strokeWidth="1.3" strokeOpacity="0.3">
          <animate attributeName="stroke-opacity" values="0.1;0.85;0.1" dur="3s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
        </line>
      ))}
      {pos.map((p, i) => (
        <path key={p.t} d={`M${p.x} ${p.y} L${CX} ${CY}`} stroke={p.c} strokeWidth="1.6" strokeDasharray="3 5" strokeOpacity="0.7">
          <animate attributeName="stroke-dashoffset" from="16" to="0" dur={`${1 + (i % 3) * 0.3}s`} repeatCount="indefinite" />
        </path>
      ))}
      <circle cx={CX} cy={CY} r="34" fill="#38bdf8" opacity="0.5" filter="url(#qs-blur)" />
      <circle cx={CX} cy={CY} r="28" fill="url(#qs-core)" stroke="#f0f9ff" strokeWidth="2">
        <animate attributeName="r" values="26;30;26" dur="2.6s" repeatCount="indefinite" />
      </circle>
      <text x={CX} y={CY - 2} textAnchor="middle" fontSize="12" fontWeight="800" fill="#0b0b12">융합</text>
      <text x={CX} y={CY + 11} textAnchor="middle" fontSize="8" fontWeight="700" fill="#1e1b4b">아이디어</text>
      {pos.map((p) => (
        <g key={p.t}>
          <circle cx={p.x} cy={p.y} r="21" fill={BG} stroke={p.c} strokeWidth="2" />
          <circle cx={p.x} cy={p.y} r="21" fill={p.c} fillOpacity="0.12" />
          <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={p.c}>{p.t}</text>
        </g>
      ))}
      <rect x="280" y="268" width="160" height="28" rx="14" fill="#0ea5e9" />
      <text x="360" y="287" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">② 융합적으로 연결하기</text>

      {/* ③ create */}
      <rect x="548" y="64" width="150" height="104" rx="10" fill="#34d399" opacity="0.25" filter="url(#qs-blur)" />
      <rect x="548" y="64" width="150" height="104" rx="10" fill="#07140f" stroke="#34d399" strokeWidth="2" />
      <rect x="548" y="64" width="150" height="16" rx="8" fill="#34d399" fillOpacity="0.25" />
      {[0, 1, 2].map((k) => <circle key={k} cx={558 + k * 8} cy="72" r="2.5" fill={["#f87171", "#fbbf24", "#34d399"][k]} />)}
      <text x="640" y="75" textAnchor="middle" fontSize="7" fill="#a7f3d0" style={mono}>my-service.app</text>
      <text x="558" y="96" fontSize="8" fill="#6ee7b7">오늘 사용자</text>
      <text x="558" y="116" fontSize="18" fontWeight="800" fill="#fff">1,284</text>
      {[18, 26, 22, 34, 30, 42, 50].map((h, k) => (
        <rect key={k} x={622 + k * 10} y={124 - h} width="7" height={h} rx="2" fill="#34d399" fillOpacity={0.4 + k * 0.08}>
          <animate attributeName="height" values={`${h * 0.6};${h};${h * 0.6}`} dur="2.4s" begin={`${k * 0.15}s`} repeatCount="indefinite" />
          <animate attributeName="y" values={`${124 - h * 0.6};${124 - h};${124 - h * 0.6}`} dur="2.4s" begin={`${k * 0.15}s`} repeatCount="indefinite" />
        </rect>
      ))}
      <rect x="558" y="134" width="130" height="24" rx="6" fill="#34d399" />
      <text x="623" y="150" textAnchor="middle" fontSize="10" fontWeight="800" fill="#052e1a">출시 완료 🚀</text>
      {/* phone */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -5;0 0" dur="3.2s" repeatCount="indefinite" />
        <rect x="520" y="120" width="44" height="80" rx="9" fill={BG} stroke="#34d399" strokeWidth="1.8" />
        <rect x="526" y="130" width="32" height="20" rx="3" fill="#34d399" fillOpacity="0.35" />
        <rect x="526" y="155" width="32" height="4" rx="2" fill="#a7f3d0" fillOpacity="0.7" />
        <rect x="526" y="163" width="22" height="4" rx="2" fill="#6b7280" />
        <rect x="526" y="176" width="32" height="10" rx="5" fill="#34d399" />
      </g>
      {/* reactions */}
      {[["♥", 706, 60, "#f472b6"], ["★", 540, 50, "#fbbf24"], ["👍", 704, 186, "#fff"]].map(([t, x, y, c], i) => (
        <text key={i} x={x as number} y={y as number} textAnchor="middle" fontSize="14" fill={c as string}>
          {t}
          <animate attributeName="opacity" values="0;1;0" dur="2.4s" begin={`${i * 0.8}s`} repeatCount="indefinite" />
        </text>
      ))}
      <Robo x={652} y={248} s={0.85} color="#34d399" arm="cheer" />
      <Kid x={598} y={252} s={0.8} arm="cheer" />
      <rect x="540" y="268" width="150" height="28" rx="14" fill="#10b981" />
      <text x="615" y="287" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">③ 서비스로 만들기</text>
    </svg>
  )
}

/** 취업 · 창직 카드용 작은 장면 */
export function JobPointSceneSvg({ i }: { i: number }) {
  const c = "#fbbf24"
  if (i === 0)
    return (
      <svg viewBox="0 0 260 110" className="h-auto w-full" style={font} role="img" aria-label="한 사람이 AI 에이전트 셋과 함께 기획, 개발, 운영을 모두 해내는 1인 기업">
        <circle cx="130" cy="58" r="40" fill={c} fillOpacity="0.08" />
        {[["기획", 40, 30, "#c084fc"], ["개발", 220, 30, "#38bdf8"], ["운영", 220, 86, "#34d399"], ["매출", 40, 86, "#fbbf24"]].map(([t, x, y, col], k) => (
          <g key={t as string}>
            <path d={`M130 60 L${x} ${y}`} stroke={col as string} strokeWidth="1.4" strokeDasharray="3 4">
              <animate attributeName="stroke-dashoffset" from="14" to="0" dur="1.2s" repeatCount="indefinite" />
            </path>
            <rect x={(x as number) - 28} y={(y as number) - 12} width="56" height="24" rx="12" fill={BG} stroke={col as string} strokeWidth="1.6" />
            <text x={x as number} y={(y as number) + 4} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={col as string}>{t}</text>
            <circle r="3" fill={col as string}><animateMotion dur="2s" begin={`${k * 0.5}s`} repeatCount="indefinite" path={`M130 60 L${x} ${y}`} /></circle>
          </g>
        ))}
        <Kid x={130} y={92} s={0.62} arm="cheer" />
        <rect x="104" y="94" width="52" height="14" rx="7" fill={c} />
        <text x="130" y="104.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill={BG}>1인 대표</text>
      </svg>
    )
  if (i === 1)
    return (
      <svg viewBox="0 0 260 110" className="h-auto w-full" style={font} role="img" aria-label="어제 없던 새로운 직업 명함들이 반짝이며 떠오르는 모습">
        {[
          { t: "AI 에이전트 설계자", x: 20, y: 18, r: -6, col: "#818cf8" },
          { t: "AI 교육 크리에이터", x: 132, y: 12, r: 5, col: "#f472b6" },
          { t: "프롬프트 디렉터", x: 70, y: 60, r: -2, col: "#34d399" },
        ].map((b, k) => (
          <g key={b.t} transform={`rotate(${b.r} ${b.x + 54} ${b.y + 18})`}>
            <animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur={`${2.6 + k * 0.4}s`} repeatCount="indefinite" additive="sum" />
            <rect x={b.x} y={b.y} width="110" height="38" rx="6" fill="#f8fafc" />
            <rect x={b.x} y={b.y} width="6" height="38" rx="3" fill={b.col} />
            <circle cx={b.x + 20} cy={b.y + 19} r="7" fill={b.col} fillOpacity="0.3" />
            <text x={b.x + 32} y={b.y + 16} fontSize="7" fontWeight="800" fill="#0f172a">{b.t}</text>
            <rect x={b.x + 32} y={b.y + 23} width="48" height="3" rx="1.5" fill="#cbd5e1" />
            <text x={b.x + 104} y={b.y + 34} textAnchor="end" fontSize="6.5" fontWeight="800" fill={b.col}>NEW</text>
          </g>
        ))}
        {[[236, 20], [14, 80], [214, 92], [124, 104]].map(([x, y], k) => (
          <path key={k} d={`M${x} ${y - 6} L${x + 2} ${y - 2} L${x + 6} ${y} L${x + 2} ${y + 2} L${x} ${y + 6} L${x - 2} ${y + 2} L${x - 6} ${y} L${x - 2} ${y - 2} Z`} fill={c}>
            <animate attributeName="opacity" values="0.2;1;0.2" dur="1.8s" begin={`${k * 0.4}s`} repeatCount="indefinite" />
          </path>
        ))}
      </svg>
    )
  return (
    <svg viewBox="0 0 260 110" className="h-auto w-full" style={font} role="img" aria-label="현장의 불편함을 발견한 학생이 직접 만든 서비스로 해결하고 시장이 열리는 모습">
      <rect x="14" y="26" width="70" height="52" rx="10" fill="#f87171" fillOpacity="0.1" stroke="#f87171" strokeOpacity="0.6" />
      <text x="49" y="46" textAnchor="middle" fontSize="18">😣</text>
      <text x="49" y="68" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fca5a5">현장의 불편</text>
      <path d="M90 52 H118" stroke={c} strokeWidth="2" strokeDasharray="4 4"><animate attributeName="stroke-dashoffset" from="16" to="0" dur="1s" repeatCount="indefinite" /></path>
      <path d="M116 46 l8 6 -8 6" fill="none" stroke={c} strokeWidth="2" />
      <rect x="128" y="20" width="58" height="64" rx="8" fill={BG} stroke="#818cf8" strokeWidth="1.6" />
      <rect x="134" y="28" width="46" height="18" rx="3" fill="#818cf8" fillOpacity="0.35" />
      <rect x="134" y="52" width="40" height="4" rx="2" fill="#e5e7eb" fillOpacity="0.8" />
      <rect x="134" y="66" width="46" height="10" rx="5" fill="#818cf8" />
      <text x="157" y="74" textAnchor="middle" fontSize="6.5" fontWeight="800" fill={BG}>내가 만든 서비스</text>
      <path d="M194 52 H208" stroke={c} strokeWidth="2" />
      <path d="M206 46 l8 6 -8 6" fill="none" stroke={c} strokeWidth="2" />
      <path d="M218 80 L228 64 L236 70 L250 40" fill="none" stroke="#34d399" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M244 40 h6 v6" fill="none" stroke="#34d399" strokeWidth="2.4" strokeLinecap="round" />
      <text x="234" y="96" textAnchor="middle" fontSize="9" fontWeight="800" fill="#6ee7b7">새 시장</text>
    </svg>
  )
}

/** 경고 — 반복 업무 일자리가 AI로 대체 */
export function JobWarningSceneSvg() {
  return (
    <svg viewBox="0 0 300 120" className="h-auto w-full" style={font} role="img" aria-label="신입과 사무직 자리가 하나씩 비어 가고 AI가 그 자리를 채우며, AI를 부리는 사람만 남는 모습">
      {[0, 1, 2, 3].map((k) => (
        <g key={k} transform={`translate(${20 + k * 62} 20)`}>
          <rect y="44" width="50" height="8" rx="2" fill="#3f3f46" />
          <rect x="12" y="24" width="26" height="18" rx="2" fill="#18181b" stroke="#52525b" />
          {k < 3 ? (
            <g opacity={0.9 - k * 0.25}>
              <circle cx="25" cy="8" r="6" fill="#f87171" fillOpacity="0.5" />
              <path d="M17 24 q8 -10 16 0" fill="#f87171" fillOpacity="0.5" />
              <path d="M18 0 L32 16 M32 0 L18 16" stroke="#f87171" strokeWidth="2" />
            </g>
          ) : (
            <g>
              <circle cx="25" cy="8" r="7" fill="#a78bfa" />
              <path d="M15 24 q10 -12 20 0" fill="#a78bfa" />
              <path d="M20 -6 l5 -5 5 5" stroke="#34d399" strokeWidth="2" fill="none" />
            </g>
          )}
          <text x="25" y="68" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={k < 3 ? "#fca5a5" : "#c4b5fd"}>{["신입", "사무직", "반복 업무", "AI를 부리는 쪽"][k]}</text>
        </g>
      ))}
      <path d="M20 104 C90 96, 150 108, 270 112" fill="none" stroke="#f87171" strokeWidth="2" strokeDasharray="4 4" />
      <text x="20" y="100" fontSize="8" fill="#9ca3af">채용 ↓</text>
    </svg>
  )
}

/** 연결 — 수업이 곧 실제 업무 방식 */
export function JobPipelineSceneSvg() {
  const st = [["기획", "#c084fc"], ["프롬프트", "#818cf8"], ["설계", "#38bdf8"], ["검증", "#34d399"], ["출시", "#fbbf24"]]
  return (
    <svg viewBox="0 0 300 120" className="h-auto w-full" style={font} role="img" aria-label="기획, 프롬프트, 설계, 검증, 출시로 이어지는 수업 흐름이 그대로 미래의 직무 역량이 되는 모습">
      <path d="M26 46 H274" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="10" strokeLinecap="round" />
      <path d="M26 46 H274" stroke="#34d399" strokeWidth="2" strokeDasharray="4 6"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite" /></path>
      <circle r="5" fill="#fde68a"><animateMotion dur="4s" repeatCount="indefinite" path="M26 46 H274" /></circle>
      {st.map(([t, col], k) => (
        <g key={t}>
          <circle cx={30 + k * 60} cy="46" r="16" fill={BG} stroke={col} strokeWidth="2" />
          <text x={30 + k * 60} y="50" textAnchor="middle" fontSize="10" fontWeight="800" fill={col}>{k + 1}</text>
          <text x={30 + k * 60} y="76" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#e5e7eb">{t}</text>
        </g>
      ))}
      <rect x="60" y="90" width="180" height="22" rx="11" fill="#34d399" />
      <text x="150" y="105" textAnchor="middle" fontSize="10" fontWeight="800" fill={BG}>수업 = 미래의 직무 역량</text>
    </svg>
  )
}

/** 05 — 흩어진 지식이 나의 관점을 거쳐 논증이 된다 */
export function KnowledgeArgumentSceneSvg() {
  const chips = [
    { t: "통계", d: "CO₂ 권고 1,000ppm", x: 96, y: 40, c: "#38bdf8", g: "chart" },
    { t: "광합성", d: "식물이 CO₂를 흡수", x: 60, y: 104, c: "#4ade80", g: "leaf" },
    { t: "센서 실험", d: "우리 반 1,240ppm", x: 150, y: 160, c: "#818cf8", g: "chip" },
    { t: "기후 기사", d: "실내 공기질 이슈", x: 56, y: 222, c: "#fb923c", g: "news" },
    { t: "설문 결과", d: "72%가 \"오후에 졸려요\"", x: 150, y: 282, c: "#f472b6", g: "poll" },
    { t: "윤리", d: "모두의 건강권", x: 60, y: 342, c: "#2dd4bf", g: "scale" },
  ]
  const LX = 360, LY = 190
  const glyph = (g: string, c: string) => {
    const s = { fill: "none", stroke: c, strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
    if (g === "chart") return <g {...s}><path d="M-6 6 V-6 M-6 6 H7" /><path d="M-3 3 L0 -1 L3 1 L6 -5" /></g>
    if (g === "leaf") return <g {...s}><path d="M-6 6 C-6 -4, 2 -7, 7 -7 C7 0, 3 6, -6 6 Z" fill={c} fillOpacity="0.3" /><path d="M-6 6 L3 -3" /></g>
    if (g === "chip") return <g {...s}><rect x="-5" y="-5" width="10" height="10" rx="1.5" /><path d="M-2 -8 V-5 M2 -8 V-5 M-2 5 V8 M2 5 V8" /></g>
    if (g === "news") return <g {...s}><rect x="-6" y="-6" width="12" height="12" rx="1.5" /><path d="M-3 -2 H3 M-3 1 H3 M-3 4 H1" /></g>
    if (g === "poll") return <g {...s}><path d="M-5 6 V0 M0 6 V-5 M5 6 V-2" strokeWidth="2.4" /></g>
    return <g {...s}><path d="M0 -7 V6 M-6 -4 H6 M-6 -4 L-8 1 H-4 Z M6 -4 L4 1 H8 Z M-3 6 H3" /></g>
  }
  const essay = [
    { k: "주장", t: "교실에 환기 알림이 필요하다", c: "#c084fc" },
    { k: "근거 ①", t: "측정값 1,240ppm — 권고치 초과", c: "#34d399" },
    { k: "근거 ②", t: "학생 72%가 오후 졸음 호소", c: "#34d399" },
    { k: "반론", t: "겨울엔 춥다 → 짧고 자주 환기", c: "#fbbf24" },
    { k: "결론", t: "데이터 기반 알림으로 해결한다", c: "#60a5fa" },
  ]
  return (
    <svg viewBox="0 0 760 400" className="h-auto w-full" style={font} role="img" aria-label="통계, 광합성, 센서 실험, 기후 기사, 설문 결과, 윤리라는 흩어진 지식이 나의 관점이라는 렌즈를 지나 주장, 근거 두 개, 반론과 재반박, 결론을 갖춘 논술문으로 완성되는 모습">
      <defs>
        <radialGradient id="ka-lens" cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#ddd6fe" /><stop offset="0.6" stopColor="#8b5cf6" /><stop offset="1" stopColor="#4c1d95" />
        </radialGradient>
        <radialGradient id="ka-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#8b5cf6" stopOpacity="0.45" /><stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
        </radialGradient>
        <filter id="ka-soft" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#000" floodOpacity="0.5" /></filter>
      </defs>
      <text x="130" y="18" textAnchor="middle" fontSize="11" fontWeight="800" letterSpacing="1.5" fill="#9ca3af">흩어진 지식</text>
      <text x="577" y="18" textAnchor="middle" fontSize="11" fontWeight="800" letterSpacing="1.5" fill="#c4b5fd">연결된 설명 · 논·서술</text>

      {chips.map((ch, i) => {
        const d = `M${ch.x + 74} ${ch.y} C${ch.x + 170} ${ch.y}, ${LX - 90} ${LY}, ${LX - 44} ${LY}`
        return (
          <g key={ch.t}>
            <path d={d} fill="none" stroke={ch.c} strokeWidth="1.6" strokeOpacity="0.55" />
            <circle r="3.5" fill={ch.c}><animateMotion dur="2.6s" begin={`${i * 0.35}s`} repeatCount="indefinite" path={d} /></circle>
          </g>
        )
      })}
      {chips.map((ch, i) => (
        <g key={ch.t}>
          <animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" dur={`${3 + (i % 3) * 0.5}s`} repeatCount="indefinite" />
          <rect x={ch.x - 76} y={ch.y - 22} width="150" height="44" rx="12" fill={BG} stroke={ch.c} strokeWidth="1.5" />
          <rect x={ch.x - 76} y={ch.y - 22} width="150" height="44" rx="12" fill={ch.c} fillOpacity="0.07" />
          <circle cx={ch.x - 54} cy={ch.y} r="13" fill={ch.c} fillOpacity="0.15" />
          <g transform={`translate(${ch.x - 54} ${ch.y})`}>{glyph(ch.g, ch.c)}</g>
          <text x={ch.x - 34} y={ch.y - 3} fontSize="11.5" fontWeight="800" fill={ch.c}>{ch.t}</text>
          <text x={ch.x - 34} y={ch.y + 12} fontSize="8.5" fill="#d1d5db">{ch.d}</text>
        </g>
      ))}

      {/* lens */}
      <ellipse cx={LX} cy={LY} rx="90" ry="90" fill="url(#ka-halo)" />
      <circle cx={LX} cy={LY} r="58" fill="none" stroke="#c4b5fd" strokeOpacity="0.4" strokeDasharray="3 6">
        <animateTransform attributeName="transform" type="rotate" from={`0 ${LX} ${LY}`} to={`360 ${LX} ${LY}`} dur="20s" repeatCount="indefinite" />
      </circle>
      <circle cx={LX} cy={LY} r="44" fill="url(#ka-lens)" stroke="#f5f3ff" strokeWidth="2.5" />
      <path d={`M${LX - 26} ${LY - 22} q10 -12 26 -12`} stroke="#ffffff" strokeOpacity="0.7" strokeWidth="3" fill="none" strokeLinecap="round" />
      <text x={LX} y={LY - 2} textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffffff">나의 관점</text>
      <text x={LX} y={LY + 15} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ede9fe">왜? 그래서? 정말?</text>
      <Kid x={LX} y={330} s={0.78} arm="point" />
      <path d={`M${LX} 238 V${LY + 48}`} stroke="#c4b5fd" strokeDasharray="2 3" />

      <path d={`M${LX + 48} ${LY} H448`} stroke="#c4b5fd" strokeWidth="3" />
      <path d="M442 182 l10 8 -10 8" fill="none" stroke="#c4b5fd" strokeWidth="3" />
      {[0, 1, 2].map((k) => <circle key={k} r="3" fill="#f5f3ff"><animateMotion dur="1.2s" begin={`${k * 0.4}s`} repeatCount="indefinite" path={`M${LX + 48} ${LY} H446`} /></circle>)}

      {/* essay sheet */}
      <g filter="url(#ka-soft)">
        <rect x="462" y="34" width="230" height="330" rx="10" fill="#f8fafc" />
      </g>
      <rect x="462" y="34" width="230" height="34" rx="10" fill="#7c3aed" />
      <rect x="462" y="56" width="230" height="12" fill="#7c3aed" />
      <text x="476" y="56" fontSize="11" fontWeight="800" fill="#ffffff">논술 · 우리 교실 공기, 괜찮을까?</text>
      {Array.from({ length: 16 }).map((_, k) => <path key={k} d={`M476 ${84 + k * 17} H680`} stroke="#e2e8f0" />)}
      {essay.map((e, k) => (
        <g key={e.k}>
          <rect x="474" y={82 + k * 54} width="206" height="46" rx="7" fill={e.c} fillOpacity="0.12" stroke={e.c} strokeOpacity="0.7" />
          <rect x="474" y={82 + k * 54} width="5" height="46" rx="2.5" fill={e.c} />
          <rect x="486" y={89 + k * 54} width={e.k.length * 9 + 14} height="16" rx="8" fill={e.c} />
          <text x={493} y={100.5 + k * 54} fontSize="9" fontWeight="800" fill="#0b0b12">{e.k}</text>
          <text x="486" y={120 + k * 54} fontSize="10" fontWeight="700" fill="#1f2937">{e.t}
            <animate attributeName="opacity" values="0;1;1" keyTimes="0;0.15;1" dur="6s" begin={`${k * 0.5}s`} repeatCount="indefinite" />
          </text>
        </g>
      ))}
      {[[200, 1], [148, 3]].map(([w, k]) => <path key={k} d={`M${486} ${130 + k * 54} h${w}`} stroke="none" />)}
      <g transform="translate(670 376)">
        <rect x="-40" y="-12" width="70" height="22" rx="11" fill="#34d399" />
        <text x="-5" y="3" textAnchor="middle" fontSize="10" fontWeight="800" fill="#052e1a">논증 완성 ✓</text>
      </g>
    </svg>
  )
}

/** 05 — 논·서술 이유 카드용 작은 장면 */
export function EssayReasonSceneSvg({ i }: { i: number }) {
  const c = ["#c084fc", "#38bdf8", "#f472b6", "#34d399"][i]
  return (
    <svg viewBox="0 0 220 90" className="h-auto w-full" style={font} aria-hidden="true">
      {i === 0 && (
        <g>
          <rect x="20" y="10" width="70" height="72" rx="5" fill="#f8fafc" />
          {[0, 1, 2, 3].map((k) => <g key={k}><circle cx="30" cy={24 + k * 15} r="4" fill="none" stroke="#94a3b8" /><rect x="38" y={22 + k * 15} width="40" height="4" rx="2" fill="#cbd5e1" /></g>)}
          <path d="M20 10 L90 82 M90 10 L20 82" stroke="#f87171" strokeWidth="3" opacity="0.8" />
          <path d="M98 46 h14" stroke={c} strokeWidth="2" /><path d="M108 40 l6 6 -6 6" stroke={c} strokeWidth="2" fill="none" />
          <rect x="122" y="10" width="80" height="72" rx="5" fill="#f8fafc" />
          {[["주장", "#c084fc"], ["근거", "#34d399"], ["근거", "#34d399"], ["결론", "#60a5fa"]].map(([t, col], k) => (
            <g key={k}><rect x="128" y={16 + k * 16} width="26" height="11" rx="5.5" fill={col} /><text x="141" y={24 + k * 16} textAnchor="middle" fontSize="7" fontWeight="800" fill="#0b0b12">{t}</text><rect x="158" y={19 + k * 16} width="38" height="4" rx="2" fill="#cbd5e1" /></g>
          ))}
        </g>
      )}
      {i === 1 && (
        <g>
          <circle cx="50" cy="40" r="16" fill="#9ca3af" /><path d="M26 82 q24 -30 48 0" fill="#9ca3af" />
          <rect x="70" y="8" width="66" height="22" rx="11" fill="#ffffff" fillOpacity="0.1" stroke="#9ca3af" />
          <text x="103" y="23" textAnchor="middle" fontSize="9" fontWeight="700" fill="#e5e7eb">왜 그렇게 생각했나요?</text>
          <Kid x={170} y={86} s={0.6} arm="point" />
          <rect x="112" y="42" width="58" height="20" rx="10" fill={c} />
          <text x="141" y="55.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0b0b12">제가 측정해 보니…</text>
        </g>
      )}
      {i === 2 && (
        <g>
          <rect x="30" y="8" width="160" height="76" rx="6" fill="#f8fafc" />
          <rect x="30" y="8" width="160" height="16" rx="6" fill={c} />
          <text x="110" y="19.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0b0b12">세부능력 및 특기사항</text>
          {[["동기", 0], ["과정", 1], ["연결", 2]].map(([t, k]) => (
            <g key={t as string}>
              <rect x="38" y={30 + (k as number) * 17} width="28" height="12" rx="6" fill={c} fillOpacity="0.25" stroke={c} />
              <text x="52" y={39 + (k as number) * 17} textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#9d174d">{t}</text>
              <rect x="72" y={34 + (k as number) * 17} width={[100, 86, 94][k as number]} height="4" rx="2" fill="#cbd5e1" />
            </g>
          ))}
        </g>
      )}
      {i === 3 && (
        <g>
          <rect x="14" y="14" width="86" height="64" rx="8" fill="#ffffff" fillOpacity="0.04" stroke="#6b7280" />
          <text x="57" y="30" textAnchor="middle" fontSize="8" fontWeight="800" fill="#9ca3af">AI 일반론</text>
          {[0, 1, 2].map((k) => <rect key={k} x="24" y={38 + k * 10} width="66" height="4" rx="2" fill="#4b5563" />)}
          <rect x="120" y="14" width="86" height="64" rx="8" fill={c} fillOpacity="0.1" stroke={c} strokeWidth="1.6" />
          <text x="163" y="30" textAnchor="middle" fontSize="8" fontWeight="800" fill={c}>내가 해 본 근거</text>
          <text x="130" y="46" fontSize="8" fill="#d1fae5">"직접 재 보니</text>
          <text x="130" y="58" fontSize="8" fill="#d1fae5"> 1,240ppm이었다"</text>
          <path d="M184 64 l4 4 8 -8" stroke={c} strokeWidth="2" fill="none" />
          <text x="110" y="50" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9ca3af">≠</text>
        </g>
      )}
    </svg>
  )
}

/** 06 — 활동 장면 (좌상단 원점, 200×110) */
function ActivityVignette({ i }: { i: number }) {
  if (i === 0)
    return (
      <g>
        <rect width="200" height="110" rx="12" fill="#1c1607" stroke="#fbbf24" strokeOpacity="0.6" />
        <path d="M10 92 H190" stroke="#fbbf24" strokeOpacity="0.3" />
        <rect x="70" y="14" width="96" height="58" rx="4" fill={BG} stroke="#fbbf24" />
        <text x="118" y="28" textAnchor="middle" fontSize="7" fontWeight="800" fill="#fde68a">AI·SW 공모전 본선</text>
        {[10, 18, 14, 24].map((h, k) => <rect key={k} x={84 + k * 18} y={68 - h} width="11" height={h} rx="2" fill="#fbbf24" fillOpacity={0.5 + k * 0.12} />)}
        <path d="M86 46 L104 40 L122 44 L156 34" stroke="#fde68a" strokeWidth="1.5" fill="none" />
        <Kid x={46} y={92} s={0.6} arm="point" />
        <g transform="translate(176 56)">
          <path d="M-9 -14 H9 V-6 C9 2, -9 2, -9 -6 Z" fill="#fbbf24" />
          <rect x="-2" y="0" width="4" height="6" fill="#f59e0b" />
          <rect x="-7" y="6" width="14" height="4" rx="1.5" fill="#f59e0b" />
          <path d="M-12 -20 l2 -3 M12 -20 l-2 -3 M0 -22 v-4" stroke="#fde68a" strokeWidth="1.4"><animate attributeName="opacity" values="0.2;1;0.2" dur="1.4s" repeatCount="indefinite" /></path>
        </g>
        <text x="100" y="104" textAnchor="middle" fontSize="7.5" fill="#fde68a">기획서 · 시연 영상 · 결과 보고서</text>
      </g>
    )
  if (i === 1)
    return (
      <g>
        <rect width="200" height="110" rx="12" fill="#06160f" stroke="#34d399" strokeOpacity="0.6" />
        <circle cx="176" cy="18" r="8" fill="#fde68a" fillOpacity="0.8" />
        <circle cx="180" cy="15" r="7" fill="#06160f" />
        {[[20, 16], [60, 10], [130, 20]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="1" fill="#fff"><animate attributeName="opacity" values="0.2;1;0.2" dur={`${2 + k}s`} repeatCount="indefinite" /></circle>)}
        <path d="M14 82 L44 34 L74 82 Z" fill="#34d399" fillOpacity="0.25" stroke="#34d399" strokeWidth="1.5" />
        <path d="M44 34 V82 M38 82 L44 60 L50 82" stroke="#34d399" strokeWidth="1.2" fill="none" />
        <rect x="86" y="58" width="100" height="26" rx="4" fill="#3f2a14" />
        {[0, 1, 2].map((k) => (
          <g key={k}>
            <rect x={94 + k * 30} y="44" width="22" height="14" rx="2" fill={BG} stroke="#34d399" />
            <rect x={97 + k * 30} y="48" width="16" height="2" fill="#4ade80" />
            <circle cx={105 + k * 30} cy="34" r="6" fill={["#a78bfa", "#f472b6", "#38bdf8"][k]} />
          </g>
        ))}
        <rect x="112" y="20" width="44" height="10" rx="5" fill="#34d399" />
        <text x="134" y="27.5" textAnchor="middle" fontSize="6.5" fontWeight="800" fill={BG}>해커톤 D-1</text>
        <text x="100" y="102" textAnchor="middle" fontSize="7.5" fill="#6ee7b7">협업 · 역할 분담 · 발표</text>
      </g>
    )
  return (
    <g>
      <rect width="200" height="110" rx="12" fill="#0a1226" stroke="#60a5fa" strokeOpacity="0.6" />
      <Kid x={62} y={86} s={0.6} arm="point" />
      <g transform="translate(130 86)">
        <circle cx="0" cy="-46" r="9" fill="#e5e7eb" />
        <path d="M-6 -50 q6 -7 12 0" fill="#d1d5db" />
        <rect x="-12" y="-36" width="24" height="28" rx="6" fill="#94a3b8" />
        <path d="M-6 -8 V0 M6 -8 V0" stroke="#475569" strokeWidth="3" />
      </g>
      <rect x="84" y="46" width="30" height="22" rx="3" fill={BG} stroke="#60a5fa" strokeWidth="1.5" />
      <rect x="88" y="50" width="22" height="7" rx="1.5" fill="#60a5fa" fillOpacity="0.5" />
      <rect x="88" y="60" width="14" height="4" rx="2" fill="#60a5fa" />
      <path d="M100 24 C96 18, 88 20, 90 26 C92 30, 100 34, 100 34 C100 34, 108 30, 110 26 C112 20, 104 18, 100 24 Z" fill="#f472b6">
        <animateTransform attributeName="transform" type="scale" values="1;1.12;1" dur="1.4s" repeatCount="indefinite" additive="sum" />
      </path>
      <text x="100" y="102" textAnchor="middle" fontSize="7.5" fill="#93c5fd">어르신 디지털 교육 · 코딩 멘토링</text>
    </g>
  )
}

export function ActivityCardSceneSvg({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 200 110" className="h-auto w-full" style={font} aria-hidden="true">
      <ActivityVignette i={i} />
    </svg>
  )
}

/** 06 — 흩어진 경험이 하나의 탐구 스토리로 엮여 고입 · 대입으로 */
export function ActivitiesStorySceneSvg() {
  const cols = ["#fbbf24", "#34d399", "#60a5fa"]
  const ys = [16, 140, 264]
  const chapters = ["1장 · 문제를 만나다", "2장 · 팀으로 만들다", "3장 · 이웃을 돕다", "결론 · 나의 진로"]
  return (
    <svg viewBox="0 0 900 400" className="h-auto w-full" style={font} role="img" aria-label="공모전 본선 발표, 해커톤 캠프, 어르신 디지털 교육 봉사라는 세 경험이 나만의 탐구 스토리 책의 장으로 엮이고, 그 책이 고입 자기소개서와 면접, 대입 세특과 학종과 면접으로 이어지는 모습">
      <defs>
        <linearGradient id="as-book" x1="0" x2="1"><stop offset="0" stopColor="#4c1d95" /><stop offset="1" stopColor="#7c3aed" /></linearGradient>
        <radialGradient id="as-halo" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#a78bfa" stopOpacity="0.4" /><stop offset="1" stopColor="#a78bfa" stopOpacity="0" /></radialGradient>
        <filter id="as-soft" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#000" floodOpacity="0.55" /></filter>
      </defs>
      {ys.map((y, i) => (
        <g key={i}>
          <g transform={`translate(10 ${y})`}><ActivityVignette i={i} /></g>
          <path d={`M212 ${y + 55} C290 ${y + 55}, 300 200, 352 ${150 + i * 50}`} fill="none" stroke={cols[i]} strokeWidth="2" strokeOpacity="0.65" />
          <circle r="4" fill={cols[i]}><animateMotion dur="2.4s" begin={`${i * 0.5}s`} repeatCount="indefinite" path={`M212 ${y + 55} C290 ${y + 55}, 300 200, 352 ${150 + i * 50}`} /></circle>
        </g>
      ))}

      {/* book */}
      <ellipse cx="450" cy="200" rx="150" ry="150" fill="url(#as-halo)" />
      <g filter="url(#as-soft)">
        <path d="M352 86 Q400 74 450 90 V330 Q400 314 352 326 Z" fill="#f8fafc" />
        <path d="M548 86 Q500 74 450 90 V330 Q500 314 548 326 Z" fill="#eef2ff" />
      </g>
      <path d="M450 90 V330" stroke="#c4b5fd" strokeWidth="2" />
      <rect x="364" y="98" width="76" height="20" rx="4" fill="url(#as-book)" />
      <text x="402" y="112" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">나만의 탐구 스토리</text>
      {chapters.map((t, k) => (
        <g key={t}>
          <rect x="362" y={134 + k * 44} width="80" height="34" rx="5" fill={k < 3 ? cols[k] : "#a78bfa"} fillOpacity="0.15" stroke={k < 3 ? cols[k] : "#a78bfa"} strokeOpacity="0.8" />
          <text x="368" y={148 + k * 44} fontSize="7.5" fontWeight="800" fill="#1f2937">{t}</text>
          <rect x="368" y={154 + k * 44} width="56" height="3" rx="1.5" fill="#cbd5e1" />
        </g>
      ))}
      <text x="499" y="112" textAnchor="middle" fontSize="9" fontWeight="800" fill="#4c1d95">하나의 질문</text>
      <text x="499" y="128" textAnchor="middle" fontSize="8" fill="#6b7280">“기술로 우리 동네를</text>
      <text x="499" y="140" textAnchor="middle" fontSize="8" fill="#6b7280">더 낫게 할 수 있을까?”</text>
      {Array.from({ length: 9 }).map((_, k) => <rect key={k} x="462" y={156 + k * 16} width={[74, 66, 72, 50, 70, 62, 74, 44, 60][k]} height="3.5" rx="1.75" fill="#c7d2fe" />)}
      <path d="M520 300 l6 6 12 -14" stroke="#7c3aed" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* outputs */}
      {[
        { t: "고입", d: "자기소개서 · 면접", y: 70, docs: ["자기소개서", "면접 답변"] },
        { t: "대입", d: "세특 · 학종 · 면접", y: 226, docs: ["세특", "학생부종합"] },
      ].map((o, i) => {
        const path = `M550 200 C600 200, 610 ${o.y + 52}, 660 ${o.y + 52}`
        return (
          <g key={o.t}>
            <path d={path} fill="none" stroke="#e879f9" strokeWidth="2" strokeOpacity="0.7" />
            <circle r="4" fill="#f5d0fe"><animateMotion dur="2s" begin={`${i * 0.7}s`} repeatCount="indefinite" path={path} /></circle>
            <rect x="660" y={o.y} width="230" height="104" rx="16" fill="#2a0a33" stroke="#e879f9" strokeWidth="1.8" />
            <text x="680" y={o.y + 30} fontSize="20" fontWeight="800" fill="#fdf4ff">{o.t}</text>
            <text x="680" y={o.y + 48} fontSize="10" fill="#f0abfc">{o.d}</text>
            {o.docs.map((dd, k) => (
              <g key={dd} transform={`translate(${760 + k * 62} ${o.y + 14}) rotate(${k ? 5 : -4})`}>
                <rect width="54" height="66" rx="4" fill="#f8fafc" />
                <rect width="54" height="12" rx="4" fill="#e879f9" />
                <text x="27" y="9" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#3b0764">{dd}</text>
                {[0, 1, 2, 3].map((q) => <rect key={q} x="6" y={20 + q * 9} width={[42, 36, 40, 26][q]} height="3" rx="1.5" fill="#cbd5e1" />)}
                <rect x="6" y="56" width="22" height="4" rx="2" fill="#a78bfa" />
              </g>
            ))}
            <rect x="680" y={o.y + 62} width="66" height="22" rx="11" fill="#e879f9" />
            <text x="713" y={o.y + 77} textAnchor="middle" fontSize="9" fontWeight="800" fill="#3b0764">스토리로 증명</text>
          </g>
        )
      })}
    </svg>
  )
}
