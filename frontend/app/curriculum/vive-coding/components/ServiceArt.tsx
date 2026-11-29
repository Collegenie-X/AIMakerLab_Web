/**
 * 바이브 코딩 수업 교재 서비스 8종 커스텀 SVG 일러스트
 * 각 서비스의 핵심 화면을 단순화한 미니 목업 (viewBox 200 × 130)
 */
import { useId } from "react";

export type ServiceId =
  | "lingopang"
  | "ridewave"
  | "deepq"
  | "zzingong"
  | "careerpath"
  | "readingclue"
  | "maumscene"
  | "teenspark";

const INK = "#0b1020";
const LINE = "#334155";
const SOFT = "#94a3b8";

/** 브라우저 프레임 */
function Browser({ x, y, w, h, c }: { x: number; y: number; w: number; h: number; c: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={INK} stroke={c} strokeOpacity="0.5" strokeWidth="1.5" />
      <rect x={x} y={y} width={w} height="14" rx="8" fill="#111827" />
      <rect x={x} y={y + 8} width={w} height="6" fill="#111827" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 9 + i * 7} cy={y + 7} r="2.2" fill={["#f87171", "#fbbf24", "#4ade80"][i]} />
      ))}
      <rect x={x + 34} y={y + 4} width={w - 44} height="6" rx="3" fill="#1f2937" />
    </g>
  );
}

/** 휴대폰 프레임 */
function Phone({ x, y, w, h, c }: { x: number; y: number; w: number; h: number; c: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="11" fill="#111827" stroke={c} strokeOpacity="0.6" strokeWidth="1.5" />
      <rect x={x + 4} y={y + 8} width={w - 8} height={h - 16} rx="6" fill={INK} />
      <rect x={x + w / 2 - 8} y={y + 3} width="16" height="3" rx="1.5" fill={LINE} />
    </g>
  );
}

function Lingopang({ c }: { c: string }) {
  return (
    <g>
      <Phone x={68} y={8} w={64} h={114} c={c} />
      {/* 단어 카드 */}
      <rect x={78} y={24} width={44} height={50} rx="6" fill="#fff7ed" />
      <circle cx={100} cy={44} r={10} fill="#ef4444" />
      <path d="M100 34 q4 -6 9 -5 q-3 5 -9 5z" fill="#22c55e" />
      <rect x={86} y={60} width={28} height={4} rx="2" fill="#9a3412" />
      <rect x={90} y={67} width={20} height={3} rx="1.5" fill="#fdba74" />
      {/* 게임 버튼 */}
      {["#f59e0b", "#38bdf8", "#f472b6"].map((f, i) => (
        <rect key={f} x={78 + i * 15} y={82} width={12} height={12} rx="3" fill={f} fillOpacity="0.85" />
      ))}
      {/* 진행 바 */}
      <rect x={78} y={102} width={44} height={4} rx="2" fill={LINE} />
      <rect x={78} y={102} width={30} height={4} rx="2" fill={c} />
      {/* 별 · 스티커 */}
      {[
        [40, 34, 1],
        [160, 30, 0.8],
        [150, 92, 1.1],
        [46, 96, 0.7],
      ].map(([sx, sy, s], i) => (
        <path
          key={i}
          transform={`translate(${sx} ${sy}) scale(${s})`}
          d="M0 -9 L2.6 -2.8 L9 -2.8 L3.8 1.2 L5.6 8 L0 4 L-5.6 8 L-3.8 1.2 L-9 -2.8 L-2.6 -2.8Z"
          fill={c}
          className="ai-blink"
          style={{ animationDelay: `${i * 0.4}s` }}
        />
      ))}
    </g>
  );
}

function Ridewave({ c }: { c: string }) {
  const candles = [
    [40, 70, 18, 1],
    [52, 62, 14, 1],
    [64, 66, 20, 0],
    [76, 54, 16, 1],
    [88, 48, 12, 1],
    [100, 56, 18, 0],
    [112, 44, 14, 1],
    [124, 36, 16, 1],
    [136, 42, 12, 0],
    [148, 30, 16, 1],
  ];
  return (
    <g>
      <Browser x={22} y={12} w={156} h={106} c={c} />
      {[40, 60, 80].map((gy) => (
        <line key={gy} x1={32} x2={168} y1={gy} y2={gy} stroke={LINE} strokeDasharray="2 3" />
      ))}
      {candles.map(([cx, cy, h, up], i) => (
        <g key={i}>
          <line x1={cx} x2={cx} y1={cy - 5} y2={cy + h + 5} stroke={up ? c : "#f87171"} />
          <rect x={cx - 3.5} y={cy} width={7} height={h} rx="1" fill={up ? c : "#f87171"} />
        </g>
      ))}
      <path d="M32 96 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t16 0" stroke="#38bdf8" strokeWidth="2" fill="none" className="ai-wave" />
      <rect x={118} y={100} width={22} height={10} rx="3" fill={c} />
      <rect x={144} y={100} width={22} height={10} rx="3" fill="#f87171" />
    </g>
  );
}

function DeepQ({ c }: { c: string }) {
  return (
    <g>
      {/* 객관식 → 서술형 */}
      <rect x={24} y={22} width={58} height={78} rx="6" fill="#1e293b" stroke={LINE} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle cx={34} cy={50 + i * 12} r="3" fill="none" stroke={SOFT} />
          <rect x={41} y={48 + i * 12} width={32} height="4" rx="2" fill={LINE} />
        </g>
      ))}
      <rect x={32} y={30} width={42} height={6} rx="3" fill={SOFT} />
      <path d="M88 61 h14" stroke={c} strokeWidth="2.5" strokeDasharray="4 3" className="ai-dash-flow" />
      <path d="M100 55 l7 6 l-7 6" stroke={c} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <rect x={112} y={14} width={66} height={102} rx="6" fill="#f8fafc" />
      <text x={120} y={30} fontSize="11" fontWeight="800" fill={c}>Q.</text>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={120} y={36 + i * 8} width={i === 2 ? 30 : 50} height="4" rx="2" fill="#cbd5e1" />
      ))}
      {/* 루브릭 */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={120} y={68 + i * 11} width={8} height={8} rx="2" fill={c} fillOpacity={i < 3 ? 1 : 0.25} />
          {i < 3 && <path d={`M122 ${72 + i * 11} l2 2 l3 -4`} stroke="#fff" strokeWidth="1.4" fill="none" />}
          <rect x={132} y={70 + i * 11} width={36} height="4" rx="2" fill="#e2e8f0" />
        </g>
      ))}
    </g>
  );
}

function Zzingong({ c }: { c: string }) {
  return (
    <g>
      {/* 모니터 + 웹캠 */}
      <rect x={30} y={10} width={140} height={86} rx="8" fill={INK} stroke={c} strokeOpacity="0.5" strokeWidth="1.5" />
      <circle cx={100} cy={16} r="2.5" fill={c} className="ai-led" />
      <rect x={88} y={96} width={24} height={10} fill="#1f2937" />
      <rect x={72} y={106} width={56} height={5} rx="2.5" fill="#1f2937" />
      {/* 얼굴 감지 박스 */}
      <circle cx={78} cy={50} r={13} fill="#334155" />
      <path d="M58 82 q20 -22 40 0" fill="#334155" />
      {[
        "M60 32 v-6 h6",
        "M90 26 h6 v6",
        "M60 66 v6 h6",
        "M90 72 h6 v-6",
      ].map((d) => (
        <path key={d} d={d} stroke={c} strokeWidth="2" fill="none" />
      ))}
      <text x={112} y={44} fontSize="16" fontWeight="800" fill="#f8fafc" fontFamily="monospace">25:00</text>
      {/* 러너 vs 유령 트랙 */}
      <rect x={112} y={56} width={48} height={4} rx="2" fill={LINE} />
      <rect x={112} y={56} width={34} height={4} rx="2" fill={c} />
      <circle cx={146} cy={58} r="4" fill={c} />
      <rect x={112} y={68} width={48} height={4} rx="2" fill={LINE} />
      <rect x={112} y={68} width={12} height={4} rx="2" fill={SOFT} />
      <path d="M121 74 q3 -10 6 0 l-1.5 -2 l-1.5 2 l-1.5 -2z" fill={SOFT} />
    </g>
  );
}

function CareerPath({ c }: { c: string }) {
  const hex = (r: number) =>
    Array.from({ length: 6 })
      .map((_, i) => {
        const a = (Math.PI / 3) * i - Math.PI / 2;
        return `${70 + r * Math.cos(a)},${70 + r * Math.sin(a)}`;
      })
      .join(" ");
  const vals = [0.9, 0.55, 0.75, 0.4, 0.8, 0.6];
  const shape = vals
    .map((v, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      return `${70 + 32 * v * Math.cos(a)},${70 + 32 * v * Math.sin(a)}`;
    })
    .join(" ");
  return (
    <g>
      <Browser x={22} y={12} w={156} h={106} c={c} />
      {[32, 22, 12].map((r) => (
        <polygon key={r} points={hex(r)} fill="none" stroke={LINE} />
      ))}
      <polygon points={shape} fill={c} fillOpacity="0.35" stroke={c} strokeWidth="1.5" />
      {/* 진로 패스 */}
      <path d="M118 100 C 130 90, 120 74, 136 66 S 150 44, 162 36" stroke={c} strokeWidth="2" fill="none" strokeDasharray="4 3" className="ai-dash-flow" />
      {[
        [118, 100],
        [136, 66],
        [162, 36],
      ].map(([px, py], i) => (
        <circle key={i} cx={px} cy={py} r={i === 2 ? 6 : 4} fill={i === 2 ? "#fbbf24" : c} />
      ))}
    </g>
  );
}

function ReadingClue({ c }: { c: string }) {
  const books = [
    [34, 44, 18, 70, "#34d399"],
    [55, 34, 16, 80, "#38bdf8"],
    [74, 50, 20, 64, "#fbbf24"],
  ] as const;
  return (
    <g>
      {books.map(([bx, by, bw, bh, f], i) => (
        <g key={i}>
          <rect x={bx} y={by} width={bw} height={bh} rx="2" fill={f} />
          <rect x={bx + 3} y={by + 8} width={bw - 6} height="3" fill={INK} fillOpacity="0.35" />
          <rect x={bx + 3} y={by + bh - 14} width={bw - 6} height="3" fill={INK} fillOpacity="0.35" />
        </g>
      ))}
      <rect x={26} y={114} width={76} height={4} rx="2" fill={LINE} />
      {/* 질문 말풍선 */}
      <path d="M112 18 h58 a8 8 0 0 1 8 8 v24 a8 8 0 0 1 -8 8 h-40 l-10 9 v-9 h-8 a8 8 0 0 1 -8 -8 v-24 a8 8 0 0 1 8 -8z" fill={c} />
      <text x={141} y={46} fontSize="24" fontWeight="900" fill={INK} textAnchor="middle">?</text>
      {/* 가지 치는 토론 */}
      <path d="M140 70 v12 M140 82 l-18 14 M140 82 l18 14 M122 96 v10" stroke={SOFT} strokeWidth="1.5" fill="none" />
      {[
        [140, 82],
        [122, 96],
        [158, 96],
        [122, 108],
      ].map(([nx, ny], i) => (
        <circle key={i} cx={nx} cy={ny} r="4" fill={i === 0 ? c : "#1e293b"} stroke={c} />
      ))}
    </g>
  );
}

function MaumScene({ c }: { c: string }) {
  return (
    <g>
      {/* 무대 커튼 */}
      <rect x={20} y={10} width={160} height={8} rx="3" fill="#7f1d1d" />
      <path d="M20 18 q14 40 4 96 h-4z M180 18 q-14 40 -4 96 h4z" fill={c} fillOpacity="0.8" />
      <rect x={20} y={110} width={160} height={8} rx="2" fill="#78350f" />
      <ellipse cx={100} cy={110} rx={60} ry={6} fill="#fef3c7" fillOpacity="0.12" />
      {/* 두 인물 */}
      <circle cx={74} cy={62} r={10} fill="#e2e8f0" />
      <path d="M60 106 q14 -34 28 0z" fill="#e2e8f0" />
      <circle cx={126} cy={62} r={10} fill={c} />
      <path d="M112 106 q14 -34 28 0z" fill={c} />
      {/* 말풍선 */}
      <rect x={50} y={26} width={34} height={18} rx="7" fill="#f8fafc" />
      <path d="M64 44 l4 6 l3 -6z" fill="#f8fafc" />
      <rect x={116} y={24} width={40} height={18} rx="7" fill="#f8fafc" />
      <path d="M128 42 l-2 6 l6 -6z" fill="#f8fafc" />
      {[56, 62, 68].map((dx, i) => (
        <circle key={dx} cx={dx + 3} cy={35} r="2" fill={SOFT} className="ai-blink" style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
      <path d="M128 33 q4 -5 8 0 q4 -5 8 0 q-8 8 -8 8 q-8 -8 -8 -8z" fill={c} />
    </g>
  );
}

function TeenSpark({ c }: { c: string }) {
  return (
    <g>
      <Browser x={22} y={12} w={156} h={106} c={c} />
      <rect x={34} y={34} width={70} height={14} rx="7" fill="#1e293b" />
      <rect x={96} y={54} width={70} height={14} rx="7" fill={c} fillOpacity="0.85" />
      <rect x={34} y={74} width={84} height={14} rx="7" fill="#1e293b" />
      <text x={42} y={44} fontSize="8" fill={SOFT}>왜 불편할까?</text>
      <text x={104} y={64} fontSize="8" fill={INK} fontWeight="700">급식 알레르기!</text>
      <text x={42} y={84} fontSize="8" fill={SOFT}>누가 가장 곤란해?</text>
      {/* 발견 → 확장 → 착륙 */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx={60 + i * 40} cy={104} r="4.5" fill={i < 2 ? c : LINE} />
          {i < 2 && <line x1={65 + i * 40} x2={95 + i * 40} y1={104} y2={104} stroke={i < 1 ? c : LINE} strokeWidth="2" />}
        </g>
      ))}
      {/* 스파크 */}
      <path
        d="M158 22 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3z"
        fill="#fbbf24"
        className="ai-blink"
      />
    </g>
  );
}

const ART: Record<ServiceId, (p: { c: string }) => React.ReactElement> = {
  lingopang: Lingopang,
  ridewave: Ridewave,
  deepq: DeepQ,
  zzingong: Zzingong,
  careerpath: CareerPath,
  readingclue: ReadingClue,
  maumscene: MaumScene,
  teenspark: TeenSpark,
};

export function ServiceArt({
  id,
  color,
  className,
  title,
}: {
  id: ServiceId;
  color: string;
  className?: string;
  title?: string;
}) {
  const gid = useId().replace(/:/g, "");
  const Art = ART[id];
  return (
    <svg viewBox="0 0 200 130" className={className} role="img" aria-label={title ?? id}>
      <defs>
        <radialGradient id={`sa-bg-${gid}`} cx="0.5" cy="0.4" r="0.8">
          <stop offset="0" stopColor={color} stopOpacity="0.28" />
          <stop offset="1" stopColor={color} stopOpacity="0.03" />
        </radialGradient>
      </defs>
      <rect width="200" height="130" rx="14" fill={`url(#sa-bg-${gid})`} />
      {Art && <Art c={color} />}
    </svg>
  );
}
