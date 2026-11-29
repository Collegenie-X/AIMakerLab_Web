"use client";
import { Hl } from "@/lib/highlight";
import { useScrollReveal } from "../hooks/useScrollReveal";
import type { AxisKind, HomeTextConfig } from "../types";
import { AXIS_COLORS, FIELD_COLORS, FieldArt } from "../components/ThreeAxisArt";

const SHORT_AXIS: Record<AxisKind, string> = { esp32: "ESP32", pi: "라즈베리", vibe: "바이브" };

type ProjectFieldsSectionProps = {
  text: HomeTextConfig["projects"];
  axes: HomeTextConfig["axes"]["items"];
};

export function ProjectFieldsSection({ text, axes }: ProjectFieldsSectionProps) {
  const { ref, visible } = useScrollReveal(0.1);
  const reveal = visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8";
  const axisName = (k: AxisKind) => axes.find((a) => a.kind === k)?.name ?? k;

  return (
    <section ref={ref as any} className="relative overflow-hidden bg-gray-900 py-24">
      <div className="ai-grid-bg pointer-events-none absolute inset-0 opacity-15" />
      <div className="ai-glow pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-violet-500/12 blur-[110px]" />

      <div className="container relative mx-auto px-4">
        <div className={`mb-12 text-center transition-all duration-700 ${reveal}`}>
          <div className="ai-chip mb-4 border-amber-400/30 bg-amber-500/10 text-amber-300">🚀 {text.badge}</div>
          <h2 className="mb-4 break-keep text-3xl font-bold text-white md:text-4xl">
            <Hl text={text.heading} />
          </h2>
          <p className="mx-auto max-w-2xl break-keep text-base text-white/55 md:text-lg">
            <Hl text={text.subheading} />
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {text.items.map((p, i) => {
            const color = FIELD_COLORS[p.kind];
            return (
              <div
                key={p.kind}
                className={`ai-card-hover flex flex-col overflow-hidden rounded-3xl border transition-all duration-700 ${reveal}`}
                style={{ borderColor: `${color}40`, background: `${color}0d`, transitionDelay: `${i * 100}ms` }}
              >
                <div className="relative px-4 pt-4">
                  <span
                    className="absolute left-5 top-5 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold"
                    style={{ background: `${color}25`, color }}
                  >
                    0{i + 1}
                  </span>
                  <div className="rounded-2xl bg-gray-950/60 p-3">
                    <FieldArt kind={p.kind} className="mx-auto h-32 w-full" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="mb-2 text-lg font-bold text-white">{p.title}</h3>
                  <p className="mb-4 break-keep text-sm leading-relaxed text-white/60">
                    <Hl text={p.desc} />
                  </p>

                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {p.outputs.map((o) => (
                      <span key={o} className="rounded-md bg-white/[0.06] px-2 py-1 text-[11px] text-white/70">
                        {o}
                      </span>
                    ))}
                  </div>

                  {/* 이 프로젝트에 쓰이는 축 */}
                  <div className="mt-auto border-t border-white/10 pt-3">
                    <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-white/35">사용하는 축</div>
                    <div className="flex gap-1.5">
                      {axes.map((a) => {
                        const on = p.axes.includes(a.kind);
                        const ac = AXIS_COLORS[a.kind];
                        return (
                          <span
                            key={a.kind}
                            className="flex-1 truncate rounded-md border px-1.5 py-1 text-center text-[10px] font-semibold"
                            style={
                              on
                                ? { borderColor: `${ac}70`, background: `${ac}22`, color: ac }
                                : { borderColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.22)" }
                            }
                            title={on ? `${axisName(a.kind)} 사용` : `${axisName(a.kind)} 미사용`}
                          >
                            {on ? "●" : "○"} {SHORT_AXIS[a.kind]}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
