/**
 * 메인 히어로 장면 — 교육용 작품이 아니라 상용 서비스 · 실사용 제품을 만드는 프로젝트
 *
 * 가운데 '프로젝트'에서 두 트랙이 따로 뻗어 나갑니다.
 *  - 바이브 코딩 → 정식 출시하는 상용화 서비스
 *  - 피지컬 AI   → 로봇팔 · 자율주행차 · AI 비전 IoT 실사용 제품
 * 두 트랙은 합치지 않아도 되며, 원하는 트랙 하나로 시작할 수 있습니다.
 * 캐릭터는 ‘왜 프로젝트인가’ 페이지와 같은 부품을 씁니다.
 */
import { Kid, Robo } from "@/app/why-project/vibe-coding/scenes";
import type { FieldKind } from "../types";
import { FIELD_COLORS, FieldArtAt } from "./ThreeAxisArt";

const font = { fontFamily: "inherit" };
const BG = "#0b0b12";
const VIBE = "#A78BFA";
const PHYS = "#38BDF8";
const ORB = { x: 380, y: 186 };

type Node = { kind: FieldKind; label: string; x: number; y: number };

/** 피지컬 AI 트랙 노드 (카드 112×88, 중심 좌표) */
const physical: Node[] = [
  { kind: "arm", label: "로봇팔", x: 650, y: 80 },
  { kind: "car", label: "자율주행차", x: 650, y: 190 },
  { kind: "vision", label: "AI 비전 IoT", x: 650, y: 300 },
];

function Stars() {
  const pts = [
    [30, 40], [140, 22], [300, 30], [460, 18], [740, 34], [748, 300], [18, 320], [250, 120], [470, 130],
  ];
  return (
    <>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.3" fill="#ffffff">
          <animate attributeName="opacity" values="0.15;0.9;0.15" dur={`${2 + (i % 3)}s`} begin={`${i * 0.3}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </>
  );
}

function Link({ to, color, i }: { to: { x: number; y: number }; color: string; i: number }) {
  const d = `M${ORB.x} ${ORB.y} Q${(ORB.x + to.x) / 2} ${Math.min(ORB.y, to.y) - 24} ${to.x} ${to.y}`;
  return (
    <g>
      <path d={d} fill="none" stroke={color} strokeWidth="1.8" strokeDasharray="4 6" strokeOpacity="0.75">
        <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.4s" repeatCount="indefinite" />
      </path>
      <circle r="3.5" fill={color}>
        <animateMotion dur="2.2s" begin={`${i * 0.45}s`} repeatCount="indefinite" path={d} />
      </circle>
    </g>
  );
}

function TrackLabel({ x, y, w, text, color }: { x: number; y: number; w: number; text: string; color: string }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 13} width={w} height="26" rx="13" fill={color} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize="13" fontWeight="800" fill={BG}>
        {text}
      </text>
    </g>
  );
}

export function HomeHeroScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 760 400"
      className={className}
      style={font}
      role="img"
      aria-label="가운데 프로젝트에서 두 트랙이 따로 뻗어 나갑니다. 바이브 코딩은 정식 출시되는 상용화 서비스로, 피지컬 AI는 로봇팔, 자율주행차, AI 비전 IoT 같은 실사용 제품으로 이어집니다. 아래에서 AI 코디네이터, 학생, AI 로봇이 함께합니다."
    >
      <defs>
        <radialGradient id="hh-orb" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#c4b5fd" />
          <stop offset="1" stopColor="#6d28d9" />
        </radialGradient>
        <radialGradient id="hh-floor" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#8b5cf6" stopOpacity="0.4" />
          <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
        </radialGradient>
        <filter id="hh-glow">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      <Stars />
      <ellipse cx="380" cy="346" rx="300" ry="24" fill="url(#hh-floor)" />

      {/* ── 트랙 영역 ── */}
      <rect x="24" y="66" width="214" height="226" rx="24" fill={VIBE} fillOpacity="0.05" stroke={VIBE} strokeOpacity="0.35" strokeDasharray="6 6" />
      <rect x="568" y="22" width="164" height="346" rx="24" fill={PHYS} fillOpacity="0.05" stroke={PHYS} strokeOpacity="0.35" strokeDasharray="6 6" />

      {/* ── 프로젝트 → 각 트랙 ── */}
      <Link to={{ x: 216, y: 176 }} color={VIBE} i={0} />
      {physical.map((n, i) => (
        <Link key={n.kind} to={{ x: n.x - 56, y: n.y }} color={FIELD_COLORS[n.kind]} i={i + 1} />
      ))}

      {/* ── 바이브 코딩 트랙: 상용화 서비스 ── */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="3.4s" repeatCount="indefinite" />
        <rect x="46" y="110" width="170" height="130" rx="20" fill={BG} stroke={VIBE} strokeWidth="1.8" />
        <rect x="46" y="110" width="170" height="130" rx="20" fill={VIBE} fillOpacity="0.07" />
        <FieldArtAt kind="service" x={61} y={118} width={140} />
        <rect x="66" y="226" width="130" height="24" rx="12" fill={VIBE} />
        <text x="131" y="242.5" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={BG}>
          웹 · 앱 정식 출시
        </text>
      </g>
      <TrackLabel x={131} y={66} w={200} text="바이브 코딩 → 상용화 서비스" color={VIBE} />

      {/* ── 피지컬 AI 트랙 ── */}
      {physical.map((n, i) => {
        const c = FIELD_COLORS[n.kind];
        return (
          <g key={n.kind}>
            <animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur={`${3 + i * 0.4}s`} repeatCount="indefinite" />
            <rect x={n.x - 56} y={n.y - 44} width="112" height="88" rx="18" fill={BG} stroke={c} strokeWidth="1.8" />
            <rect x={n.x - 56} y={n.y - 44} width="112" height="88" rx="18" fill={c} fillOpacity="0.07" />
            <FieldArtAt kind={n.kind} x={n.x - 46} y={n.y - 40} width={92} />
            <rect x={n.x - 44} y={n.y + 32} width="88" height="22" rx="11" fill={c} />
            <text x={n.x} y={n.y + 47} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={BG}>
              {n.label}
            </text>
          </g>
        );
      })}
      <TrackLabel x={650} y={22} w={196} text="피지컬 AI → 실사용 제품" color={PHYS} />

      {/* ── 가운데: 프로젝트 ── */}
      <rect x={ORB.x - 36} y={ORB.y - 74} width="72" height="22" rx="11" fill="#f5f3ff" fillOpacity="0.12" stroke="#f5f3ff" strokeOpacity="0.4" />
      <text x={ORB.x} y={ORB.y - 59} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#f5f3ff">
        PROJECT
      </text>
      <circle cx={ORB.x} cy={ORB.y} r="48" fill="#8b5cf6" opacity="0.55" filter="url(#hh-glow)" />
      <circle cx={ORB.x} cy={ORB.y} r="40" fill="url(#hh-orb)" stroke="#f5f3ff" strokeWidth="2">
        <animate attributeName="r" values="38;42;38" dur="3s" repeatCount="indefinite" />
      </circle>
      {/* 로켓 */}
      <g transform={`translate(${ORB.x} ${ORB.y - 2})`}>
        <animateTransform attributeName="transform" type="translate" values={`${ORB.x} ${ORB.y};${ORB.x} ${ORB.y - 5};${ORB.x} ${ORB.y}`} dur="1.6s" repeatCount="indefinite" />
        <path d="M-4 13 L0 27 L4 13 Z" fill="#fbbf24">
          <animate attributeName="d" values="M-4 13 L0 27 L4 13 Z;M-4 13 L0 21 L4 13 Z;M-4 13 L0 27 L4 13 Z" dur="0.4s" repeatCount="indefinite" />
        </path>
        <path d="M-7 4 L-15 15 L-7 13 Z M7 4 L15 15 L7 13 Z" fill="#c4b5fd" />
        <path d="M0 -24 C11 -13 11 4 7 14 H-7 C-11 4 -11 -13 0 -24 Z" fill="#ffffff" />
        <circle cx="0" cy="-6" r="4.5" fill="#7c3aed" />
      </g>

      {/* ── 사람: 코디네이터 · 학생 · AI ── */}
      <Kid x={262} y={350} s={1.45} color="#38bdf8" hair="#334155" arm="point" />
      <Kid x={350} y={350} s={1.2} arm="cheer" />
      <Robo x={446} y={344} s={1.1} arm="cheer" />
      {[
        { x: 262, t: "AI 코디네이터" },
        { x: 350, t: "학생" },
        { x: 446, t: "AI" },
      ].map((p) => (
        <text key={p.t} x={p.x} y="370" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff" fillOpacity="0.6">
          {p.t}
        </text>
      ))}

      <text x="380" y="395" textAnchor="middle" fontSize="14" fontWeight="800" fill="#f5f3ff">
        기획 → AI와 제작 → 출시 · 현장 설치까지, 코디네이터가 함께합니다
      </text>
    </svg>
  );
}
