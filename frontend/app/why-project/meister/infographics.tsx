/** 마이스터고 · 특성화고 — 입학 · 취업 · 상위 20% · 대입 인포그래픽 */

const T = { fg: "#f3f4f6", mute: "#9ca3af", dim: "#6b7280", line: "#374151", bg: "#0b0f1a" }
const V = "#a78bfa", S = "#38bdf8", G = "#34d399", Y = "#fbbf24", P = "#f472b6"

/* ───────── 03 입학 전형: 중3 가을 달력 + 반영 비중 ───────── */
export function AdmissionCalendarSvg() {
  const months = [
    { m: "10월", x: 150, c: V, title: "마이스터고", sub: "전국 단위 · 전기", tag: "1차 기회", w: [["내신", 45, V], ["면접", 35, "#c4b5fd"], ["자소서·적성", 20, "#ddd6fe"]] },
    { m: "11월", x: 450, c: S, title: "특성화고 특별전형", sub: "지역 단위 · 미래인재 등", tag: "2차 기회", w: [["내신", 60, S], ["면접·학업계획", 30, "#7dd3fc"], ["출결", 10, "#bae6fd"]] },
    { m: "12월", x: 750, c: G, title: "특성화고 일반전형", sub: "지역 단위 · 내신 중심", tag: "3차 기회", w: [["내신", 85, G], ["출결", 15, "#a7f3d0"]] },
  ] as const
  const looks = [
    { x: 120, label: "왜 이 분야?", q: "\"이 학과를 고른 계기는?\"", icon: "?" },
    { x: 340, label: "수학 · 과학", q: "\"좋아하는 단원은?\"", icon: "∑" },
    { x: 560, label: "출결 · 인성", q: "\"지각·결석 사유는?\"", icon: "✓" },
    { x: 780, label: "만들어 본 것", q: "\"직접 만든 작품은?\"", icon: "⚙" },
  ]
  // 9월~1월 주 단위 눈금 (x: 40 → 860)
  const span = ["9월", "10월", "11월", "12월", "1월"]
  const mx = (i: number) => 40 + i * 205
  const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
    const p = (a: number) => [cx + r * Math.cos((a - 90) * Math.PI / 180), cy + r * Math.sin((a - 90) * Math.PI / 180)]
    const [x0, y0] = p(a0), [x1, y1] = p(a1)
    return `M${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`
  }
  return (
    <svg viewBox="0 0 900 600" className="h-auto w-full" role="img" aria-label="중3 가을 고입 일정, 전형별 반영 비중, 탈락 시 다음 기회, 면접 공통 질문">
      <defs>
        <linearGradient id="ac-track" x1="0" x2="1"><stop offset="0" stopColor="#4b5563" /><stop offset="0.3" stopColor={V} /><stop offset="0.6" stopColor={S} /><stop offset="0.85" stopColor={G} /><stop offset="1" stopColor="#4b5563" /></linearGradient>
        <pattern id="ac-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke={Y} strokeOpacity="0.35" strokeWidth="2" /></pattern>
        <marker id="ac-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill={P} /></marker>
      </defs>

      {/* 월 · 주 눈금 */}
      <text x="40" y="22" fontSize="12" fontWeight="700" fill={T.mute}>중3 가을 → 겨울</text>
      <rect x={mx(0)} y="40" width="170" height="16" rx="8" fill="url(#ac-hatch)" stroke={Y} strokeOpacity="0.5" />
      <text x={mx(0) + 85} y="52" textAnchor="middle" fontSize="10" fontWeight="700" fill={Y}>원서 준비 · 자소서 · 면접 연습</text>
      <rect x="40" y="76" width="820" height="8" rx="4" fill="url(#ac-track)" />
      {span.map((s, i) => (
        <g key={s}>
          <line x1={mx(i)} y1="70" x2={mx(i)} y2="92" stroke={T.mute} />
          <text x={mx(i)} y="108" textAnchor={i === 4 ? "end" : "start"} fontSize="11" fill={T.dim}>{s}</text>
          {i < 4 && [1, 2, 3].map((w) => <line key={w} x1={mx(i) + w * 51} y1="74" x2={mx(i) + w * 51} y2="86" stroke="#030712" strokeOpacity="0.6" />)}
        </g>
      ))}
      {/* 합격 발표 마커 */}
      {[{ x: 330, c: V }, { x: 560, c: S }, { x: 800, c: G }].map((r, i) => (
        <g key={i} transform={`translate(${r.x} 80)`}>
          <path d="M0 -14 L6 -6 L0 2 L-6 -6 Z" fill={r.c} stroke="#030712" />
        </g>
      ))}
      <text x="860" y="130" textAnchor="end" fontSize="10" fill={T.dim}>◆ 합격 발표 (대략)</text>

      {/* 전형 카드 */}
      {months.map((mo, mi) => {
        let acc = 0
        const cy = 250
        return (
          <g key={mo.m}>
            <line x1={mo.x} y1="84" x2={mo.x} y2="146" stroke={mo.c} strokeDasharray="3 4" />
            <rect x={mo.x - 135} y="146" width="270" height="230" rx="20" fill={T.bg} stroke={mo.c} strokeOpacity="0.6" />
            <rect x={mo.x - 135} y="146" width="270" height="6" rx="3" fill={mo.c} />
            <rect x={mo.x - 118} y="164" width="58" height="22" rx="11" fill={mo.c} />
            <text x={mo.x - 89} y="179" textAnchor="middle" fontSize="12" fontWeight="800" fill="#030712">{mo.m}</text>
            <text x={mo.x + 118} y="179" textAnchor="end" fontSize="10.5" fontWeight="700" fill={mo.c}>{mo.tag}</text>
            <text x={mo.x - 118} y="210" fontSize="16" fontWeight="800" fill={T.fg}>{mo.title}</text>
            <text x={mo.x - 118} y="228" fontSize="11" fill={T.mute}>{mo.sub}</text>
            {/* 도넛 */}
            <circle cx={mo.x - 66} cy={cy + 52} r="40" fill="none" stroke="#1f2937" strokeWidth="14" />
            {mo.w.map(([k, v, c]) => {
              const a0 = acc * 3.6, a1 = (acc + v) * 3.6 - 2
              acc += v
              return <path key={k} d={arc(mo.x - 66, cy + 52, 40, a0, a1)} fill="none" stroke={c} strokeWidth="14" />
            })}
            <text x={mo.x - 66} y={cy + 50} textAnchor="middle" fontSize="18" fontWeight="800" fill={mo.c}>{mo.w[0][1]}%</text>
            <text x={mo.x - 66} y={cy + 66} textAnchor="middle" fontSize="10" fill={T.mute}>내신</text>
            {/* 범례 + 미니 막대 */}
            {mo.w.map(([k, v, c], i) => (
              <g key={k} transform={`translate(${mo.x - 12} ${cy + 22 + i * 30})`}>
                <rect width="10" height="10" rx="2" fill={c} />
                <text x="16" y="9" fontSize="11.5" fill="#d1d5db">{k}</text>
                <rect y="15" width="118" height="5" rx="2.5" fill="#1f2937" />
                <rect y="15" width={1.18 * v} height="5" rx="2.5" fill={c} />
                <text x="118" y="9" textAnchor="end" fontSize="11" fontWeight="700" fill={c}>{v}%</text>
              </g>
            ))}
            {/* 다음 기회 화살표 */}
            {mi < 2 && (
              <g>
                <path d={`M${mo.x + 70} 382 C ${mo.x + 120} 420, ${mo.x + 180} 420, ${mo.x + 230} 382`} fill="none" stroke={P} strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#ac-arr)" />
                <text x={mo.x + 150} y="428" textAnchor="middle" fontSize="11" fontWeight="700" fill={P}>불합격해도 다음 기회</text>
              </g>
            )}
          </g>
        )
      })}
      <text x="450" y="452" textAnchor="middle" fontSize="11" fill={T.dim}>※ 여러 학교 요강을 묶은 대략적 경향 — 학교마다 다르니 지원 학교 요강을 꼭 확인</text>

      {/* 면접관이 보는 4가지 */}
      <line x1="40" y1="470" x2="860" y2="470" stroke={T.line} strokeDasharray="2 6" />
      <text x="450" y="496" textAnchor="middle" fontSize="15" fontWeight="700" fill={Y}>면접관이 공통으로 묻는 4가지</text>
      {looks.map((l) => (
        <g key={l.label} transform={`translate(${l.x} 545)`}>
          <rect x="-100" y="-32" width="200" height="64" rx="14" fill={`${Y}0d`} stroke={Y} strokeOpacity="0.4" />
          <circle cx="-70" cy="0" r="20" fill={`${Y}22`} stroke={Y} />
          <text x="-70" y="7" textAnchor="middle" fontSize="18" fontWeight="800" fill={Y}>{l.icon}</text>
          <text x="-40" y="-4" fontSize="13.5" fontWeight="700" fill={T.fg}>{l.label}</text>
          <text x="-40" y="15" fontSize="10.5" fill={T.mute}>{l.q}</text>
        </g>
      ))}
    </svg>
  )
}

/* ───────── 06 취업: 졸업생 100명 + 대기업 깔때기 ───────── */
export function CareerFunnelSvg() {
  const dots = Array.from({ length: 100 }, (_, i) => i)
  const color = (i: number) => (i < 73 ? G : i < 90 ? S : "#4b5563")
  const steps = [
    { label: "학교 추천", sub: "내신 · 자격증 · 출결 · 대회", w: 300 },
    { label: "서류 · 인적성(NCS)", sub: "직무 · 기초능력", w: 230 },
    { label: "직무 · 인성 면접", sub: "만든 것을 설명", w: 160 },
    { label: "합격", sub: "", w: 90 },
  ]
  const firms = [
    { y: 70, c: V, f: "반도체 · 전자", n: "삼성전자 DS · SK하이닉스 · 세메스" },
    { y: 150, c: Y, f: "전기 · 에너지", n: "한국전력 · 한수원 · 가스공사" },
    { y: 230, c: P, f: "방산 · 항공", n: "LIG넥스원 · 한화시스템 · KAI" },
    { y: 310, c: S, f: "SW · IT", n: "EA스포츠 · 뤼튼 · 국민 · 신한은행" },
  ]
  return (
    <svg viewBox="0 0 960 400" className="h-auto w-full" role="img" aria-label="마이스터고 졸업생 100명의 진로와 대기업 채용 단계">
      <text x="130" y="40" textAnchor="middle" fontSize="15" fontWeight="700" fill={T.fg}>마이스터고 졸업생 100명</text>
      {dots.map((i) => (
        <circle key={i} cx={40 + (i % 10) * 20} cy={70 + Math.floor(i / 10) * 20} r="7" fill={color(i)} />
      ))}
      {[[G, "취업 73"], [S, "진학 · 군 등"], ["#4b5563", "기타"]].map(([c, l], i) => (
        <g key={l}>
          <circle cx={46 + i * 82} cy="290" r="6" fill={c} />
          <text x={56 + i * 82} y="294" fontSize="11" fill="#d1d5db">{l}</text>
        </g>
      ))}
      <text x="130" y="318" textAnchor="middle" fontSize="10" fill={T.dim}>교육부 2025 직업계고 취업통계 · 마이스터고 73.1%</text>
      <path d="M240 160 C 270 160, 270 160, 300 160" stroke={G} strokeWidth="3" markerEnd="url(#cfA)" />
      <defs>
        <marker id="cfA" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill={G} /></marker>
      </defs>
      {/* 깔때기 */}
      {steps.map((s, i) => {
        const cx = 470, y = 50 + i * 80
        return (
          <g key={s.label}>
            <path d={`M${cx - s.w / 2} ${y} L${cx + s.w / 2} ${y} L${cx + (steps[i + 1]?.w ?? s.w) / 2} ${y + 70} L${cx - (steps[i + 1]?.w ?? s.w) / 2} ${y + 70} Z`}
              fill={i === 3 ? G : `${G}${["33", "26", "1a", ""][i]}`} stroke={G} strokeOpacity="0.6" />
            <text x={cx} y={y + 32} textAnchor="middle" fontSize="15" fontWeight="800" fill={i === 3 ? "#030712" : T.fg}>{s.label}</text>
            {s.sub && <text x={cx} y={y + 52} textAnchor="middle" fontSize="11" fill={T.mute}>{s.sub}</text>}
          </g>
        )
      })}
      <text x="470" y="390" textAnchor="middle" fontSize="12" fontWeight="700" fill={Y}>첫 관문은 학교 추천 — 1학년 성적부터 쌓입니다</text>
      {/* 기업 */}
      {firms.map((f) => (
        <g key={f.f}>
          <path d={`M520 340 C 600 340, 620 ${f.y + 25}, 680 ${f.y + 25}`} fill="none" stroke={f.c} strokeOpacity="0.5" strokeWidth="2" strokeDasharray="3 5" />
          <rect x="680" y={f.y} width="250" height="52" rx="14" fill={T.bg} stroke={f.c} />
          <text x="698" y={f.y + 22} fontSize="13" fontWeight="800" fill={f.c}>{f.f}</text>
          <text x="698" y={f.y + 40} fontSize="12" fill="#d1d5db">{f.n}</text>
        </g>
      ))}
    </svg>
  )
}

/* ───────── 07 상위 20% 레이더 ───────── */
export function Top20RadarSvg({ traits }: { traits: { title: string; pct: number }[] }) {
  const cx = 450, cy = 230, R = 160
  const avg = [55, 35, 20, 70, 25, 30]
  const pt = (i: number, v: number) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / traits.length
    return [cx + Math.cos(a) * R * (v / 100), cy + Math.sin(a) * R * (v / 100)] as const
  }
  const poly = (vals: number[]) => vals.map((v, i) => pt(i, v).join(",")).join(" ")
  return (
    <svg viewBox="0 0 900 470" className="h-auto w-full" role="img" aria-label="상위 20% 학생과 평균 학생의 역량 비교 레이더">
      {[25, 50, 75, 100].map((r) => (
        <polygon key={r} points={poly(traits.map(() => r))} fill="none" stroke={T.line} />
      ))}
      {traits.map((_, i) => {
        const [x, y] = pt(i, 100)
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={T.line} />
      })}
      <polygon points={poly(avg)} fill="#6b728033" stroke="#9ca3af" strokeWidth="2" strokeDasharray="5 5" />
      <polygon points={poly(traits.map((t) => t.pct))} fill={`${G}33`} stroke={G} strokeWidth="3" />
      {traits.map((t, i) => {
        const [x, y] = pt(i, t.pct)
        const [lx, ly] = pt(i, 122)
        const anchor = lx < cx - 10 ? "end" : lx > cx + 10 ? "start" : "middle"
        return (
          <g key={t.title}>
            <circle cx={x} cy={y} r="6" fill={G} />
            <text x={lx} y={ly} textAnchor={anchor} fontSize="15" fontWeight="700" fill={T.fg}>{i + 1}. {t.title}</text>
          </g>
        )
      })}
      <g transform="translate(40 420)">
        <rect width="16" height="16" rx="4" fill={`${G}55`} stroke={G} />
        <text x="24" y="13" fontSize="13" fill="#d1d5db">대기업 · 공기업 합격 상위 20%</text>
        <rect x="250" width="16" height="16" rx="4" fill="#6b728033" stroke="#9ca3af" strokeDasharray="3 3" />
        <text x="274" y="13" fontSize="13" fill="#d1d5db">평균적인 학생</text>
        <text x="820" y="13" textAnchor="end" fontSize="11" fill={T.dim}>현장 상담 경험 기반 경향 그림</text>
      </g>
    </svg>
  )
}

/* ───────── 08 선취업 후진학: 두 갈래 비교 ───────── */
export function CollegePathSvg() {
  return (
    <svg viewBox="0 0 960 420" className="h-auto w-full" role="img" aria-label="바로 진학과 선취업 후진학의 배움 선명도 비교">
      <defs>
        <linearGradient id="cpG" x1="0" x2="1"><stop offset="0" stopColor={S} /><stop offset="1" stopColor={G} /></linearGradient>
      </defs>
      {/* 시작 */}
      <circle cx="70" cy="210" r="40" fill={T.bg} stroke={V} strokeWidth="3" />
      <text x="70" y="206" textAnchor="middle" fontSize="15" fontWeight="800" fill={V}>고3</text>
      <text x="70" y="224" textAnchor="middle" fontSize="11" fill={T.mute}>졸업</text>
      {/* A: 바로 진학 */}
      <path d="M110 190 C 180 110, 230 90, 300 90 L 880 90" fill="none" stroke="#6b7280" strokeWidth="4" strokeDasharray="8 8" />
      <rect x="300" y="60" width="200" height="60" rx="16" fill={T.bg} stroke="#6b7280" />
      <text x="400" y="86" textAnchor="middle" fontSize="15" fontWeight="700" fill={T.fg}>바로 대학 진학</text>
      <text x="400" y="106" textAnchor="middle" fontSize="11" fill={T.mute}>특성화고졸 특별전형 · 수시</text>
      <g transform="translate(600 40)">
        <rect width="190" height="44" rx="22" fill="#1f2937" />
        <text x="95" y="28" textAnchor="middle" fontSize="13" fill="#d1d5db">"이걸 왜 배우지?"</text>
      </g>
      <text x="880" y="125" textAnchor="end" fontSize="12" fill={T.mute}>배움의 이유: 흐릿함</text>
      {/* B: 선취업 후진학 */}
      <path d="M110 230 C 180 310, 220 330, 280 330 L 880 330" fill="none" stroke="url(#cpG)" strokeWidth="6" />
      {[
        { x: 300, t: "스무 살 취업", s: "현장 경력 시작", c: S },
        { x: 530, t: "현장에서 질문", s: "\"이 불량은 왜 생기지?\"", c: Y },
        { x: 760, t: "재직자 전형 · 대학", s: "수능 없이 · 일하며 배움", c: G },
      ].map((n) => (
        <g key={n.t}>
          <rect x={n.x - 95} y="300" width="190" height="60" rx="16" fill={T.bg} stroke={n.c} strokeWidth="2" />
          <text x={n.x} y="326" textAnchor="middle" fontSize="15" fontWeight="800" fill={n.c}>{n.t}</text>
          <text x={n.x} y="346" textAnchor="middle" fontSize="11" fill="#d1d5db">{n.s}</text>
        </g>
      ))}
      {/* 선명도 막대 */}
      <text x="300" y="392" fontSize="12" fill={T.mute}>배울 이유의 선명도</text>
      <rect x="420" y="381" width="440" height="14" rx="7" fill="#1f2937" />
      <rect x="420" y="381" width="420" height="14" rx="7" fill="url(#cpG)" />
      <text x="880" y="392" textAnchor="end" fontSize="12" fontWeight="800" fill={G}>뚜렷함</text>
      <text x="480" y="215" textAnchor="middle" fontSize="22" fontWeight="900" fill={T.fg}>대학은 포기가 아니라</text>
      <text x="480" y="248" textAnchor="middle" fontSize="22" fontWeight="900" fill={G}>순서의 문제</text>
    </svg>
  )
}

/* ───────── 학교 예시 아이콘 ───────── */
export function SchoolIcon({ kind, color }: { kind: string; color: string }) {
  const s = { stroke: color, strokeWidth: 3, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
  return (
    <svg viewBox="0 0 120 90" className="h-24 w-full" aria-hidden>
      <rect x="0" y="0" width="120" height="90" rx="14" fill={`${color}14`} />
      {kind === "robot" && (<g {...s}><rect x="38" y="24" width="44" height="34" rx="8" /><circle cx="51" cy="40" r="4" fill={color} /><circle cx="69" cy="40" r="4" fill={color} /><path d="M60 24 v-8 M56 16 h8 M38 42 h-10 v14 M82 42 h10 v14 M48 58 v12 M72 58 v12" /></g>)}
      {kind === "code" && (<g {...s}><path d="M44 28 L28 45 L44 62 M76 28 L92 45 L76 62 M66 22 L54 68" /></g>)}
      {kind === "design" && (<g {...s}><path d="M60 18 C 36 18, 24 36, 26 50 C 28 64, 44 72, 56 66 C 62 62, 58 56, 64 54 C 74 52, 94 58, 94 42 C 94 28, 80 18, 60 18 Z" /><circle cx="44" cy="40" r="4" fill={color} /><circle cx="60" cy="32" r="4" fill={color} /><circle cx="76" cy="38" r="4" fill={color} /></g>)}
      {kind === "chip" && (<g {...s}><rect x="40" y="25" width="40" height="40" rx="6" /><rect x="52" y="37" width="16" height="16" fill={color} /><path d="M48 25 v-8 M60 25 v-8 M72 25 v-8 M48 65 v8 M60 65 v8 M72 65 v8 M40 37 h-8 M40 53 h-8 M80 37 h8 M80 53 h8" /></g>)}
      {kind === "power" && (<g {...s}><path d="M66 16 L42 50 H58 L52 74 L78 38 H62 Z" fill={`${color}33`} /></g>)}
      {kind === "game" && (<g {...s}><rect x="26" y="30" width="68" height="34" rx="17" /><path d="M42 41 v12 M36 47 h12" /><circle cx="74" cy="43" r="3" fill={color} /><circle cx="82" cy="51" r="3" fill={color} /></g>)}
      {kind === "anim" && (<g {...s}><rect x="26" y="22" width="68" height="46" rx="6" /><path d="M54 36 L68 45 L54 54 Z" fill={color} /><path d="M26 32 h68 M26 58 h68" strokeOpacity="0.5" /></g>)}
      {kind === "server" && (<g {...s}><rect x="34" y="20" width="52" height="16" rx="4" /><rect x="34" y="40" width="52" height="16" rx="4" /><rect x="34" y="60" width="52" height="12" rx="4" /><circle cx="44" cy="28" r="2" fill={color} /><circle cx="44" cy="48" r="2" fill={color} /></g>)}
    </svg>
  )
}

/* ───────── 02 세 학교 비교: 세 갈래 길 ───────── */
export function SchoolCompareSvg() {
  const cols = [
    { x: 160, c: V, name: "마이스터고", goal: "산업 맞춤 영 마이스터", when: "10월 · 전국", practice: 70, fields: ["반도체", "SW", "에너지", "로봇"], doors: [["취업", 78], ["후진학", 22]], warn: "분야 바꾸기 어려움" },
    { x: 480, c: S, name: "특성화고", goal: "학과별 실무 인재", when: "11~12월 · 지역", practice: 50, fields: ["디자인", "IT", "콘텐츠", "금융"], doors: [["취업", 50], ["진학", 50]], warn: "데이터·판단을 더해야" },
    { x: 800, c: "#9ca3af", name: "일반고", goal: "대학 진학 중심", when: "12월 · 후기 배정", practice: 10, fields: ["국어", "수학", "영어", "탐구"], doors: [["진학", 90], ["취업", 10]], warn: "수능 · 내신 경쟁" },
  ] as const
  const arc = (cx: number, cy: number, r: number, pct: number) => {
    const a = (pct / 100) * Math.PI * 2 - Math.PI / 2
    const large = pct > 50 ? 1 : 0
    return `M${cx} ${cy - r} A${r} ${r} 0 ${large} 1 ${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}`
  }
  const rowY = { head: 40, donut: 210, fields: 330, doors: 420, warn: 560 }
  return (
    <svg viewBox="0 0 960 600" className="h-auto w-full" role="img" aria-label="마이스터고 특성화고 일반고의 목표, 실습 비중, 분야, 졸업 후 진로 비교">
      {/* 행 라벨 */}
      {[["실습 비중", rowY.donut], ["배우는 것", rowY.fields], ["졸업 후 문", rowY.doors + 40], ["주의", rowY.warn]].map(([l, y]) => (
        <text key={l as string} x="8" y={y as number} fontSize="11" fill={T.dim} transform={`rotate(-90 8 ${y})`} textAnchor="middle">{l}</text>
      ))}
      {cols.map((col) => (
        <g key={col.name}>
          <rect x={col.x - 140} y="10" width="280" height="580" rx="24" fill={T.bg} stroke={col.c} strokeOpacity="0.45" />
          {/* 헤더 */}
          <text x={col.x} y={rowY.head + 16} textAnchor="middle" fontSize="24" fontWeight="900" fill={col.c}>{col.name}</text>
          <text x={col.x} y={rowY.head + 42} textAnchor="middle" fontSize="13" fill={T.fg}>{col.goal}</text>
          <rect x={col.x - 62} y={rowY.head + 56} width="124" height="26" rx="13" fill={`${col.c}22`} />
          <text x={col.x} y={rowY.head + 74} textAnchor="middle" fontSize="12" fontWeight="700" fill={col.c}>원서 {col.when}</text>
          {/* 실습 도넛 */}
          <circle cx={col.x} cy={rowY.donut} r="52" fill="none" stroke="#1f2937" strokeWidth="18" />
          <path d={arc(col.x, rowY.donut, 52, col.practice)} fill="none" stroke={col.c} strokeWidth="18" strokeLinecap="round" />
          <text x={col.x} y={rowY.donut + 4} textAnchor="middle" fontSize="24" fontWeight="900" fill={T.fg}>{col.practice}%</text>
          <text x={col.x} y={rowY.donut + 22} textAnchor="middle" fontSize="11" fill={T.mute}>실습 · 전공</text>
          {/* 분야 칩 */}
          {col.fields.map((f, i) => (
            <g key={f}>
              <rect x={col.x - 122 + (i % 2) * 124} y={rowY.fields - 30 + Math.floor(i / 2) * 36} width="120" height="28" rx="14" fill={`${col.c}18`} stroke={`${col.c}55`} />
              <text x={col.x - 62 + (i % 2) * 124} y={rowY.fields - 11 + Math.floor(i / 2) * 36} textAnchor="middle" fontSize="13" fontWeight="700" fill={T.fg}>{f}</text>
            </g>
          ))}
          {/* 졸업 후 문 — 너비가 비중 */}
          {(() => {
            let x0 = col.x - 120
            return col.doors.map(([label, v], i) => {
              const w = (240 * v) / 100
              const g = (
                <g key={label}>
                  <path d={`M${x0 + 3} ${rowY.doors + 90} V${rowY.doors + 20} a${Math.min(w / 2 - 3, 30)} ${Math.min(w / 2 - 3, 30)} 0 0 1 ${Math.min(w / 2 - 3, 30)} -${Math.min(w / 2 - 3, 30) * 0.6} H${x0 + w - 3 - Math.min(w / 2 - 3, 30)} a${Math.min(w / 2 - 3, 30)} ${Math.min(w / 2 - 3, 30)} 0 0 1 ${Math.min(w / 2 - 3, 30)} ${Math.min(w / 2 - 3, 30) * 0.6} V${rowY.doors + 90} Z`}
                    fill={i === 0 ? col.c : `${col.c}33`} />
                  {w > 40 && <text x={x0 + w / 2} y={rowY.doors + 66} textAnchor="middle" fontSize="15" fontWeight="900" fill={i === 0 ? "#030712" : T.fg}>{label}</text>}
                  {w <= 40 && <text x={x0 + w / 2} y={rowY.doors + 110} textAnchor="middle" fontSize="11" fill={T.mute}>{label}</text>}
                </g>
              )
              x0 += w
              return g
            })
          })()}
          {/* 주의 */}
          <text x={col.x} y={rowY.warn + 4} textAnchor="middle" fontSize="13" fill={Y}>⚠ {col.warn}</text>
        </g>
      ))}
    </svg>
  )
}

/* ───────── 학교 고르기 5단계 ───────── */
export function PickStepsSvg({ steps }: { steps: { n: number; icon: string; title: string; desc: string; tool: string }[] }) {
  const cs = [V, S, G, Y, P]
  const w = 176
  return (
    <svg viewBox="0 0 920 180" className="h-auto w-full" role="img" aria-label="학교 고르기 다섯 단계">
      {steps.map((st, i) => {
        const x = 10 + i * (w + 4), c = cs[i % cs.length]
        return (
          <g key={st.n}>
            <path d={`M${x} 20 H${x + w - 22} L${x + w} 95 L${x + w - 22} 170 H${x} ${i ? `L${x + 22} 95` : ""} Z`} fill={`${c}1f`} stroke={c} strokeWidth="2" />
            <circle cx={x + 40} cy="52" r="16" fill={c} />
            <text x={x + 40} y="58" textAnchor="middle" fontSize="15" fontWeight="900" fill="#030712">{st.n}</text>
            <text x={x + w - 46} y="62" textAnchor="middle" fontSize="26">{st.icon}</text>
            <text x={x + 30} y="104" fontSize="17" fontWeight="900" fill={T.fg}>{st.title}</text>
            <text x={x + 30} y="128" fontSize="11" fill={T.mute}>{st.desc}</text>
          </g>
        )
      })}
    </svg>
  )
}
