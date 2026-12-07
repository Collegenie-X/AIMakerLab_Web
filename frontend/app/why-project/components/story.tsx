import { Kid, Robo } from "../vibe-coding/scenes"

export type StoryPart = {
  id: string
  no: string
  title: string
  subtitle: string
  chapters: string[]
  anchors: string[]
}

const partColors = ["#c084fc", "#38bdf8", "#f472b6", "#34d399"]
const BG = "#0b0b12"
const font = { fontFamily: "inherit" }

function Stars({ pts }: { pts: number[][] }) {
  return (
    <>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.2" fill="#ffffff">
          <animate attributeName="opacity" values="0.15;0.9;0.15" dur={`${2 + (i % 3)}s`} begin={`${i * 0.4}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </>
  )
}

/** PART 1 — AI가 답하고 코드를 쓰는 시대, 일자리가 바뀐다 */
function EraScene() {
  const c = partColors[0]
  return (
    <svg viewBox="0 0 260 170" className="h-auto w-full" style={font} role="img" aria-label="노트북 속 AI가 답과 코드를 쏟아내고, 학생이 놀라서 바라보는 장면. 옛 직업 아이콘은 흐려지고 새 직업이 떠오른다">
      <defs>
        <radialGradient id="st1-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={c} stopOpacity="0.45" />
          <stop offset="1" stopColor={c} stopOpacity="0" />
        </radialGradient>
      </defs>
      <Stars pts={[[18, 20], [240, 16], [214, 52], [30, 70]]} />
      <ellipse cx="150" cy="86" rx="90" ry="62" fill="url(#st1-glow)" />
      {/* laptop */}
      <rect x="104" y="54" width="110" height="72" rx="7" fill={BG} stroke={c} strokeWidth="2" />
      <rect x="110" y="60" width="98" height="60" rx="4" fill={c} fillOpacity="0.08" />
      <path d="M94 128 H224 L216 136 H102 Z" fill="#1f2937" stroke={c} strokeOpacity="0.6" />
      <rect x="116" y="66" width="56" height="12" rx="6" fill={c} fillOpacity="0.35" />
      <text x="144" y="75" textAnchor="middle" fontSize="7" fontWeight="800" fill="#f5f3ff">AI 답변 완료</text>
      {[0, 1, 2, 3].map((k) => (
        <rect key={k} x="116" y={84 + k * 8} width={[70, 54, 80, 40][k]} height="4" rx="2" fill={k % 2 ? "#818cf8" : "#4ade80"} fillOpacity="0.7">
          <animate attributeName="width" values={`0;${[70, 54, 80, 40][k]}`} dur="2.4s" begin={`${k * 0.3}s`} repeatCount="indefinite" />
        </rect>
      ))}
      <text x="200" y="114" textAnchor="end" fontSize="9" fontWeight="800" fill={c} style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>{"</>"}</text>
      {/* old jobs fading */}
      {[["계산", 26], ["단순 코딩", 50], ["번역", 74]].map(([t, y], k) => (
        <g key={t as string} opacity={0.75 - k * 0.15}>
          <rect x="8" y={(y as number) - 10} width="58" height="16" rx="8" fill="#374151" />
          <text x="37" y={(y as number) + 1} textAnchor="middle" fontSize="7.5" fill="#9ca3af" textDecoration="line-through">{t}</text>
        </g>
      ))}
      <path d="M70 52 Q86 52 98 70" fill="none" stroke="#6b7280" strokeDasharray="3 3" />
      {/* sparks */}
      <path d="M222 44 l6 -6 M228 56 l8 -2 M214 36 l2 -8" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round">
        <animate attributeName="opacity" values="0.2;1;0.2" dur="1.6s" repeatCount="indefinite" />
      </path>
      <Kid x={58} y={160} s={0.78} arm="point" mood="wow" />
      <rect x="150" y="146" width="100" height="18" rx="9" fill={c} />
      <text x="200" y="158.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill={BG}>일하는 방식이 바뀌었다</text>
    </svg>
  )
}

/** PART 2 — 세계가 같은 인재상을 향한다 */
function WorldScene() {
  const c = partColors[1]
  const nodes = [
    { t: "미국", x: 40, y: 56, col: "#fbbf24" },
    { t: "유럽", x: 220, y: 50, col: "#f472b6" },
    { t: "핀란드", x: 34, y: 124, col: "#a78bfa" },
    { t: "IB", x: 226, y: 120, col: "#4ade80" },
  ]
  return (
    <svg viewBox="0 0 260 170" className="h-auto w-full" style={font} role="img" aria-label="지구본을 중심으로 미국, 유럽, 핀란드, IB 교육이 연결되어 질문하고 연결하고 만드는 인재라는 같은 방향을 가리키는 장면">
      <defs>
        <radialGradient id="st2-globe" cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#7dd3fc" />
          <stop offset="1" stopColor="#0c4a6e" />
        </radialGradient>
      </defs>
      <Stars pts={[[14, 18], [248, 20], [130, 10], [250, 150]]} />
      {nodes.map((n) => (
        <path key={n.t} d={`M130 86 L${n.x} ${n.y}`} stroke={n.col} strokeWidth="1.4" strokeDasharray="3 4" strokeOpacity="0.8">
          <animate attributeName="stroke-dashoffset" from="14" to="0" dur="1.4s" repeatCount="indefinite" />
        </path>
      ))}
      <ellipse cx="130" cy="86" rx="72" ry="20" fill="none" stroke={c} strokeOpacity="0.35" transform="rotate(-12 130 86)" />
      <circle cx="130" cy="86" r="40" fill="url(#st2-globe)" stroke="#e0f2fe" strokeWidth="1.5" />
      <path d="M100 70 q10 -8 22 -2 q6 8 -4 14 q-12 2 -18 -12 Z M132 60 q14 -4 22 6 q-2 10 -14 8 Z M136 96 q14 -4 18 8 q-6 12 -16 6 Z M106 98 q8 2 8 10 q-8 4 -12 -4 Z" fill="#4ade80" fillOpacity="0.55" />
      <path d="M90 86 H170 M130 46 V126" stroke="#e0f2fe" strokeOpacity="0.25" />
      <circle r="4" fill="#fde68a">
        <animateMotion dur="5s" repeatCount="indefinite" path="M58 86 a72 20 0 1 0 144 0 a72 20 0 1 0 -144 0" />
      </circle>
      {nodes.map((n) => (
        <g key={n.t}>
          <circle cx={n.x} cy={n.y} r="17" fill={BG} stroke={n.col} strokeWidth="1.8" />
          <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="9" fontWeight="800" fill={n.col}>{n.t}</text>
        </g>
      ))}
      <g>
        {["질문", "연결", "창조"].map((t, k) => (
          <g key={t}>
            <rect x={56 + k * 52} y="142" width="44" height="18" rx="9" fill={c} fillOpacity={0.35 + k * 0.3} />
            <text x={78 + k * 52} y="154.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill={k === 2 ? BG : "#f0f9ff"}>{t}</text>
          </g>
        ))}
        <path d="M100 151 h8 M152 151 h8" stroke={c} strokeWidth="1.5" />
      </g>
    </svg>
  )
}

/** PART 3 — 세특 · 논서술 · 학교 밖 활동이 학생을 설명한다 */
function KoreaScene() {
  const c = partColors[2]
  return (
    <svg viewBox="0 0 260 170" className="h-auto w-full" style={font} role="img" aria-label="학생부 세특 기록지, 논술형 답안지, 공모전 트로피가 겹쳐 있고 돋보기로 탐구 과정을 확인하는 장면">
      <Stars pts={[[16, 22], [244, 18], [236, 140]]} />
      {/* essay sheet (back) */}
      <g transform="rotate(-8 70 90)">
        <rect x="24" y="34" width="84" height="104" rx="5" fill="#e2e8f0" />
        <text x="32" y="50" fontSize="7.5" fontWeight="800" fill="#7c3aed">논 · 서술형</text>
        {Array.from({ length: 8 }).map((_, k) => <path key={k} d={`M32 ${60 + k * 9} H100`} stroke="#94a3b8" strokeWidth="0.8" />)}
        {[0, 1, 2, 3, 4].map((k) => <rect key={k} x="32" y={55 + k * 9} width={[60, 66, 50, 64, 40][k]} height="3" rx="1.5" fill="#475569" fillOpacity="0.6" />)}
      </g>
      {/* setuk record (front) */}
      <rect x="82" y="22" width="104" height="126" rx="7" fill="#f8fafc" stroke={c} strokeWidth="2" />
      <rect x="82" y="22" width="104" height="20" rx="7" fill={c} />
      <text x="134" y="35.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill={BG}>학생부 · 세특</text>
      <text x="92" y="56" fontSize="7" fontWeight="800" fill="#334155">과학 탐구</text>
      {[0, 1, 2].map((k) => <rect key={k} x="92" y={62 + k * 7} width={[84, 76, 60][k]} height="3" rx="1.5" fill="#cbd5e1" />)}
      <rect x="92" y="86" width="84" height="22" rx="4" fill={c} fillOpacity="0.15" stroke={c} strokeOpacity="0.6" />
      <text x="134" y="95" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#be185d">질문 → 탐구 → 결과물</text>
      <text x="134" y="104" textAnchor="middle" fontSize="6" fill="#9d174d">과정이 기록된다</text>
      {[0, 1].map((k) => <rect key={k} x="92" y={116 + k * 7} width={[80, 56][k]} height="3" rx="1.5" fill="#cbd5e1" />)}
      {/* magnifier */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;-6 -4;0 0" dur="3s" repeatCount="indefinite" />
        <circle cx="160" cy="98" r="18" fill="#ffffff" fillOpacity="0.15" stroke="#f9fafb" strokeWidth="3" />
        <path d="M173 111 L186 124" stroke="#f9fafb" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* trophy */}
      <g transform="translate(214 92)">
        <path d="M-14 -26 H14 V-12 C14 0, -14 0, -14 -12 Z" fill="#fbbf24" />
        <path d="M-14 -22 C-24 -22, -22 -8, -12 -8 M14 -22 C24 -22, 22 -8, 12 -8" fill="none" stroke="#fbbf24" strokeWidth="2.5" />
        <rect x="-3" y="-2" width="6" height="10" fill="#f59e0b" />
        <rect x="-12" y="8" width="24" height="6" rx="2" fill="#f59e0b" />
        <text x="0" y="28" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#fde68a">공모전</text>
        <path d="M-20 -34 l3 -4 M20 -34 l-3 -4 M0 -38 v-5" stroke="#fde68a" strokeWidth="1.5" strokeLinecap="round">
          <animate attributeName="opacity" values="0.2;1;0.2" dur="1.5s" repeatCount="indefinite" />
        </path>
      </g>
      <rect x="40" y="152" width="180" height="16" rx="8" fill={c} />
      <text x="130" y="163.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill={BG}>탐구의 과정이 학생을 설명한다</text>
    </svg>
  )
}

/** PART 4 — 학생과 AI가 함께 만들어 세상에 내놓는다 */
function ActionScene() {
  const c = partColors[3]
  return (
    <svg viewBox="0 0 260 170" className="h-auto w-full" style={font} role="img" aria-label="학생과 AI 로봇이 함께 작업대에서 프로젝트를 만들고, 완성된 결과물이 로켓처럼 세상으로 발사되는 장면">
      <defs>
        <linearGradient id="st4-flame" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="1" stopColor="#f97316" stopOpacity="0" />
        </linearGradient>
      </defs>
      <Stars pts={[[20, 16], [100, 10], [246, 30], [170, 18]]} />
      {/* steps */}
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <rect x={94 + k * 30} y={130 - k * 18} width="30" height={18 + k * 18} fill={c} fillOpacity={0.12 + k * 0.12} stroke={c} strokeOpacity="0.5" />
          <text x={109 + k * 30} y={143 - k * 18} textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#d1fae5">{["질문", "과정", "결과"][k]}</text>
        </g>
      ))}
      {/* rocket */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 6;0 -6;0 6" dur="2.4s" repeatCount="indefinite" />
        <path d="M212 26 C224 40, 226 66, 222 84 H202 C198 66, 200 40, 212 26 Z" fill="#f9fafb" stroke={c} strokeWidth="2" />
        <circle cx="212" cy="54" r="7" fill={BG} stroke={c} strokeWidth="2" />
        <path d="M202 72 L192 90 L203 84 Z M222 72 L232 90 L221 84 Z" fill={c} />
        <path d="M205 86 Q212 112 219 86 Z" fill="url(#st4-flame)">
          <animate attributeName="d" values="M205 86 Q212 112 219 86 Z;M205 86 Q212 104 219 86 Z;M205 86 Q212 112 219 86 Z" dur="0.4s" repeatCount="indefinite" />
        </path>
      </g>
      <path d="M160 90 Q186 80 196 70" fill="none" stroke={c} strokeWidth="1.5" strokeDasharray="3 4">
        <animate attributeName="stroke-dashoffset" from="14" to="0" dur="1s" repeatCount="indefinite" />
      </path>
      <Kid x={46} y={150} s={0.82} arm="cheer" />
      <Robo x={168} y={150} s={0.66} color={c} arm="cheer" />
      <rect x="8" y="152" width="244" height="16" rx="8" fill={c} />
      <text x="130" y="163.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill={BG}>세상에 쓰이는 결과물을 만든다</text>
    </svg>
  )
}

const scenes = [EraScene, WorldScene, KoreaScene, ActionScene]

/** 책의 목차 — 전체(시대)에서 세부(우리의 준비)로 이어지는 4개 파트 */
export function StoryToc({ parts }: { parts: StoryPart[] }) {
  return (
    <section className="border-b border-white/5 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <p className="mb-3 text-center text-sm font-semibold tracking-widest text-violet-400">CONTENTS</p>
        <h2 className="mb-10 text-center text-2xl font-bold text-white md:text-3xl break-keep">
          넓은 세상에서 시작해, 우리 아이의 준비로 좁혀 갑니다
        </h2>
        <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-violet-500/10 via-violet-500/50 to-fuchsia-500/10 lg:block" />
          {parts.map((p, i) => {
            const Scene = scenes[i]
            const c = partColors[i]
            return (
              <li key={p.id} className="relative flex flex-col">
                <a href={`#${p.anchors[0]}`} className="relative mx-auto mb-4 flex h-10 w-fit items-center rounded-full border bg-gray-950 px-4 text-xs font-bold tracking-widest transition hover:bg-white/5" style={{ borderColor: `${c}66`, color: c }}>
                  {p.no}
                </a>
                <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border bg-white/[0.02] transition hover:-translate-y-1 hover:bg-white/[0.04]" style={{ borderColor: `${c}40` }}>
                  <a href={`#${p.anchors[0]}`} className="block border-b px-2 pt-3" style={{ borderColor: `${c}26`, background: `linear-gradient(180deg, ${c}14, transparent)` }}>
                    <Scene />
                  </a>
                  <div className="p-5">
                    <a href={`#${p.anchors[0]}`} className="mb-3 block font-bold text-white hover:text-violet-200 break-keep">{p.title}</a>
                    <ul className="space-y-1.5">
                      {p.chapters.map((ch, j) => (
                        <li key={ch}>
                          <a href={`#${p.anchors[j]}`} className="text-sm text-gray-400 transition hover:text-white break-keep">{ch}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
