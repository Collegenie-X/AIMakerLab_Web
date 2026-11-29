/**
 * 바이브 코딩 수업 페이지 커스텀 SVG
 * - HeroClassSVG : 학생이 말로 요청 → AI가 코드 → 휴대폰 앱 → 배포 URL
 * - RoadmapSVG   : 기본반 8주(서비스 8개) → 심화반 14주(7단계) → 출시
 * - StepGlyph    : 수업 흐름·역할·결과물 아이콘 (단색 라인 글리프)
 */

const VIOLET = "#A78BFA";
const PINK = "#F472B6";
const CYAN = "#22D3EE";

export function HeroClassSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 400" className={className} role="img" aria-label="학생이 말로 지휘하면 AI가 코드를 쓰고, 앱이 배포되는 바이브 코딩 수업 장면">
      <defs>
        <linearGradient id="hc-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1e1b4b" />
          <stop offset="1" stopColor="#0b1020" />
        </linearGradient>
        <linearGradient id="hc-flow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={PINK} />
          <stop offset="1" stopColor={CYAN} />
        </linearGradient>
        <radialGradient id="hc-glow">
          <stop offset="0" stopColor={VIOLET} stopOpacity="0.45" />
          <stop offset="1" stopColor={VIOLET} stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="260" cy="200" r="190" fill="url(#hc-glow)" className="ai-glow" />

      {/* 학생 */}
      <g transform="translate(40 190)">
        <circle cx="40" cy="30" r="24" fill="#fde68a" />
        <path d="M16 26 q24 -30 48 0 q-4 -22 -24 -22 q-20 0 -24 22z" fill="#1f2937" />
        <circle cx="32" cy="32" r="2.5" fill="#1f2937" />
        <circle cx="48" cy="32" r="2.5" fill="#1f2937" />
        <path d="M34 42 q6 5 12 0" stroke="#1f2937" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M0 130 q40 -90 80 0z" fill={VIOLET} />
      </g>

      {/* 말풍선 (요청) */}
      <g className="ai-bob">
        <rect x="24" y="70" width="190" height="88" rx="16" fill="#f8fafc" />
        <path d="M80 158 l8 22 l14 -22z" fill="#f8fafc" />
        <text x="40" y="98" fontSize="13" fontWeight="800" fill="#7c3aed">🎯 기획자의 주문서</text>
        <text x="40" y="120" fontSize="12" fill="#334155">급식표에서 내 알레르기</text>
        <text x="40" y="138" fontSize="12" fill="#334155">성분을 빨간색으로 알려줘</text>
      </g>

      {/* 노트북 + AI 코드 */}
      <g transform="translate(200 170)">
        <rect x="0" y="0" width="170" height="112" rx="10" fill="url(#hc-screen)" stroke={VIOLET} strokeOpacity="0.6" strokeWidth="2" />
        <rect x="-14" y="112" width="198" height="10" rx="5" fill="#334155" />
        <text x="12" y="22" fontSize="10" fontWeight="700" fill={VIOLET}>AI ✦ 코드 작성 중</text>
        {[
          [12, 36, 90, PINK],
          [22, 50, 120, "#94a3b8"],
          [22, 64, 70, CYAN],
          [32, 78, 100, "#94a3b8"],
          [22, 92, 60, "#fbbf24"],
        ].map(([x, y, w, c], i) => (
          <rect key={i} x={x as number} y={y as number} width={w as number} height="6" rx="3" fill={c as string} fillOpacity="0.85" className="ai-blink" style={{ animationDelay: `${i * 0.25}s` }} />
        ))}
      </g>

      {/* 흐름선 */}
      <path d="M150 210 C 175 210, 180 200, 200 205" stroke="url(#hc-flow)" strokeWidth="3" fill="none" strokeDasharray="6 5" className="ai-dash-flow" />
      <path d="M372 220 C 392 220, 395 200, 410 196" stroke="url(#hc-flow)" strokeWidth="3" fill="none" strokeDasharray="6 5" className="ai-dash-flow" />

      {/* 휴대폰 앱 */}
      <g transform="translate(404 120)"><g className="ai-tilt" style={{ transformOrigin: "center", transformBox: "fill-box" }}>
        <rect x="0" y="0" width="92" height="170" rx="16" fill="#111827" stroke={CYAN} strokeOpacity="0.7" strokeWidth="2" />
        <rect x="6" y="14" width="80" height="142" rx="10" fill="#0b1020" />
        <text x="14" y="34" fontSize="9" fontWeight="800" fill="#f8fafc">오늘의 급식</text>
        {["현미밥", "우유 🥛", "새우튀김 🦐", "김치"].map((m, i) => (
          <g key={m}>
            <rect x="12" y={42 + i * 22} width="68" height="17" rx="5" fill={i === 1 || i === 2 ? "#7f1d1d" : "#1e293b"} />
            <text x="18" y={54 + i * 22} fontSize="8.5" fill={i === 1 || i === 2 ? "#fecaca" : "#cbd5e1"}>{m}</text>
            {(i === 1 || i === 2) && <circle cx="72" cy={50 + i * 22} r="3.5" fill="#ef4444" className="ai-led" />}
          </g>
        ))}
        <rect x="12" y="134" width="68" height="14" rx="7" fill={CYAN} />
        <text x="46" y="144" fontSize="8" fontWeight="800" fill="#0b1020" textAnchor="middle">알림 받기</text>
      </g></g>

      {/* 배포 URL */}
      <g transform="translate(250 320)">
        <rect x="0" y="0" width="230" height="40" rx="20" fill="#0b1020" stroke={PINK} strokeWidth="2" />
        <circle cx="22" cy="20" r="10" fill="none" stroke={PINK} strokeWidth="2" />
        <path d="M12 20 h20 M22 10 q-7 10 0 20 q7 -10 0 -20" stroke={PINK} strokeWidth="1.5" fill="none" />
        <text x="42" y="25" fontSize="13" fontWeight="700" fill="#f8fafc" fontFamily="monospace">my-allergy.vercel.app</text>
      </g>
      <path d="M450 296 q0 30 -20 30" stroke={PINK} strokeWidth="2" fill="none" strokeDasharray="4 4" />

      {/* 역할 배지 */}
      {[
        ["기획자", 250, 64, PINK],
        ["실행자", 340, 104, VIOLET],
        ["디버거", 200, 120, CYAN],
        ["성찰자", 60, 346, "#fbbf24"],
      ].map(([t, x, y, c], i) => (
        <g key={t as string} className="ai-bob" style={{ animationDelay: `${i * 0.6}s` }}>
          <rect x={x as number} y={y as number} width="70" height="26" rx="13" fill="#0b1020" stroke={c as string} strokeWidth="1.5" />
          <circle cx={(x as number) + 14} cy={(y as number) + 13} r="4" fill={c as string} />
          <text x={(x as number) + 24} y={(y as number) + 17.5} fontSize="11" fontWeight="700" fill="#f8fafc">{t}</text>
        </g>
      ))}
    </svg>
  );
}

/** 기본반 8 → 심화반 7단계 → 출시 로드맵 */
export function RoadmapSVG({
  serviceColors,
  stageColors,
  className,
}: {
  serviceColors: string[];
  stageColors: string[];
  className?: string;
}) {
  return (
    <svg viewBox="0 0 1000 220" className={className} role="img" aria-label="기본반 8주에서 심화반 14주를 거쳐 서비스 출시까지의 로드맵">
      <defs>
        <linearGradient id="rm-road" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={VIOLET} stopOpacity="0.15" />
          <stop offset="0.5" stopColor={PINK} stopOpacity="0.25" />
          <stop offset="1" stopColor={CYAN} stopOpacity="0.35" />
        </linearGradient>
      </defs>
      {/* 길 */}
      <path d="M20 150 C 200 150, 260 110, 420 110 S 640 70, 780 70 S 900 40, 960 40" stroke="url(#rm-road)" strokeWidth="38" fill="none" strokeLinecap="round" />
      <path d="M20 150 C 200 150, 260 110, 420 110 S 640 70, 780 70 S 900 40, 960 40" stroke="#e2e8f0" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="10 10" fill="none" className="ai-dash-flow" />

      {/* 기본반: 8개 블록 */}
      {serviceColors.map((c, i) => {
        const x = 40 + i * 42;
        const y = 150 - i * 4.5;
        return (
          <g key={i}>
            <rect x={x - 15} y={y - 15} width="30" height="30" rx="8" fill="#0b1020" stroke={c} strokeWidth="2" />
            <text x={x} y={y + 5} fontSize="13" fontWeight="800" fill={c} textAnchor="middle">{i + 1}</text>
          </g>
        );
      })}
      <text x="40" y="200" fontSize="18" fontWeight="800" fill="#f8fafc">기본반</text>
      <text x="108" y="200" fontSize="14" fill="#94a3b8">8주 · 서비스 8개 따라 만들기</text>

      {/* 심화반: 7단계 노드 */}
      {stageColors.map((c, i) => {
        const t = i / (stageColors.length - 1);
        const x = 440 + t * 340;
        const y = 108 - t * 38;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="17" fill="#0b1020" stroke={c} strokeWidth="2.5" />
            <text x={x} y={y + 5} fontSize="13" fontWeight="800" fill={c} textAnchor="middle">{i + 1}</text>
          </g>
        );
      })}
      <text x="470" y="170" fontSize="18" fontWeight="800" fill="#f8fafc">심화반</text>
      <text x="538" y="170" fontSize="14" fill="#94a3b8">14주 · 7단계로 내 서비스 출시</text>

      {/* 출시 로켓 */}
      <g transform="translate(920 10)"><g className="ai-bob">
        <path d="M30 0 q22 18 14 52 h-28 q-8 -34 14 -52z" fill="#f8fafc" />
        <circle cx="30" cy="24" r="7" fill={CYAN} />
        <path d="M16 40 l-10 16 l12 -4z M44 40 l10 16 l-12 -4z" fill={PINK} />
        <path d="M22 54 q8 22 16 0z" fill="#fbbf24" className="ai-blink" />
      </g></g>
      <text x="880" y="120" fontSize="16" fontWeight="800" fill="#f8fafc">출시</text>
      <text x="880" y="140" fontSize="13" fill="#94a3b8">실서비스 URL</text>
    </svg>
  );
}

/** 라인 글리프 (24 × 24) */
export function StepGlyph({ id, color = "currentColor", className }: { id: string; color?: string; className?: string }) {
  const p = { stroke: color, strokeWidth: 1.8, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const g: Record<string, React.ReactElement> = {
    share: (<><circle cx="6" cy="12" r="2.5" {...p} /><circle cx="18" cy="6" r="2.5" {...p} /><circle cx="18" cy="18" r="2.5" {...p} /><path d="M8.2 10.8 15.8 7.2M8.2 13.2l7.6 3.6" {...p} /></>),
    demo: (<><rect x="3" y="4" width="18" height="12" rx="2" {...p} /><path d="M10 8l4 2-4 2z" {...p} /><path d="M8 20h8M12 16v4" {...p} /></>),
    build: (<><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" {...p} /></>),
    present: (<><path d="M4 4h16v10H4zM12 14v6M8 20h8" {...p} /><path d="M8 11l3-3 2 2 3-3" {...p} /></>),
    reflect: (<><path d="M5 4h11l3 3v13H5z" {...p} /><path d="M8 10h8M8 14h8M8 18h5" {...p} /></>),
    use: (<><path d="M9 11V5a2 2 0 0 1 4 0v5" {...p} /><path d="M13 10a2 2 0 0 1 4 0v1a2 2 0 0 1 3 1.5V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L5 14a1.6 1.6 0 0 1 2.6-1.8L9 14" {...p} /></>),
    dissect: (<><circle cx="10.5" cy="10.5" r="6" {...p} /><path d="M15 15l5 5M8 10.5h5M10.5 8v5" {...p} /></>),
    deploy: (<><path d="M12 3c3 2 4.5 5 4 10H8c-.5-5 1-8 4-10z" {...p} /><circle cx="12" cy="9" r="1.6" {...p} /><path d="M8 13l-3 4 3-1M16 13l3 4-3-1M10 18l2 3 2-3" {...p} /></>),
    planner: (<><circle cx="12" cy="12" r="8" {...p} /><circle cx="12" cy="12" r="4" {...p} /><circle cx="12" cy="12" r="1" fill={color} /></>),
    maker: (<><path d="M14.5 5.5l4 4L9 19H5v-4z" {...p} /><path d="M12.5 7.5l4 4" {...p} /></>),
    debugger: (<><rect x="7" y="8" width="10" height="12" rx="5" {...p} /><path d="M12 8V5M9 5l1.5 2M15 5l-1.5 2M7 12H3M21 12h-4M7 17l-3 2M17 17l3 2M12 12v8" {...p} /></>),
    reflector: (<><path d="M12 3a6 6 0 0 1 3.5 10.9V17h-7v-3.1A6 6 0 0 1 12 3z" {...p} /><path d="M9.5 20h5" {...p} /></>),
    url: (<><circle cx="12" cy="12" r="9" {...p} /><path d="M3 12h18M12 3c-3.5 4-3.5 14 0 18M12 3c3.5 4 3.5 14 0 18" {...p} /></>),
    plan: (<><rect x="4" y="3" width="16" height="18" rx="2" {...p} /><path d="M8 8h8M8 12h5M8 16h8" {...p} /></>),
    report: (<><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" {...p} /></>),
    video: (<><rect x="3" y="6" width="13" height="12" rx="2" {...p} /><path d="M16 10l5-3v10l-5-3z" {...p} /></>),
    journal: (<><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" {...p} /><path d="M4 21h15M9 8h6" {...p} /></>),
    laptop: (<><rect x="5" y="5" width="14" height="10" rx="1.5" {...p} /><path d="M3 19h18l-2-4H5z" {...p} /></>),
    google: (<><circle cx="12" cy="8" r="4" {...p} /><path d="M4 21a8 8 0 0 1 16 0" {...p} /></>),
    github: (<><circle cx="6" cy="6" r="2.5" {...p} /><circle cx="6" cy="18" r="2.5" {...p} /><circle cx="18" cy="10" r="2.5" {...p} /><path d="M6 8.5v7M18 12.5c0 3-4 3-9.5 4" {...p} /></>),
    online: (<><rect x="3" y="5" width="18" height="12" rx="2" {...p} /><circle cx="9" cy="11" r="2" {...p} /><circle cx="15" cy="11" r="2" {...p} /><path d="M9 21h6" {...p} /></>),
  };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {g[id] ?? <circle cx="12" cy="12" r="8" {...p} />}
    </svg>
  );
}
