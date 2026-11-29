"use client";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useCountUp } from "../hooks/useCountUp";
import { StatArt } from "../components/HomeArt";

const stats = [
  {
    value: "4",
    unit: "단계",
    label: "초 · 중 · 고 · 대학",
    desc: "센서·AI 체험에서 피지컬 AI·바이브 코딩까지, 끊기지 않는 하나의 커리큘럼",
    color: "#8B5CF6",
    art: "ladder" as const,
  },
  {
    value: "14",
    unit: "주",
    label: "1프로젝트 완주",
    desc: "문제 정의부터 배포·시연까지, 6단계를 모두 거쳐 작동하는 결과물을 남깁니다",
    color: "#06B6D4",
    art: "calendar" as const,
  },
  {
    value: "3",
    unit: "축",
    label: "ESP32 · 라즈베리파이 · 바이브 코딩",
    desc: "프로젝트에 필요한 도구만 골라 씁니다. 하나만으로도 시작할 수 있습니다",
    color: "#10B981",
    art: "tracks" as const,
  },
  {
    value: "4",
    unit: "대 분야",
    label: "가장 인기 있는 프로젝트",
    desc: "상용화 서비스 · 로봇팔 · 자율주행차 · AI 비전 IoT",
    color: "#F59E0B",
    art: "robot" as const,
  },
];

function StatCard({ stat, index, visible }: { stat: (typeof stats)[number]; index: number; visible: boolean }) {
  const count = useCountUp(stat.value, 1600, visible);

  return (
    <div
      className={`group ai-shimmer relative overflow-hidden rounded-3xl border p-7 transition-all duration-700 hover:-translate-y-2 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{
        background: `${stat.color}15`,
        borderColor: `${stat.color}45`,
        transitionDelay: `${index * 100}ms`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ boxShadow: `0 0 50px ${stat.color}20` }}
      />
      {/* 카드 모서리를 도는 궤도 점 */}
      <svg viewBox="0 0 100 100" className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 opacity-25" aria-hidden>
        <circle cx="50" cy="50" r="30" fill="none" stroke={stat.color} strokeWidth="1" strokeDasharray="3 6" />
        <g
          className="ai-spin-slow"
          style={{ transformBox: "view-box", transformOrigin: "50px 50px", animationDuration: `${9 + index * 2}s` }}
        >
          <circle cx="80" cy="50" r="3.5" fill={stat.color} />
        </g>
      </svg>

      <div className="ai-bob mb-3" style={{ animationDelay: `${index * 0.35}s` }}>
        <StatArt kind={stat.art} color={stat.color} />
      </div>
      <div className="mb-1 flex items-baseline gap-1">
        <span className="text-4xl font-extrabold text-white">{count}</span>
        <span className="text-lg font-bold" style={{ color: stat.color }}>
          {stat.unit}
        </span>
      </div>
      <div className="mb-2 text-sm font-semibold" style={{ color: stat.color }}>
        {stat.label}
      </div>
      <p className="text-sm leading-relaxed text-white/50">{stat.desc}</p>
    </div>
  );
}

export function ImpactStatsSection() {
  const { ref, visible } = useScrollReveal(0.15);

  return (
    <section ref={ref as any} className="relative overflow-hidden bg-gray-900 py-20">
      <div className="ai-grid-bg pointer-events-none absolute inset-0 opacity-15" />
      <div className="ai-glow pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-violet-500/10 blur-[100px]" />

      <div className="container relative mx-auto px-4">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
