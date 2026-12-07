/** 01 개념 섹션 카드용 커스텀 SVG 일러스트 (의도·선택·반복 / 오케스트라 용어) */

type ArtProps = { color: string }
const box = "h-auto w-full"

/* ── 사람이 맡는 세 가지 ───────────────────────── */

/** 의도: 과녁 + 화살 + 메모 (무엇을·누구를·왜) */
function IntentArt({ color }: ArtProps) {
  return (
    <svg viewBox="0 0 240 110" className={box} aria-hidden>
      <rect x="14" y="22" width="78" height="66" rx="8" fill={`${color}14`} stroke={`${color}55`} />
      {["무엇을", "누구를", "왜"].map((t, i) => (
        <g key={t}>
          <circle cx="26" cy={40 + i * 18} r="3" fill={color} />
          <text x="34" y={44 + i * 18} fontSize="11" fill="#d1d5db" fontWeight="600">{t}</text>
        </g>
      ))}
      {[34, 24, 14].map((r, i) => (
        <circle key={r} cx="175" cy="55" r={r} fill={i === 2 ? `${color}55` : "none"} stroke={color} strokeOpacity={0.35 + i * 0.25} strokeWidth="2" />
      ))}
      <circle cx="175" cy="55" r="4" fill="#fff" />
      <path d="M100 55 H168" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M100 55 l-8 -6 M100 55 l-8 6" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M168 55 l-8 -5 v10 z" fill="#fff" />
    </svg>
  )
}

/** 선택: 여러 안 중 하나에 체크 + 이유 메모 */
function ChoiceArt({ color }: ArtProps) {
  return (
    <svg viewBox="0 0 240 110" className={box} aria-hidden>
      {[0, 1, 2].map((i) => {
        const x = 14 + i * 58
        const on = i === 1
        return (
          <g key={i} opacity={on ? 1 : 0.45}>
            <rect x={x} y={on ? 14 : 22} width="50" height="62" rx="7" fill={on ? `${color}22` : "#ffffff08"} stroke={on ? color : "#ffffff30"} strokeWidth={on ? 2 : 1} />
            <text x={x + 25} y={on ? 34 : 42} fontSize="10" textAnchor="middle" fill="#9ca3af" fontWeight="700">{`안 ${"ABC"[i]}`}</text>
            <rect x={x + 9} y={on ? 42 : 50} width="32" height="4" rx="2" fill="#ffffff30" />
            <rect x={x + 9} y={on ? 51 : 59} width="22" height="4" rx="2" fill="#ffffff20" />
            {on && (
              <g>
                <circle cx={x + 44} cy="16" r="10" fill={color} />
                <path d={`M${x + 39} 16 l4 4 l7 -8`} stroke="#0b0b12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </g>
            )}
          </g>
        )
      })}
      <path d="M97 80 v8 h85" stroke={color} strokeDasharray="3 4" fill="none" />
      <rect x="186" y="66" width="46" height="36" rx="5" fill="#fef3c7" transform="rotate(4 209 84)" />
      <text x="209" y="82" fontSize="9" textAnchor="middle" fill="#78350f" fontWeight="700" transform="rotate(4 209 84)">이유</text>
      <rect x="196" y="88" width="26" height="3" rx="1.5" fill="#78350f66" transform="rotate(4 209 84)" />
    </svg>
  )
}

/** 반복: 순환 화살표 + 점점 좋아지는 결과물 */
function IterateArt({ color }: ArtProps) {
  return (
    <svg viewBox="0 0 240 110" className={box} aria-hidden>
      <path d="M48 30 A28 28 0 1 1 22 62" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <path d="M48 22 l8 8 l-10 5" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="48" y="62" fontSize="11" textAnchor="middle" fill="#fff" fontWeight="800">다시</text>
      {[0, 1, 2].map((i) => {
        const x = 100 + i * 46
        const h = 26 + i * 18
        return (
          <g key={i}>
            <rect x={x} y={92 - h} width="34" height={h} rx="5" fill={color} fillOpacity={0.25 + i * 0.3} stroke={color} strokeOpacity="0.7" />
            <text x={x + 17} y="104" fontSize="9" textAnchor="middle" fill="#9ca3af">{`v${i + 1}`}</text>
          </g>
        )
      })}
      <path d="M200 18 l3 6 6 1 -4.5 4.5 1 6.5 -5.5 -3 -5.5 3 1 -6.5 -4.5 -4.5 6 -1z" fill="#fde047" />
    </svg>
  )
}

const ROLE_ART: Record<string, (p: ArtProps) => React.JSX.Element> = { 의도: IntentArt, 선택: ChoiceArt, 반복: IterateArt }

export function RoleArt({ title, color }: { title: string; color: string }) {
  const Art = ROLE_ART[title]
  return Art ? <Art color={color} /> : null
}

/* ── 오케스트라 용어 ─────────────────────────── */

const G = (p: { children: React.ReactNode }) => (
  <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden>{p.children}</svg>
)

const ANALOGY_ART: Record<string, (p: ArtProps) => React.JSX.Element> = {
  // 지휘자: 사람 + 지휘봉
  지휘자: ({ color }) => (
    <G>
      <circle cx="26" cy="18" r="8" fill={color} />
      <path d="M12 54 q2 -22 14 -22 q12 0 14 22z" fill={color} fillOpacity="0.85" />
      <path d="M36 34 L54 12" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
      <circle cx="54" cy="12" r="2.5" fill="#fff" />
      <path d="M48 24 q6 2 8 8 M44 18 q4 -6 10 -6" stroke="#fde04788" strokeWidth="1.5" fill="none" strokeDasharray="2 3" />
    </G>
  ),
  // 연주자: 여러 AI 봇
  연주자: ({ color }) => (
    <G>
      {[[18, 22], [46, 22], [32, 44]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 10} y={y - 8} width="20" height="16" rx="5" fill={color} fillOpacity={0.4 + i * 0.25} stroke={color} />
          <circle cx={x - 4} cy={y} r="2" fill="#0b0b12" />
          <circle cx={x + 4} cy={y} r="2" fill="#0b0b12" />
          <path d={`M${x} ${y - 8} v-4`} stroke={color} strokeWidth="1.5" />
          <circle cx={x} cy={y - 13} r="1.8" fill={color} />
        </g>
      ))}
    </G>
  ),
  // 악보: 오선 + 단계 노드
  악보: ({ color }) => (
    <G>
      {[18, 26, 34, 42, 50].map((y) => <path key={y} d={`M6 ${y} H58`} stroke="#ffffff30" />)}
      <path d="M12 42 L26 30 L40 38 L54 20" stroke={color} strokeWidth="2" fill="none" />
      {[[12, 42], [26, 30], [40, 38], [54, 20]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="5" ry="4" fill={color} transform={`rotate(-20 ${x} ${y})`} />
      ))}
    </G>
  ),
  // 리허설: 빨간 펜 수정 + 체크
  리허설: ({ color }) => (
    <G>
      <rect x="10" y="8" width="36" height="48" rx="4" fill="#ffffff0d" stroke={`${color}88`} />
      {[18, 27, 36, 45].map((y, i) => <path key={y} d={`M16 ${y} H${i === 1 ? 40 : 34}`} stroke="#ffffff40" strokeWidth="2.5" strokeLinecap="round" />)}
      <path d="M14 27 H42" stroke="#f87171" strokeWidth="2" />
      <path d="M38 50 L56 32" stroke={color} strokeWidth="4" strokeLinecap="round" />
      <path d="M56 32 l3 -3" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <circle cx="50" cy="14" r="8" fill={color} />
      <path d="M46 14 l3 3 l5 -6" stroke="#0b0b12" strokeWidth="2" fill="none" strokeLinecap="round" />
    </G>
  ),
  // 정기 공연: 달력 + 반복 화살표
  "정기 공연": ({ color }) => (
    <G>
      <rect x="8" y="12" width="40" height="40" rx="5" fill="#ffffff0d" stroke={`${color}88`} />
      <rect x="8" y="12" width="40" height="10" rx="5" fill={color} fillOpacity="0.6" />
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
        <rect key={`${r}${c}`} x={14 + c * 11} y={27 + r * 8} width="6" height="5" rx="1" fill={c === 1 ? color : "#ffffff30"} />
      )))}
      <circle cx="48" cy="46" r="11" fill="#0b0b12" stroke={color} strokeWidth="2" />
      <path d="M43 46 a5 5 0 1 1 2 4" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M43 42 v4 h4" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
    </G>
  ),
}

export function AnalogyArt({ term, color }: { term: string; color: string }) {
  const Art = ANALOGY_ART[term]
  return Art ? <Art color={color} /> : null
}
