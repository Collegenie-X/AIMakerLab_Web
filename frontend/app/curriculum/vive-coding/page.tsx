"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Hl } from "@/lib/highlight";
import { useViveCodingCurriculumData, type ViveCodingData, type Service } from "./hooks/useAICodingCurriculumData";
import { ServiceArt } from "./components/ServiceArt";
import { HeroClassSVG, RoadmapSVG, StepGlyph } from "./components/ClassArt";

/**
 * 바이브 코딩 수업 페이지 — 기본반(8주 · 서비스 8개) → 심화반(14주 · 7단계 출시)
 * 텍스트는 짧게, 장면은 커스텀 SVG로 보여줍니다. 모든 문구는 vive-coding.json에서 관리합니다.
 */
export default function ViveCodingCurriculumPage() {
  const { data, loading, error } = useViveCodingCurriculumData();

  return (
    <div className="flex min-h-screen flex-col bg-gray-950 text-white">
      <Header />
      <main className="flex-1">
        {loading && <Centered>바이브 코딩 수업 정보를 불러오는 중...</Centered>}
        {error && <Centered>데이터를 불러오지 못했습니다: {error.message}</Centered>}
        {data && <Content data={data} />}
      </main>
      <Footer />
    </div>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-[60vh] items-center justify-center text-gray-400">{children}</div>;
}

const WRAP = "mx-auto w-full max-w-6xl px-4 sm:px-6";

function SectionHead({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="mb-10 text-center">
      <p className="mb-2 text-sm font-bold tracking-widest text-violet-400">{kicker}</p>
      <h2 className="text-3xl font-extrabold sm:text-4xl">
        <Hl text={title} />
      </h2>
      {sub && (
        <p className="mt-3 text-gray-400">
          <Hl text={sub} />
        </p>
      )}
    </div>
  );
}

function Content({ data }: { data: ViveCodingData }) {
  const svc = Object.fromEntries(data.services.map((s) => [s.id, s])) as Record<string, Service>;
  return (
    <>
      <HeroSection data={data} />
      <RoadmapSection data={data} />
      <ClassFlowSection data={data} />
      <BasicSection data={data} svc={svc} />
      <AdvancedSection data={data} svc={svc} />
      <CompareSection data={data} />
      <OutputsSection data={data} />
      <CtaSection data={data} />
    </>
  );
}

/* ─────────────── 1. 히어로 ─────────────── */
function HeroSection({ data }: { data: ViveCodingData }) {
  const { hero } = data;
  return (
    <section className="relative overflow-hidden border-b border-white/5">
      <div className="ai-grid-bg pointer-events-none absolute inset-0 opacity-40" />
      <div className={`${WRAP} relative grid items-center gap-8 py-16 lg:grid-cols-2 lg:py-24`}>
        <div>
          <span className="ai-chip inline-block rounded-full border border-violet-400/40 bg-violet-500/10 px-4 py-1.5 text-sm font-semibold text-violet-300">
            {hero.badge}
          </span>
          <h1 className="mt-6 whitespace-pre-line text-4xl font-black leading-tight sm:text-5xl">
            <Hl text={hero.title} />
          </h1>
          <p className="mt-5 text-lg text-gray-300">
            <Hl text={hero.subtitle} />
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {hero.stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                <div className="ai-gradient-text text-2xl font-black">{s.value}</div>
                <div className="mt-1 text-xs text-gray-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <HeroClassSVG className="w-full" />
      </div>
    </section>
  );
}

/* ─────────────── 2. 로드맵 ─────────────── */
function RoadmapSection({ data }: { data: ViveCodingData }) {
  return (
    <section className={`${WRAP} py-16`}>
      <SectionHead kicker="ROADMAP" title="==8개를 따라 만들고==, 1개를 출시합니다" />
      <RoadmapSVG
        className="w-full"
        serviceColors={data.basic.weeks.map((w) => data.services.find((s) => s.id === w.service)?.color ?? "#A78BFA")}
        stageColors={data.advanced.stages.map((s) => s.color)}
      />
    </section>
  );
}

/* ─────────────── 3. 매 수업 흐름 ─────────────── */
function ClassFlowSection({ data }: { data: ViveCodingData }) {
  const { classFlow } = data;
  const total = classFlow.steps.reduce((a, s) => a + s.minutes, 0);
  const colors = ["#38BDF8", "#A78BFA", "#F472B6", "#FBBF24", "#34D399"];
  return (
    <section className="border-y border-white/5 bg-white/[0.02] py-16">
      <div className={WRAP}>
        <SectionHead kicker="ONE CLASS" title={classFlow.title} sub={classFlow.subtitle} />
        {/* 120분 타임라인 */}
        <div className="flex h-24 overflow-hidden rounded-2xl border border-white/10">
          {classFlow.steps.map((s, i) => (
            <div
              key={s.id}
              style={{ flexGrow: s.minutes, flexBasis: 0, background: `${colors[i]}22`, borderTop: `4px solid ${colors[i]}` }}
              className="flex min-w-[56px] flex-col items-center justify-center gap-1 border-r border-white/5 px-1 text-center last:border-r-0"
            >
              <StepGlyph id={s.id} color={colors[i]} className="h-6 w-6" />
              <span className="text-xs font-bold sm:text-sm">{s.title}</span>
              <span className="text-[11px] text-gray-400">{s.minutes}분</span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-xs text-gray-500">
          <span>0분</span>
          <span>{total}분</span>
        </div>

        {/* 4가지 역할 */}
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {classFlow.roles.map((r, i) => (
            <div key={r.id} className="ai-card-hover rounded-2xl border border-white/10 bg-gray-900 p-5">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: `${colors[i + 1] ?? colors[0]}22` }}>
                <StepGlyph id={r.id} color={colors[i + 1] ?? colors[0]} className="h-7 w-7" />
              </div>
              <div className="text-lg font-bold">{r.title}</div>
              <p className="mt-1 text-sm text-gray-400">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── 4. 기본반 ─────────────── */
function BasicSection({ data, svc }: { data: ViveCodingData; svc: Record<string, Service> }) {
  const { basic } = data;
  const [idx, setIdx] = useState(0);
  const w = basic.weeks[idx];
  const s = svc[w.service];
  const total = basic.inClass.reduce((a, p) => a + p.minutes, 0);
  return (
    <section id="basic" className={`${WRAP} py-20`}>
      <SectionHead kicker={`${basic.label} · ${basic.period}`} title="매주 ==실제 서비스 1개==로 수업합니다" sub={basic.goal} />

      {/* 주차 레일 */}
      <div className="grid grid-cols-4 gap-3 md:grid-cols-8">
        {basic.weeks.map((wk, i) => {
          const sv = svc[wk.service];
          const on = i === idx;
          return (
            <button
              key={wk.week}
              onClick={() => setIdx(i)}
              className={`group rounded-2xl border p-2 text-left transition ${on ? "bg-gray-900" : "border-white/10 bg-gray-900/40 hover:bg-gray-900"}`}
              style={on ? { borderColor: sv.color, boxShadow: `0 0 0 1px ${sv.color}, 0 10px 30px -10px ${sv.color}` } : undefined}
              aria-pressed={on}
            >
              <ServiceArt id={sv.id} color={sv.color} className="w-full" title={sv.name} />
              <div className="mt-2 px-1 text-xs font-bold" style={{ color: sv.color }}>
                {wk.week}주차
              </div>
              <div className="truncate px-1 text-xs text-gray-300">{sv.name}</div>
            </button>
          );
        })}
      </div>

      {/* 선택된 주차 수업 */}
      <div className="mt-8 grid gap-8 rounded-3xl border border-white/10 bg-gray-900 p-6 md:grid-cols-[1.1fr_1fr] md:p-8">
        <div>
          <ServiceArt id={s.id} color={s.color} className="w-full" title={s.name} />
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded-full px-3 py-1 font-bold" style={{ background: `${s.color}22`, color: s.color }}>
              {s.kind}
            </span>
            <span className="text-gray-300">{s.oneLiner}</span>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="ml-auto text-violet-300 underline-offset-4 hover:underline">
              직접 써 보기 ↗
            </a>
          </div>
        </div>
        <div className="flex flex-col">
          <p className="text-sm font-bold" style={{ color: s.color }}>
            {w.week}주차 수업에서 만드는 것
          </p>
          <h3 className="mt-1 text-3xl font-black">{w.build}</h3>

          {/* 수업 안 4단계 */}
          <div className="mt-6 flex h-16 overflow-hidden rounded-xl border border-white/10">
            {basic.inClass.map((p, i) => (
              <div
                key={p.id}
                style={{ flexGrow: p.minutes, flexBasis: 0, background: i === 2 ? `${s.color}33` : "rgba(255,255,255,0.03)" }}
                className="flex min-w-[52px] flex-col items-center justify-center border-r border-white/5 last:border-r-0"
              >
                <StepGlyph id={p.id} color={i === 2 ? s.color : "#94a3b8"} className="h-5 w-5" />
                <span className="mt-0.5 text-[11px] font-semibold">
                  {p.title} {p.minutes}′
                </span>
              </div>
            ))}
          </div>
          <div className="mt-1 text-right text-[11px] text-gray-500">총 {total}분</div>

          <div className="mt-5 flex flex-wrap gap-2">
            {w.learn.map((l) => (
              <span key={l} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm">
                {l}
              </span>
            ))}
          </div>

          <div className="mt-auto flex items-center gap-3 rounded-2xl border border-dashed p-4 pt-4" style={{ borderColor: `${s.color}88` }}>
            <StepGlyph id="url" color={s.color} className="h-8 w-8 shrink-0" />
            <div>
              <div className="text-xs text-gray-400">이번 주 결과물</div>
              <div className="font-bold">{w.output}</div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-6 text-center text-gray-300">
        🎓 수료 기준 · <Hl text={basic.graduation} />
      </p>
    </section>
  );
}

/* ─────────────── 5. 심화반 ─────────────── */
function AdvancedSection({ data, svc }: { data: ViveCodingData; svc: Record<string, Service> }) {
  const { advanced } = data;
  const [week, setWeek] = useState(1);
  const stageOf = (id: string) => advanced.stages.find((s) => s.id === id)!;
  const wk = advanced.weeks.find((w) => w.week === week)!;
  const st = stageOf(wk.stage);
  const ref = svc[wk.ref];

  return (
    <section id="advanced" className="border-y border-white/5 bg-gradient-to-b from-violet-950/30 to-transparent py-20">
      <div className={WRAP}>
        <SectionHead kicker={`${advanced.label} · ${advanced.period}`} title="아이디어에서 ==출시==까지 7단계" sub={advanced.goal} />

        {/* 14주 바 */}
        <div className="grid grid-cols-7 gap-1.5 md:[grid-template-columns:repeat(14,minmax(0,1fr))]">
          {advanced.weeks.map((w) => {
            const c = stageOf(w.stage).color;
            const on = w.week === week;
            return (
              <button
                key={w.week}
                onClick={() => setWeek(w.week)}
                aria-pressed={on}
                className="flex h-14 flex-col items-center justify-center rounded-lg text-xs font-bold transition"
                style={{
                  background: on ? c : `${c}26`,
                  color: on ? "#0b1020" : c,
                  outline: on ? `2px solid ${c}` : undefined,
                  outlineOffset: 2,
                }}
              >
                <span className="text-[10px] opacity-80">W</span>
                {w.week}
              </button>
            );
          })}
        </div>

        {/* 7단계 칩 */}
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {advanced.stages.map((s) => (
            <button
              key={s.id}
              onClick={() => setWeek(s.weeks[0])}
              className="rounded-full border px-3 py-1 text-sm font-semibold transition"
              style={{ borderColor: `${s.color}66`, color: s.color, background: s.id === st.id ? `${s.color}22` : "transparent" }}
            >
              {s.no} {s.title}
            </button>
          ))}
        </div>

        {/* 선택 주차 */}
        <div className="mt-8 grid gap-6 rounded-3xl border border-white/10 bg-gray-900 p-6 md:grid-cols-[1fr_1.2fr] md:p-8">
          <div className="flex flex-col justify-center">
            <div className="flex items-baseline gap-3">
              <span className="text-6xl font-black" style={{ color: st.color }}>
                {wk.week}
              </span>
              <span className="text-gray-400">주차</span>
              <span className="rounded-full px-3 py-1 text-sm font-bold" style={{ background: `${st.color}22`, color: st.color }}>
                {st.no} {st.title}
              </span>
            </div>
            <h3 className="mt-4 text-2xl font-extrabold leading-snug">{wk.class}</h3>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-white/5 p-3">
                <div className="text-xs text-gray-400">이 단계에서 하는 일</div>
                <div className="mt-1 font-semibold">{st.activity}</div>
              </div>
              <div className="rounded-xl p-3" style={{ background: `${st.color}1a` }}>
                <div className="text-xs text-gray-400">산출물</div>
                <div className="mt-1 font-bold" style={{ color: st.color }}>
                  {st.output}
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="mb-2 text-sm text-gray-400">
              수업 참고 사례 · <span className="font-bold" style={{ color: ref.color }}>{ref.name}</span>
            </div>
            <ServiceArt id={ref.id} color={ref.color} className="w-full" title={ref.name} />
          </div>
        </div>

        {/* 학생 프로젝트 예시 */}
        <h3 className="mb-5 mt-16 text-center text-2xl font-extrabold">이런 서비스를 출시해요</h3>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {advanced.examples.map((e) => {
            const m = svc[e.model];
            return (
              <div key={e.title} className="ai-card-hover overflow-hidden rounded-2xl border border-white/10 bg-gray-900">
                <ServiceArt id={m.id} color={m.color} className="w-full" title={m.name} />
                <div className="p-4">
                  <div className="font-bold">{e.title}</div>
                  <div className="mt-1 text-xs text-gray-400">
                    👤 {e.who} · 모델 <span style={{ color: m.color }}>{m.name}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-gray-300">
          🚀 <Hl text={advanced.next} />
        </p>
      </div>
    </section>
  );
}

/* ─────────────── 6. 기본반 vs 심화반 ─────────────── */
function CompareSection({ data }: { data: ViveCodingData }) {
  return (
    <section className={`${WRAP} py-20`}>
      <SectionHead kicker="COMPARE" title="기본반 vs 심화반" />
      <div className="overflow-hidden rounded-3xl border border-white/10">
        <div className="grid grid-cols-[100px_1fr_1fr] bg-white/5 text-sm font-bold sm:grid-cols-[140px_1fr_1fr]">
          <div className="p-4" />
          <div className="border-l border-white/10 p-4 text-sky-300">{data.basic.label}</div>
          <div className="border-l border-white/10 bg-violet-500/10 p-4 text-violet-300">{data.advanced.label}</div>
        </div>
        {data.compare.rows.map((r) => (
          <div key={r.id} className="grid grid-cols-[100px_1fr_1fr] border-t border-white/10 text-sm sm:grid-cols-[140px_1fr_1fr]">
            <div className="p-4 font-semibold text-gray-400">{r.label}</div>
            <div className="border-l border-white/10 p-4">{r.basic}</div>
            <div className="border-l border-white/10 bg-violet-500/5 p-4 font-semibold">{r.advanced}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────── 7. 결과물 · 준비물 ─────────────── */
function OutputsSection({ data }: { data: ViveCodingData }) {
  const colors = ["#22D3EE", "#A78BFA", "#34D399", "#F472B6", "#FBBF24"];
  return (
    <section className="border-t border-white/5 bg-white/[0.02] py-20">
      <div className={WRAP}>
        <SectionHead kicker="OUTPUT" title="수업이 끝나면 ==이것이 남아요==" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {data.outputs.map((o, i) => (
            <div key={o.id} className="rounded-2xl border border-white/10 bg-gray-900 p-5 text-center">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl" style={{ background: `${colors[i]}22` }}>
                <StepGlyph id={o.id} color={colors[i]} className="h-8 w-8" />
              </div>
              <div className="font-bold">{o.title}</div>
              <div className="mt-1 text-xs text-gray-400">{o.desc}</div>
            </div>
          ))}
        </div>

        <h3 className="mb-5 mt-16 text-center text-xl font-bold text-gray-300">수업 준비물</h3>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {data.prep.map((p) => (
            <div key={p.id} className="flex items-center gap-3 rounded-xl border border-white/10 bg-gray-900/60 p-4">
              <StepGlyph id={p.id} color="#A78BFA" className="h-7 w-7 shrink-0" />
              <div>
                <div className="text-sm font-bold">{p.title}</div>
                <div className="text-xs text-gray-400">{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── 8. CTA ─────────────── */
function CtaSection({ data }: { data: ViveCodingData }) {
  const { cta } = data;
  return (
    <section className="relative overflow-hidden py-20">
      <div className="absolute inset-0 bg-gradient-to-r from-violet-700/40 via-fuchsia-700/30 to-cyan-700/30" />
      <div className={`${WRAP} relative text-center`}>
        <h2 className="whitespace-pre-line text-3xl font-black leading-tight sm:text-4xl">
          <Hl text={cta.title} />
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={cta.buttonLink} className="rounded-full bg-white px-7 py-3 font-bold text-gray-900 transition hover:scale-105">
            {cta.buttonText}
          </Link>
          <Link href={cta.secondaryLink} className="rounded-full border border-white/40 px-7 py-3 font-bold transition hover:bg-white/10">
            {cta.secondaryText}
          </Link>
        </div>
      </div>
    </section>
  );
}
