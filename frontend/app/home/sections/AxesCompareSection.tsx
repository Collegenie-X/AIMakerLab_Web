"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hl } from "@/lib/highlight";
import { useScrollReveal } from "../hooks/useScrollReveal";
import type { HomeTextConfig } from "../types";
import { AXIS_COLORS, AxisArt } from "../components/ThreeAxisArt";

type AxesCompareSectionProps = {
  text: HomeTextConfig["axes"];
};

const METER_MAX = 5;

function Meter({ value, color, visible, delay }: { value: number; color: string; visible: boolean; delay: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex flex-1 gap-1" role="img" aria-label={`${METER_MAX}칸 중 ${value}칸`}>
        {Array.from({ length: METER_MAX }).map((_, i) => (
          <span
            key={i}
            className="h-2.5 flex-1 rounded-full transition-all duration-500"
            style={{
              background: visible && i < value ? color : "rgba(255,255,255,0.08)",
              boxShadow: visible && i < value ? `0 0 10px ${color}55` : "none",
              transitionDelay: `${delay + i * 90}ms`,
            }}
          />
        ))}
      </div>
      <span className="w-4 shrink-0 text-right font-mono text-xs tabular-nums" style={{ color }}>
        {value}
      </span>
    </div>
  );
}

export function AxesCompareSection({ text }: AxesCompareSectionProps) {
  const { ref, visible } = useScrollReveal(0.1);
  const reveal = visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8";

  return (
    <section ref={ref as any} className="relative overflow-hidden bg-gray-950 py-24">
      <div className="ai-dot-bg pointer-events-none absolute inset-0 opacity-20" />
      <div className="ai-glow pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-sky-500/10 blur-[110px]" />

      <div className="container relative mx-auto px-4">
        <div className={`mb-12 text-center transition-all duration-700 ${reveal}`}>
          <div className="ai-chip mb-4 border-sky-400/30 bg-sky-500/10 text-sky-300">⚖️ {text.badge}</div>
          <h2 className="mb-4 break-keep text-3xl font-bold text-white md:text-4xl">
            <Hl text={text.heading} />
          </h2>
          <p className="mx-auto max-w-2xl break-keep text-base text-white/55 md:text-lg">
            <Hl text={text.subheading} />
          </p>
        </div>

        <div className={`mx-auto max-w-6xl transition-all duration-700 delay-150 ${reveal}`}>
          {/* 열 머리: 3축 일러스트 */}
          <div className="grid grid-cols-3 gap-2 md:grid-cols-[150px_repeat(3,1fr)] md:gap-4">
            <div className="hidden md:block" />
            {text.items.map((a) => {
              const color = AXIS_COLORS[a.kind];
              return (
                <Link
                  key={a.kind}
                  href={a.href}
                  className="group relative rounded-2xl border p-2 text-center transition-transform hover:-translate-y-1 md:rounded-3xl md:p-5"
                  style={{ borderColor: `${color}50`, background: `linear-gradient(180deg, ${color}1f, ${color}05)` }}
                >
                  <ArrowUpRight className="absolute right-3 top-3 hidden h-4 w-4 text-white/30 transition-colors group-hover:text-white md:block" />
                  <AxisArt kind={a.kind} className="mx-auto mb-2 h-14 w-full md:mb-3 md:h-28" />
                  <div className="hidden font-mono text-[10px] tracking-widest md:block" style={{ color }}>
                    {a.eyebrow}
                  </div>
                  <div className="text-xs font-extrabold text-white md:text-xl">{a.name}</div>
                </Link>
              );
            })}
          </div>

          {/* 비교 행 */}
          <div className="mt-3 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] md:mt-4">
            {text.rows.map((row, ri) => (
              <div
                key={row.label}
                className="grid grid-cols-3 gap-x-2 gap-y-2 border-b border-white/5 px-3 py-4 last:border-b-0 hover:bg-white/[0.03] md:grid-cols-[150px_repeat(3,1fr)] md:items-center md:gap-4 md:px-5"
              >
                <div className="col-span-3 text-xs font-semibold text-white/45 md:col-span-1 md:text-sm md:text-white/60">
                  {row.label}
                </div>
                {text.items.map((a, ci) => {
                  const color = AXIS_COLORS[a.kind];
                  if (row.type === "meter") {
                    return (
                      <div key={a.kind} className="md:px-1">
                        <Meter value={row.values[ci] ?? 0} color={color} visible={visible} delay={300 + ri * 80} />
                      </div>
                    );
                  }
                  return (
                    <div key={a.kind} className="break-keep text-xs leading-relaxed text-white/80 md:text-sm">
                      <Hl text={row.values[ci] ?? ""} />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <p className="mt-5 text-center text-xs text-white/35">{text.footnote}</p>
        </div>
      </div>
    </section>
  );
}
