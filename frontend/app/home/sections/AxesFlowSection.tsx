"use client";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { Hl } from "@/lib/highlight";
import { useScrollReveal } from "../hooks/useScrollReveal";
import type { HomeTextConfig } from "../types";
import {
  AXIS_COLORS,
  AxisArt,
  FIELD_COLORS,
  FieldArt,
  ThreeAxisHeroSVG,
} from "../components/ThreeAxisArt";

type AxesFlowSectionProps = {
  text: HomeTextConfig["axesFlow"];
  axes: HomeTextConfig["axes"]["items"];
  projects: HomeTextConfig["projects"]["items"];
};

/** 모바일: 3축 타일 → 4대 프로젝트 타일 */
function MobileDiagram({ axes, projects }: Omit<AxesFlowSectionProps, "text">) {
  return (
    <div className="md:hidden">
      <div className="grid grid-cols-3 gap-2">
        {axes.map((a) => (
          <Link
            key={a.kind}
            href={a.href}
            className="rounded-2xl border p-2 text-center"
            style={{ borderColor: `${AXIS_COLORS[a.kind]}55`, background: `${AXIS_COLORS[a.kind]}12` }}
          >
            <AxisArt kind={a.kind} className="mx-auto h-14 w-full" />
            <div className="mt-1 text-[11px] font-bold leading-tight text-white">{a.name}</div>
          </Link>
        ))}
      </div>
      <div className="my-2 flex items-center justify-center gap-2 text-xs text-white/50">
        <ArrowDown className="h-4 w-4 animate-bounce text-violet-300" />
        연구 · 프로젝트
        <ArrowDown className="h-4 w-4 animate-bounce text-violet-300" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        {projects.map((p) => (
          <div
            key={p.kind}
            className="rounded-2xl border p-2 text-center"
            style={{ borderColor: `${FIELD_COLORS[p.kind]}55`, background: `${FIELD_COLORS[p.kind]}12` }}
          >
            <FieldArt kind={p.kind} className="mx-auto h-16 w-full" />
            <div className="mt-1 text-xs font-bold text-white">{p.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 히어로 다음: 3축(도구) → 연구 코어 → 4대 프로젝트 흐름 */
export function AxesFlowSection({ text, axes, projects }: AxesFlowSectionProps) {
  const { ref, visible } = useScrollReveal(0.08);
  const reveal = visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8";

  return (
    <section ref={ref as any} className="relative overflow-hidden bg-gray-950 py-24">
      <div className="ai-grid-bg pointer-events-none absolute inset-0 opacity-20" />
      <div className="ai-glow pointer-events-none absolute -right-40 top-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-[110px]" />

      <div className="container relative mx-auto px-4">
        <div className={`mb-10 text-center transition-all duration-700 ${reveal}`}>
          <div className="ai-chip mb-4 border-violet-400/30 bg-violet-500/10 text-violet-300">🧩 {text.badge}</div>
          <h2 className="mb-4 break-keep text-3xl font-bold text-white md:text-4xl">
            <Hl text={text.heading} />
          </h2>
          <p className="mx-auto max-w-2xl break-keep text-base text-white/55 md:text-lg">
            <Hl text={text.subheading} />
          </p>
        </div>

        <div className={`mx-auto max-w-6xl transition-all duration-700 delay-150 ${reveal}`}>
          <div className="mb-3 hidden grid-cols-[1fr_auto_1fr] items-center px-2 text-xs font-semibold tracking-wider text-white/40 md:grid">
            <span>① 3개의 축 · 도구</span>
            <span>② 연구 코어</span>
            <span className="text-right">③ 4대 프로젝트 · 결과물</span>
          </div>
          <div className="hidden rounded-[2rem] border border-white/10 bg-white/[0.02] p-4 backdrop-blur-sm md:block lg:p-6">
            <ThreeAxisHeroSVG className="h-auto w-full" />
          </div>
          <MobileDiagram axes={axes} projects={projects} />
        </div>
      </div>
    </section>
  );
}
