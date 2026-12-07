/** 하나의 질문 → 논·서술 5단계 → 5개 프로젝트 결과물 */
type Item = { essay: string; project: string; lang: string; color: string }

const BG = "#0b0b12"
const mono = { fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }
const examples = ["환기가 필요하다", "1,240ppm 측정", "쉬는 시간, 창문 열기!", "환기 알림 앱", "CO₂ 측정기 제작"]

/** 결과물 목업 (좌상단 원점, 150×120) */
function Mock({ i, c }: { i: number; c: string }) {
  if (i === 0)
    return (
      <g>
        <rect x="22" y="0" width="106" height="120" rx="5" fill="#f8fafc" />
        <text x="32" y="16" fontSize="6.5" fontWeight="800" fill="#7c3aed">소논문</text>
        <text x="32" y="30" fontSize="9" fontWeight="800" fill="#1f2937">교실 CO₂와 집중도</text>
        <rect x="32" y="36" width="86" height="1" fill="#cbd5e1" />
        {[0, 1, 2].map((k) => <rect key={k} x="32" y={42 + k * 7} width={[86, 78, 60][k]} height="3" rx="1.5" fill="#cbd5e1" />)}
        <rect x="32" y="66" width="86" height="44" rx="3" fill="#f1f5f9" />
        <path d="M38 104 V72 M38 104 H112" stroke="#94a3b8" />
        {[[46, 80], [56, 86], [66, 84], [76, 92], [88, 94], [100, 100]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="2.2" fill={c} />)}
        <path d="M42 76 L108 102" stroke="#7c3aed" strokeDasharray="3 2" />
      </g>
    )
  if (i === 1)
    return (
      <g>
        <rect x="6" y="0" width="138" height="120" rx="9" fill="#0e1a12" stroke={c} strokeOpacity="0.7" />
        <text x="16" y="18" fontSize="9" fontWeight="800" fill="#f9fafb">측정 리포트</text>
        <text x="134" y="18" textAnchor="end" fontSize="7" fill={c}>2주 · 3개 반</text>
        <path d="M16 50 H134" stroke="#f87171" strokeDasharray="3 3" />
        <text x="134" y="46" textAnchor="end" fontSize="6.5" fill="#fca5a5">권고 1,000</text>
        {[["1반", 52, "1,180"], ["2반", 70, "1,420"], ["3반", 38, "960"]].map(([n, h, v], k) => (
          <g key={n as string}>
            <rect x={30 + k * 36} y={100 - (h as number)} width="22" height={h as number} rx="3" fill={c} fillOpacity={0.5 + k * 0.15}>
              <animate attributeName="height" values={`0;${h}`} dur="1.4s" begin={`${k * 0.2}s`} fill="freeze" />
              <animate attributeName="y" values={`100;${100 - (h as number)}`} dur="1.4s" begin={`${k * 0.2}s`} fill="freeze" />
            </rect>
            <text x={41 + k * 36} y={95 - (h as number)} textAnchor="middle" fontSize="7" fontWeight="700" fill="#e5e7eb">{v}</text>
            <text x={41 + k * 36} y="112" textAnchor="middle" fontSize="7.5" fill="#9ca3af">{n}</text>
          </g>
        ))}
      </g>
    )
  if (i === 2)
    return (
      <g>
        <rect x="42" y="0" width="66" height="120" rx="13" fill="#05050a" stroke={c} strokeWidth="1.6" />
        <rect x="47" y="5" width="56" height="110" rx="9" fill={c} fillOpacity="0.16" />
        <rect x="58" y="20" width="34" height="38" rx="2" fill="#7dd3fc" fillOpacity="0.35" stroke="#f9fafb" strokeWidth="1.5" />
        <path d="M75 20 V58 M58 39 H92" stroke="#f9fafb" strokeWidth="1.5" />
        {[0, 1].map((k) => (
          <path key={k} d={`M95 ${30 + k * 12} q5 -3 10 0`} fill="none" stroke="#f9fafb" strokeWidth="1.5" strokeLinecap="round">
            <animate attributeName="opacity" values="0;1;0" dur="1.6s" begin={`${k * 0.4}s`} repeatCount="indefinite" />
          </path>
        ))}
        <circle cx="75" cy="74" r="9" fill="#000" fillOpacity="0.5" stroke="#fff" strokeOpacity="0.6" />
        <path d="M72 70 L80 74 L72 78 Z" fill="#fff" />
        <rect x="51" y="90" width="48" height="14" rx="4" fill="#000" fillOpacity="0.7" />
        <text x="75" y="99.5" textAnchor="middle" fontSize="6" fontWeight="800" fill="#fff">창문 열기 챌린지</text>
        <text x="98" y="14" textAnchor="end" fontSize="6" fontWeight="700" fill="#fff" style={mono}>0:30</text>
      </g>
    )
  if (i === 3)
    return (
      <g>
        <rect x="6" y="4" width="138" height="112" rx="9" fill="#0e0e18" stroke={c} strokeOpacity="0.8" />
        <rect x="6" y="4" width="138" height="15" rx="7.5" fill={c} fillOpacity="0.25" />
        {[0, 1, 2].map((k) => <circle key={k} cx={15 + k * 7} cy="11.5" r="2.2" fill={c} />)}
        <text x="88" y="14.5" textAnchor="middle" fontSize="6.5" fill="#c7d2fe" style={mono}>air-alert.app</text>
        <text x="16" y="34" fontSize="7" fill="#9ca3af">2학년 3반 · 지금</text>
        <text x="16" y="58" fontSize="21" fontWeight="800" fill="#fff">1,240<tspan fontSize="8" fill="#fca5a5"> ppm</tspan></text>
        <rect x="16" y="66" width="118" height="5" rx="2.5" fill="#fff" fillOpacity="0.1" />
        <rect x="16" y="66" width="88" height="5" rx="2.5" fill="#f87171" />
        <rect x="16" y="80" width="118" height="24" rx="7" fill="#f87171" fillOpacity="0.16" stroke="#f87171" strokeOpacity="0.7">
          <animate attributeName="fill-opacity" values="0.1;0.32;0.1" dur="1.6s" repeatCount="indefinite" />
        </rect>
        <text x="75" y="95.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fecaca">지금 환기하세요 🔔</text>
      </g>
    )
  return (
    <g>
      <rect x="8" y="14" width="134" height="96" rx="9" fill="#064e3b" stroke={c} strokeWidth="1.6" />
      {Array.from({ length: 11 }).map((_, k) => <circle key={k} cx={18 + k * 11.4} cy="22" r="1.7" fill="#fbbf24" />)}
      <rect x="20" y="32" width="64" height="34" rx="3" fill={BG} stroke={c} />
      <text x="52" y="45" textAnchor="middle" fontSize="6.5" fill="#67e8f9" style={mono}>CO2 ppm</text>
      <text x="52" y="60" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ecfeff" style={mono}>1240</text>
      <rect x="94" y="32" width="36" height="34" rx="3" fill="#e5e7eb" />
      <circle cx="112" cy="49" r="10" fill="#94a3b8" />
      <circle cx="112" cy="49" r="4" fill="#475569" />
      <rect x="20" y="74" width="48" height="28" rx="3" fill="#1e293b" />
      <text x="44" y="91" textAnchor="middle" fontSize="7" fontWeight="700" fill="#e2e8f0">Arduino</text>
      <circle cx="88" cy="88" r="6" fill="#f87171"><animate attributeName="opacity" values="1;0.25;1" dur="1.2s" repeatCount="indefinite" /></circle>
      <circle cx="106" cy="88" r="6" fill="#fbbf24" fillOpacity="0.4" />
      <circle cx="124" cy="88" r="6" fill="#34d399" fillOpacity="0.4" />
    </g>
  )
}

export function EssayFiveSvg({ items }: { items: Item[] }) {
  const W = 900, cx = W / 2
  const xs = items.map((_, i) => 90 + i * 180)
  return (
    <svg viewBox={`0 0 ${W} 520`} className="h-auto w-full" style={{ fontFamily: "inherit" }} role="img" aria-label="우리 교실 공기 괜찮을까라는 하나의 탐구 질문이 주장, 근거, 설득, 대안, 실증의 다섯 단계를 거쳐 소논문, 측정 리포트, 캠페인 영상, 환기 알림 앱, 아두이노 측정기라는 다섯 결과물이 되고, 다섯 언어가 하나의 융합 지식으로 모이는 모습">
      <defs>
        <linearGradient id="e5line" x1="0" x2="1">
          {items.map((it, i) => <stop key={it.essay} offset={i / (items.length - 1)} stopColor={it.color} />)}
        </linearGradient>
        <radialGradient id="e5glow"><stop offset="0" stopColor="#a78bfa" stopOpacity="0.45" /><stop offset="1" stopColor="#a78bfa" stopOpacity="0" /></radialGradient>
        <radialGradient id="e5core" cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#f5f3ff" /><stop offset="0.5" stopColor="#a78bfa" /><stop offset="1" stopColor="#4c1d95" />
        </radialGradient>
        <filter id="e5soft" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#000" floodOpacity="0.5" /></filter>
      </defs>

      {/* 하나의 질문 */}
      <circle cx={cx} cy="40" r="80" fill="url(#e5glow)" />
      <rect x={cx - 160} y="12" width="320" height="56" rx="28" fill="#0b0f1a" stroke="#a78bfa" strokeWidth="2" />
      <text x={cx} y="34" textAnchor="middle" fontSize="10" fontWeight="800" letterSpacing="1.5" fill="#c4b5fd">하나의 탐구 질문</text>
      <text x={cx} y="55" textAnchor="middle" fontSize="17" fontWeight="800" fill="#ffffff">우리 교실 공기, 괜찮을까?</text>

      {xs.map((x, i) => {
        const d = `M${cx} 68 C ${cx} 100, ${x} 92, ${x} 112`
        return (
          <g key={i}>
            <path d={d} fill="none" stroke={items[i].color} strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="3 5" />
            <circle r="3" fill={items[i].color}><animateMotion dur="2s" begin={`${i * 0.3}s`} repeatCount="indefinite" path={d} /></circle>
          </g>
        )
      })}

      {/* 논·서술 체인 */}
      <line x1={xs[0]} y1="136" x2={xs[xs.length - 1]} y2="136" stroke="url(#e5line)" strokeWidth="3" strokeOpacity="0.6" />
      {items.map((it, i) => (
        <g key={it.essay}>
          <rect x={xs[i] - 66} y="112" width="132" height="58" rx="14" fill="#030712" stroke={it.color} strokeWidth="2" />
          <rect x={xs[i] - 66} y="112" width="132" height="58" rx="14" fill={it.color} fillOpacity="0.08" />
          <circle cx={xs[i] - 48} cy="130" r="10" fill={it.color} />
          <text x={xs[i] - 48} y="134" textAnchor="middle" fontSize="10" fontWeight="800" fill={BG}>{i + 1}</text>
          <text x={xs[i] - 32} y="135" fontSize="16" fontWeight="800" fill={it.color}>{it.essay}</text>
          <text x={xs[i]} y="158" textAnchor="middle" fontSize="10" fontWeight="600" fill="#e5e7eb">“{examples[i]}”</text>
          <path d={`M${xs[i]} 172 V192`} stroke={it.color} strokeWidth="2" strokeDasharray="2 3" />
          <path d={`M${xs[i] - 5} 187 l5 7 5 -7`} fill="none" stroke={it.color} strokeWidth="2" />
        </g>
      ))}

      {/* 결과물 목업 */}
      {items.map((it, i) => (
        <g key={it.project}>
          <ellipse cx={xs[i]} cy="262" rx="78" ry="70" fill={it.color} fillOpacity="0.1" />
          <g transform={`translate(${xs[i] - 75} 200)`} filter="url(#e5soft)">
            <animateTransform attributeName="transform" type="translate" values={`${xs[i] - 75} 200;${xs[i] - 75} 195;${xs[i] - 75} 200`} dur={`${3 + i * 0.3}s`} repeatCount="indefinite" />
            <Mock i={i} c={it.color} />
          </g>
          <rect x={xs[i] - 50} y="334" width="100" height="26" rx="13" fill={it.color} />
          <text x={xs[i]} y="351.5" textAnchor="middle" fontSize="13" fontWeight="800" fill={BG}>{it.project}</text>
          <text x={xs[i]} y="378" textAnchor="middle" fontSize="11" fill="#9ca3af">{it.lang}</text>
        </g>
      ))}

      {/* 융합 */}
      {xs.map((x, i) => {
        const d = `M${x} 388 C ${x} 430, ${cx} 410, ${cx} 448`
        return (
          <g key={i}>
            <path d={d} fill="none" stroke={items[i].color} strokeWidth="1.8" strokeOpacity="0.6" />
            <circle r="3" fill={items[i].color}><animateMotion dur="2.2s" begin={`${i * 0.3}s`} repeatCount="indefinite" path={d} /></circle>
          </g>
        )
      })}
      <circle cx={cx} cy="472" r="40" fill="url(#e5glow)" />
      <circle cx={cx} cy="472" r="26" fill="url(#e5core)" stroke="#f5f3ff" strokeWidth="2">
        <animate attributeName="r" values="24;28;24" dur="2.6s" repeatCount="indefinite" />
      </circle>
      <text x={cx} y="470" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1e1b4b">융합</text>
      <text x={cx} y="482" textAnchor="middle" fontSize="8" fontWeight="800" fill="#1e1b4b">지식</text>
      <text x={cx - 50} y="476" textAnchor="end" fontSize="12" fontWeight="700" fill="#c4b5fd">다섯 가지 언어가 엮여</text>
      <text x={cx + 50} y="476" fontSize="12" fontWeight="700" fill="#c4b5fd">하나의 융합 지식으로</text>
    </svg>
  )
}
