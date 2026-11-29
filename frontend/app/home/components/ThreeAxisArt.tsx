/**
 * 3축(ESP32 · 라즈베리파이 · AI 바이브 코딩) + 4대 프로젝트 분야 커스텀 SVG 일러스트
 *
 * - AxisArt  : 3축 보드/화면 일러스트 (카드·히어로에서 재사용)
 * - FieldArt : 4대 프로젝트 분야 일러스트 (상용화 · 로봇팔 · 자율주행차 · AI 비전 IoT)
 * - ThreeAxisHeroSVG : "3축 → 연구 코어 → 4대 프로젝트" 히어로 다이어그램
 */

import type { AxisKind, FieldKind } from "../types";

export type { AxisKind, FieldKind };

export const AXIS_COLORS: Record<AxisKind, string> = {
  esp32: "#38BDF8",
  pi: "#34D399",
  vibe: "#A78BFA",
};

export const FIELD_COLORS: Record<FieldKind, string> = {
  service: "#A78BFA",
  arm: "#F59E0B",
  car: "#38BDF8",
  vision: "#F472B6",
};

function SharedDefs() {
  return (
    <defs>
      <linearGradient id="ta-metal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#e2e8f0" />
        <stop offset="0.55" stopColor="#94a3b8" />
        <stop offset="1" stopColor="#64748b" />
      </linearGradient>
      <linearGradient id="ta-core" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#38BDF8" />
        <stop offset="0.5" stopColor="#A78BFA" />
        <stop offset="1" stopColor="#34D399" />
      </linearGradient>
      <radialGradient id="ta-glow">
        <stop offset="0" stopColor="#A78BFA" stopOpacity="0.45" />
        <stop offset="1" stopColor="#A78BFA" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/* ───────────────────────── 3축 보드 ───────────────────────── */

/** ESP32 개발 보드 (로컬 좌표 0..160 × 0..100) */
function Esp32G() {
  const c = AXIS_COLORS.esp32;
  return (
    <g>
      {/* Wi-Fi 신호 */}
      {[10, 17, 24].map((r, i) => (
        <path
          key={r}
          d={`M${140 - r} ${4 - r * 0.25} A ${r} ${r} 0 0 1 ${140 + r} ${4 - r * 0.25}`}
          stroke={c}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          className="ai-blink"
          style={{ animationDelay: `${i * 0.3}s` }}
        />
      ))}
      {/* USB 포트 */}
      <rect x="-7" y="40" width="16" height="20" rx="2" fill="url(#ta-metal)" />
      {/* PCB */}
      <rect x="0" y="0" width="160" height="100" rx="8" fill="#0c1f3f" stroke={c} strokeOpacity="0.55" strokeWidth="1.5" />
      {/* 핀 헤더 */}
      {Array.from({ length: 15 }).map((_, i) => (
        <g key={i}>
          <rect x={10 + i * 9.8} y="5" width="5" height="5" rx="1" fill="#fbbf24" fillOpacity="0.85" />
          <rect x={10 + i * 9.8} y="90" width="5" height="5" rx="1" fill="#fbbf24" fillOpacity="0.85" />
        </g>
      ))}
      {/* 버튼 */}
      <rect x="16" y="22" width="10" height="10" rx="2" fill="#1e293b" stroke="#64748b" />
      <rect x="16" y="68" width="10" height="10" rx="2" fill="#1e293b" stroke="#64748b" />
      {/* 상태 LED */}
      <circle cx="21" cy="50" r="3.5" fill={c} className="ai-blink" />
      {/* 쉴드 모듈 */}
      <rect x="44" y="18" width="80" height="64" rx="4" fill="url(#ta-metal)" />
      <text x="84" y="54" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a" fontFamily="ui-monospace, monospace">
        ESP32
      </text>
      <text x="84" y="66" textAnchor="middle" fontSize="7" fill="#334155" fontFamily="ui-monospace, monospace">
        Wi-Fi · BT
      </text>
      {/* PCB 안테나 */}
      <rect x="126" y="18" width="28" height="64" rx="3" fill="#0b3a2e" />
      <path
        d="M132 26 h16 v8 h-16 v8 h16 v8 h-16 v8 h16 v8 h-16"
        stroke="#fbbf24"
        strokeWidth="1.6"
        fill="none"
      />
    </g>
  );
}

/** 라즈베리파이 보드 (로컬 좌표 0..186 × 0..118) */
function PiG() {
  const c = AXIS_COLORS.pi;
  return (
    <g>
      <rect x="0" y="0" width="176" height="114" rx="8" fill="#0d3b26" stroke={c} strokeOpacity="0.55" strokeWidth="1.5" />
      {/* 마운팅 홀 */}
      {[
        [9, 9],
        [9, 105],
        [125, 9],
        [125, 105],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#0b1220" stroke="#fbbf24" strokeWidth="1.2" />
      ))}
      {/* GPIO 40핀 */}
      <rect x="20" y="4" width="98" height="13" rx="2" fill="#111827" />
      {Array.from({ length: 20 }).map((_, i) => (
        <g key={i}>
          <rect x={22.5 + i * 4.8} y="6" width="3" height="3" fill="#fbbf24" />
          <rect x={22.5 + i * 4.8} y="11.5" width="3" height="3" fill="#fbbf24" />
        </g>
      ))}
      {/* SoC + RAM */}
      <rect x="40" y="36" width="42" height="42" rx="3" fill="url(#ta-metal)" />
      <text x="61" y="61" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0f172a" fontFamily="ui-monospace, monospace">
        CPU
      </text>
      <rect x="90" y="42" width="22" height="30" rx="2" fill="#1f2937" stroke="#334155" />
      {/* 카메라 커넥터 */}
      <rect x="22" y="40" width="5" height="34" rx="1" fill="#e5e7eb" fillOpacity="0.8" />
      {/* USB · 이더넷 */}
      <rect x="146" y="10" width="38" height="28" rx="2" fill="url(#ta-metal)" />
      <rect x="146" y="44" width="38" height="28" rx="2" fill="url(#ta-metal)" />
      <rect x="146" y="78" width="38" height="30" rx="2" fill="url(#ta-metal)" />
      <rect x="152" y="18" width="26" height="4" rx="1" fill="#1e3a8a" />
      <rect x="152" y="52" width="26" height="4" rx="1" fill="#1e3a8a" />
      <rect x="154" y="86" width="22" height="14" rx="1" fill="#334155" />
      {/* 하단 포트 */}
      <rect x="10" y="108" width="12" height="9" rx="1.5" fill="url(#ta-metal)" />
      <rect x="34" y="108" width="14" height="9" rx="1.5" fill="url(#ta-metal)" />
      <rect x="58" y="108" width="14" height="9" rx="1.5" fill="url(#ta-metal)" />
      {/* LED */}
      <circle cx="12" cy="88" r="3" fill="#ef4444" />
      <circle cx="12" cy="78" r="3" fill={c} className="ai-blink" style={{ animationDuration: "0.9s" }} />
    </g>
  );
}

/** AI 바이브 코딩 채팅 + 코드 창 (로컬 좌표 0..220 × 0..140) */
function VibeG() {
  const c = AXIS_COLORS.vibe;
  const lines: { x: number; y: number; w: number; color: string; d: number }[] = [
    { x: 42, y: 76, w: 26, color: "#c084fc", d: 0.6 },
    { x: 72, y: 76, w: 52, color: "#22d3ee", d: 0.9 },
    { x: 54, y: 89, w: 22, color: "#f472b6", d: 1.2 },
    { x: 80, y: 89, w: 64, color: "#e2e8f0", d: 1.5 },
    { x: 54, y: 102, w: 40, color: "#34d399", d: 1.8 },
    { x: 98, y: 102, w: 28, color: "#fbbf24", d: 2.1 },
    { x: 42, y: 115, w: 14, color: "#c084fc", d: 2.4 },
  ];
  return (
    <g>
      <rect x="0" y="0" width="220" height="140" rx="12" fill="#0b1020" stroke={c} strokeOpacity="0.55" strokeWidth="1.5" />
      <path d="M0 22 V12 A12 12 0 0 1 12 0 H208 A12 12 0 0 1 220 12 V22 Z" fill="#161c36" />
      <circle cx="14" cy="11" r="3.5" fill="#f87171" />
      <circle cx="26" cy="11" r="3.5" fill="#fbbf24" />
      <circle cx="38" cy="11" r="3.5" fill="#34d399" />
      <text x="120" y="14.5" textAnchor="middle" fontSize="8" fill="#ffffff" fillOpacity="0.4" fontFamily="ui-monospace, monospace">
        vibe-coding
      </text>
      {/* 사람의 요청 */}
      <rect x="78" y="31" width="132" height="24" rx="11" fill={c} fillOpacity="0.28" stroke={c} strokeOpacity="0.6" />
      <text x="144" y="47" textAnchor="middle" fontSize="10" fontWeight="600" fill="#ffffff">
        물체를 집어서 옮겨줘
      </text>
      {/* AI 아바타 */}
      <circle cx="18" cy="78" r="10" fill={c} fillOpacity="0.25" stroke={c} />
      <path d="M18 71 L20 76 L25 78 L20 80 L18 85 L16 80 L11 78 L16 76 Z" fill="#ffffff" />
      {/* 코드가 타이핑된다 */}
      <rect x="32" y="64" width="180" height="66" rx="8" fill="#111827" stroke="#ffffff" strokeOpacity="0.08" />
      {lines.map((l) => (
        <rect key={`${l.x}-${l.y}`} x={l.x} y={l.y - 3} height="6" rx="3" fill={l.color} fillOpacity="0.85" width="0">
          <animate
            attributeName="width"
            values={`0;0;${l.w};${l.w};0`}
            keyTimes={`0;${(l.d / 6).toFixed(3)};${((l.d + 0.35) / 6).toFixed(3)};0.9;1`}
            dur="6s"
            repeatCount="indefinite"
          />
        </rect>
      ))}
      <rect x="60" y="112" width="2" height="8" fill="#ffffff" className="ai-blink" style={{ animationDuration: "0.8s" }} />
    </g>
  );
}

const AXIS_VIEWBOX: Record<AxisKind, string> = {
  esp32: "-10 -22 180 128",
  pi: "-4 -4 194 126",
  vibe: "-4 -4 228 148",
};

function AxisG({ kind }: { kind: AxisKind }) {
  if (kind === "esp32") return <Esp32G />;
  if (kind === "pi") return <PiG />;
  return <VibeG />;
}

export function AxisArt({ kind, className }: { kind: AxisKind; className?: string }) {
  return (
    <svg viewBox={AXIS_VIEWBOX[kind]} className={className} aria-hidden="true">
      <SharedDefs />
      <AxisG kind={kind} />
    </svg>
  );
}

/* ───────────────────────── 4대 프로젝트 분야 ───────────────────────── */

/** 바이브 코딩 상용화: 배포된 서비스 + 성장 지표 */
function ServiceG() {
  const c = FIELD_COLORS.service;
  const bars = [
    { x: 30, h: 16, d: "0s" },
    { x: 46, h: 26, d: "0.2s" },
    { x: 62, h: 34, d: "0.4s" },
    { x: 78, h: 46, d: "0.6s" },
  ];
  return (
    <g>
      <rect x="10" y="8" width="120" height="84" rx="9" fill="#0b1020" stroke={c} strokeOpacity="0.6" strokeWidth="1.5" />
      <path d="M10 24 V17 A9 9 0 0 1 19 8 H121 A9 9 0 0 1 130 17 V24 Z" fill="#161c36" />
      <rect x="40" y="13" width="60" height="6" rx="3" fill="#ffffff" fillOpacity="0.12" />
      <circle cx="19" cy="16" r="2.5" fill="#f87171" />
      <circle cx="27" cy="16" r="2.5" fill="#fbbf24" />
      {/* LIVE 배지 */}
      <rect x="98" y="31" width="26" height="11" rx="5.5" fill="#ef4444" fillOpacity="0.25" stroke="#ef4444" strokeOpacity="0.7" />
      <circle cx="104" cy="36.5" r="2" fill="#ef4444" className="ai-blink" />
      <text x="114" y="39.5" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#fca5a5">
        LIVE
      </text>
      {/* 성장 막대 */}
      {bars.map((b) => (
        <rect key={b.x} x={b.x} width="11" rx="2" fill={c} fillOpacity="0.75" y={84 - b.h} height={b.h}>
          <animate attributeName="height" values={`2;${b.h};${b.h};2`} keyTimes="0;0.35;0.85;1" dur="4s" begin={b.d} repeatCount="indefinite" />
          <animate attributeName="y" values={`82;${84 - b.h};${84 - b.h};82`} keyTimes="0;0.35;0.85;1" dur="4s" begin={b.d} repeatCount="indefinite" />
        </rect>
      ))}
      <path d="M30 66 L50 56 L66 50 L84 36 L112 30" stroke="#22d3ee" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* 사용자 아이콘 */}
      <circle cx="108" cy="58" r="5" fill="#ffffff" fillOpacity="0.75" />
      <path d="M99 76 a9 9 0 0 1 18 0 Z" fill="#ffffff" fillOpacity="0.75" />
      <text x="108" y="87" textAnchor="middle" fontSize="7" fontWeight="700" fill="#34d399">
        +128
      </text>
    </g>
  );
}

/** 로봇팔: 관절이 움직이며 블록을 집는다 */
function ArmG() {
  const c = FIELD_COLORS.arm;
  return (
    <g>
      <rect x="6" y="88" width="128" height="4" rx="2" fill="#ffffff" fillOpacity="0.12" />
      {/* 블록 */}
      <rect x="98" y="72" width="16" height="16" rx="2" fill="#38BDF8" fillOpacity="0.8" />
      {/* 받침 */}
      <rect x="28" y="78" width="40" height="10" rx="3" fill="#334155" />
      <rect x="38" y="70" width="20" height="10" rx="2" fill="#475569" />
      {/* 어깨 → 팔 */}
      <g className="ai-tilt" style={{ transformBox: "view-box", transformOrigin: "48px 70px", animationDuration: "4s" }}>
        <rect x="43" y="28" width="10" height="44" rx="5" fill={c} />
        <circle cx="48" cy="70" r="7" fill="#1e293b" stroke={c} strokeWidth="2" />
        <g className="ai-tilt" style={{ transformBox: "view-box", transformOrigin: "48px 30px", animationDuration: "3s", animationDelay: "0.5s" }}>
          <rect x="46" y="25" width="50" height="9" rx="4.5" fill={c} fillOpacity="0.85" />
          <circle cx="48" cy="30" r="6" fill="#1e293b" stroke={c} strokeWidth="2" />
          {/* 그리퍼 */}
          <circle cx="96" cy="30" r="4" fill="#1e293b" stroke={c} strokeWidth="1.5" />
          <path d="M96 34 L92 48 M96 34 L100 48" stroke="#e2e8f0" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </g>
      {/* 서보 LED */}
      <circle cx="48" cy="83" r="2" fill="#34d399" className="ai-blink" />
    </g>
  );
}

/** 자율주행차: 차선을 따라 달리며 카메라로 장애물을 인식 */
function CarG() {
  const c = FIELD_COLORS.car;
  return (
    <g>
      <rect x="24" y="4" width="92" height="92" rx="6" fill="#111827" />
      <line x1="28" y1="4" x2="28" y2="96" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" />
      <line x1="112" y1="4" x2="112" y2="96" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" />
      <line
        x1="70"
        y1="-20"
        x2="70"
        y2="110"
        stroke="#fbbf24"
        strokeWidth="2.5"
        className="ai-dash-flow"
        style={{ ["--flow-dash" as string]: "10 10", ["--flow-len" as string]: "-20", animationDuration: "0.7s" }}
      />
      {/* 카메라 시야 */}
      <path d="M92 50 L76 10 L108 10 Z" fill={c} fillOpacity="0.18" className="ai-blink" style={{ animationDuration: "2s" }} />
      {/* 인식된 표지판 */}
      <rect x="86" y="10" width="12" height="10" fill="none" stroke="#f472b6" strokeWidth="1.5" strokeDasharray="3 2" />
      <circle cx="92" cy="15" r="3" fill="#ef4444" />
      {/* 차량 (위에서 본 모습) */}
      <rect x="80" y="48" width="24" height="40" rx="7" fill={c} />
      <rect x="83" y="54" width="18" height="9" rx="2" fill="#0b1020" fillOpacity="0.75" />
      <rect x="83" y="74" width="18" height="8" rx="2" fill="#0b1020" fillOpacity="0.5" />
      <rect x="77" y="52" width="3" height="9" rx="1" fill="#0f172a" />
      <rect x="104" y="52" width="3" height="9" rx="1" fill="#0f172a" />
      <rect x="77" y="75" width="3" height="9" rx="1" fill="#0f172a" />
      <rect x="104" y="75" width="3" height="9" rx="1" fill="#0f172a" />
      <circle cx="92" cy="50" r="2" fill="#ffffff" className="ai-blink" />
    </g>
  );
}

/** AI 비전 IoT: 카메라가 사람을 인식하고 알림을 보낸다 */
function VisionG() {
  const c = FIELD_COLORS.vision;
  return (
    <g>
      {/* 카메라 */}
      <rect x="8" y="36" width="34" height="26" rx="5" fill="#334155" stroke={c} strokeOpacity="0.6" />
      <circle cx="25" cy="49" r="8" fill="#0b1020" stroke="#94a3b8" strokeWidth="2" />
      <circle cx="25" cy="49" r="3" fill={c} className="ai-blink" />
      <rect x="20" y="62" width="10" height="16" fill="#334155" />
      <rect x="12" y="78" width="26" height="5" rx="2" fill="#334155" />
      {/* 시야 */}
      <path d="M42 42 L80 18 L80 84 L42 56 Z" fill={c} fillOpacity="0.1" />
      {/* 사람 */}
      <circle cx="100" cy="36" r="9" fill="#e2e8f0" fillOpacity="0.85" />
      <path d="M84 76 a16 18 0 0 1 32 0 Z" fill="#e2e8f0" fillOpacity="0.85" />
      {/* 바운딩 박스 */}
      <g stroke={c} strokeWidth="2.2" fill="none" strokeLinecap="round">
        <path d="M80 28 V22 H86" />
        <path d="M114 22 H120 V28" />
        <path d="M80 72 V78 H86" />
        <path d="M120 72 V78 H114" />
      </g>
      <rect x="80" y="10" width="40" height="10" rx="2" fill={c} />
      <text x="100" y="17.5" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#0b1020">
        사람 98%
      </text>
      {/* 스캔 라인 */}
      <rect x="82" y="24" width="36" height="1.5" fill={c} fillOpacity="0.9">
        <animate attributeName="y" values="24;74;24" dur="2.4s" repeatCount="indefinite" />
      </rect>
      {/* 알림 */}
      <g className="ai-blink" style={{ animationDuration: "1.8s" }}>
        <circle cx="128" cy="86" r="8" fill="#fbbf24" />
        <path d="M124 88 h8 l-1.2 -1.6 v-3 a2.8 2.8 0 0 0 -5.6 0 v3 Z" fill="#0b1020" />
      </g>
    </g>
  );
}

function FieldG({ kind }: { kind: FieldKind }) {
  if (kind === "service") return <ServiceG />;
  if (kind === "arm") return <ArmG />;
  if (kind === "car") return <CarG />;
  return <VisionG />;
}

export function FieldArt({ kind, className }: { kind: FieldKind; className?: string }) {
  return (
    <svg viewBox="0 0 140 100" className={className} aria-hidden="true">
      <SharedDefs />
      <FieldG kind={kind} />
    </svg>
  );
}

/** 다른 SVG 장면 안에 분야 일러스트를 배치할 때 (중첩 svg) */
export function FieldArtAt({ kind, x, y, width }: { kind: FieldKind; x: number; y: number; width: number }) {
  return (
    <svg x={x} y={y} width={width} height={(width * 100) / 140} viewBox="0 0 140 100" aria-hidden="true">
      <FieldG kind={kind} />
    </svg>
  );
}

/* ───────────────────────── 3축 흐름 다이어그램 ───────────────────────── */

const heroAxes: { kind: AxisKind; label: string; sub: string; y: number; h: number }[] = [
  { kind: "esp32", label: "ESP32", sub: "센서 · IoT 연결", y: 14, h: 128 },
  { kind: "pi", label: "라즈베리파이", sub: "카메라 · AI 엣지", y: 178, h: 122 },
  { kind: "vibe", label: "바이브 코딩", sub: "말로 만드는 코드", y: 334, h: 124 },
];

const heroFields: { kind: FieldKind; label: string; sub: string }[] = [
  { kind: "service", label: "바이브 코딩 상용화", sub: "실제 서비스 출시" },
  { kind: "arm", label: "로봇팔", sub: "집고 · 옮기고 · 분류" },
  { kind: "car", label: "자율주행차", sub: "차선 · 장애물 인식" },
  { kind: "vision", label: "AI 비전 IoT", sub: "인식하고 알림" },
];

const CORE = { x: 470, y: 240 };

export function ThreeAxisHeroSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 920 480" className={className} role="img" aria-label="ESP32, 라즈베리파이, AI 바이브 코딩 3축이 모여 상용화 서비스, 로봇팔, 자율주행차, AI 비전 IoT 4대 프로젝트를 만듭니다">
      <SharedDefs />

      {/* ── 3축 → 코어 연결선 ── */}
      {heroAxes.map((a, i) => {
        const y = a.y + a.h / 2;
        const d = `M300 ${y} C 370 ${y}, 360 ${CORE.y}, ${CORE.x - 72} ${CORE.y}`;
        const color = AXIS_COLORS[a.kind];
        return (
          <g key={a.kind}>
            <path d={d} stroke={color} strokeOpacity="0.2" strokeWidth="3" fill="none" />
            <path
              d={d}
              stroke={color}
              strokeWidth="2.5"
              fill="none"
              className="ai-dash-flow"
              style={{ ["--flow-dash" as string]: "6 12", ["--flow-len" as string]: "18", animationDuration: "1.2s" }}
            />
            <circle r="5" fill={color}>
              <animateMotion dur="2.4s" begin={`${i * 0.5}s`} repeatCount="indefinite" path={d} />
            </circle>
          </g>
        );
      })}

      {/* ── 코어 → 4대 프로젝트 연결선 ── */}
      {heroFields.map((f, i) => {
        const y = 20 + i * 115 + 50;
        const d = `M${CORE.x + 72} ${CORE.y} C 600 ${CORE.y}, 590 ${y}, 636 ${y}`;
        const color = FIELD_COLORS[f.kind];
        return (
          <g key={f.kind}>
            <path d={d} stroke={color} strokeOpacity="0.2" strokeWidth="3" fill="none" />
            <path
              d={d}
              stroke={color}
              strokeWidth="2.5"
              fill="none"
              className="ai-dash-flow"
              style={{ ["--flow-dash" as string]: "6 12", ["--flow-len" as string]: "18", animationDuration: "1.2s" }}
            />
            <circle r="4.5" fill={color}>
              <animateMotion dur="2s" begin={`${1 + i * 0.4}s`} repeatCount="indefinite" path={d} />
            </circle>
          </g>
        );
      })}

      {/* ── 3축 ── */}
      {heroAxes.map((a, i) => {
        const color = AXIS_COLORS[a.kind];
        return (
          <g key={a.kind}>
            <g className="ai-bob" style={{ animationDelay: `${i * 0.6}s` }}>
              <svg x="8" y={a.y} width="180" height={a.h} viewBox={AXIS_VIEWBOX[a.kind]}>
                <AxisG kind={a.kind} />
              </svg>
            </g>
            <text x="204" y={a.y + a.h / 2 - 4} fontSize="17" fontWeight="800" fill="#ffffff">
              {a.label}
            </text>
            <text x="204" y={a.y + a.h / 2 + 16} fontSize="12" fill={color}>
              {a.sub}
            </text>
          </g>
        );
      })}

      {/* ── 연구 코어 ── */}
      <circle cx={CORE.x} cy={CORE.y} r="120" fill="url(#ta-glow)" />
      {[0, 1].map((k) => (
        <circle key={k} cx={CORE.x} cy={CORE.y} r="70" fill="none" stroke="url(#ta-core)" strokeWidth="2">
          <animate attributeName="r" values="70;104" dur="2.8s" begin={`${k * 1.4}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;0" dur="2.8s" begin={`${k * 1.4}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <g className="ai-spin-slow" style={{ transformBox: "view-box", transformOrigin: `${CORE.x}px ${CORE.y}px`, animationDuration: "24s" }}>
        <circle cx={CORE.x} cy={CORE.y} r="86" fill="none" stroke="#ffffff" strokeOpacity="0.15" strokeDasharray="2 8" />
        <circle cx={CORE.x + 86} cy={CORE.y} r="4" fill="#38BDF8" />
        <circle cx={CORE.x - 86} cy={CORE.y} r="4" fill="#34D399" />
        <circle cx={CORE.x} cy={CORE.y - 86} r="4" fill="#A78BFA" />
      </g>
      <circle cx={CORE.x} cy={CORE.y} r="70" fill="#0b1020" stroke="url(#ta-core)" strokeWidth="3" />
      {/* 로봇 얼굴 */}
      <line x1={CORE.x} y1={CORE.y - 50} x2={CORE.x} y2={CORE.y - 38} stroke="#A78BFA" strokeWidth="2.5" />
      <circle cx={CORE.x} cy={CORE.y - 52} r="4" fill="#fbbf24" className="ai-blink" />
      <rect x={CORE.x - 30} y={CORE.y - 38} width="60" height="40" rx="12" fill="#1e1b4b" stroke="#A78BFA" strokeWidth="2" />
      {[-13, 13].map((dx) => (
        <rect key={dx} x={CORE.x + dx - 5} y={CORE.y - 26} width="10" height="12" rx="5" fill="#22d3ee">
          <animate attributeName="height" values="12;12;2;12;12" keyTimes="0;0.45;0.5;0.55;1" dur="3.5s" repeatCount="indefinite" />
          <animate attributeName="y" values={`${CORE.y - 26};${CORE.y - 26};${CORE.y - 21};${CORE.y - 26};${CORE.y - 26}`} keyTimes="0;0.45;0.5;0.55;1" dur="3.5s" repeatCount="indefinite" />
        </rect>
      ))}
      <rect x={CORE.x - 12} y={CORE.y - 8} width="24" height="3" rx="1.5" fill="#A78BFA" />
      <text x={CORE.x} y={CORE.y + 24} textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff" letterSpacing="0.5">
        AI MAKER LAB
      </text>
      <text x={CORE.x} y={CORE.y + 40} textAnchor="middle" fontSize="10.5" fill="#ffffff" fillOpacity="0.6">
        연구 · 프로젝트
      </text>

      {/* ── 4대 프로젝트 ── */}
      {heroFields.map((f, i) => {
        const y = 20 + i * 115;
        const color = FIELD_COLORS[f.kind];
        return (
          <g key={f.kind}>
            <rect x="636" y={y} width="276" height="100" rx="16" fill={color} fillOpacity="0.08" stroke={color} strokeOpacity="0.4" />
            <svg x="642" y={y + 8} width="118" height="84" viewBox="0 0 140 100">
              <FieldG kind={f.kind} />
            </svg>
            <text x="764" y={y + 46} fontSize="14.5" fontWeight="800" fill="#ffffff">
              {f.label}
            </text>
            <text x="764" y={y + 66} fontSize="11.5" fill={color}>
              {f.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
