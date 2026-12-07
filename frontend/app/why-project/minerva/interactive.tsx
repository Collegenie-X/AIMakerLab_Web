"use client"

import { useState } from "react"
import { BookOpen, Briefcase, Lightbulb, MapPin, MessageCircle } from "lucide-react"
import { Highlight as H } from "../components/Highlight"
import type { MinervaContent } from "./content"
import { CityScene, LensIcon, type CityKey } from "./scenes"

type Lens = MinervaContent["lenses"]["items"][number]
type Case = MinervaContent["cases"]["items"][number]
type City = MinervaContent["cities"]["list"][number]

const strip = (t: string) => t.replace(/==/g, "")
function wrap(t: string, n: number, max = 3) {
  const words = strip(t).split(" ")
  const lines: string[] = []
  let cur = ""
  for (const w of words) {
    if ((cur + " " + w).trim().length > n && cur) { lines.push(cur); cur = w } else cur = (cur + " " + w).trim()
  }
  if (cur) lines.push(cur)
  if (lines.length > max) { lines.length = max; lines[max - 1] = lines[max - 1].slice(0, n - 1) + "…" }
  return lines
}

function StepTitle({ n, t, color }: { n: string; t: string; color: string }) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-black text-gray-950" style={{ background: color }}>{n}</span>
      <span className="text-sm font-bold text-white">{t}</span>
      <span className="h-px flex-1" style={{ background: `${color}33` }} />
    </div>
  )
}

/** 케이스 해부 흐름도: 사건 → 질문 → 6렌즈 해부 → 대안 */
function CaseFlowSvg({ c, lenses }: { c: Case; lenses: Lens[] }) {
  const hub = { x: 520, y: 170 }
  const R = 108
  const stages = [
    { x: 20, t: "STEP 1 · 사건", col: "#94a3b8" },
    { x: 220, t: "STEP 2 · 질문", col: "#e879f9" },
    { x: 405, t: "STEP 3 · 6렌즈 해부", col: "#a78bfa" },
    { x: 690, t: "STEP 4 · 대안", col: "#34d399" },
  ]
  return (
    <svg viewBox="0 0 900 340" className="h-auto w-full" role="img" aria-label={`${c.company} 케이스를 사건, 질문, 6개 렌즈 해부, 대안 4단계로 분석한 흐름도`}>
      <defs>
        <pattern id="cf-grid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" fill="none" stroke="#fff" strokeOpacity="0.04" /></pattern>
        <marker id="cf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6b7280" /></marker>
        <radialGradient id="cf-hub"><stop offset="0" stopColor="#a78bfa" stopOpacity="0.35" /><stop offset="1" stopColor="#a78bfa" stopOpacity="0" /></radialGradient>
        <filter id="cf-blur"><feGaussianBlur stdDeviation="3" /></filter>
      </defs>
      <rect width="900" height="340" rx="16" fill="url(#cf-grid)" />
      {stages.map((s) => (
        <text key={s.t} x={s.x} y="26" fontSize="11" fontWeight="800" fill={s.col} letterSpacing="0.5">{s.t}</text>
      ))}

      {/* 1 사건 */}
      <g>
        <rect x="20" y="44" width="170" height="250" rx="12" fill="#0b0f19" stroke="#94a3b8" strokeOpacity="0.4" />
        <text x="36" y="70" fontSize="11" fill="#9ca3af">{c.company} · {c.year}</text>
        {wrap(c.title, 12, 2).map((l, i) => <text key={i} x="36" y={92 + i * 18} fontSize="14" fontWeight="800" fill="#fff">{l}</text>)}
        <path d="M36 134H174" stroke="#fff" strokeOpacity="0.08" />
        {wrap(c.summary, 15, 6).map((l, i) => <text key={i} x="36" y={154 + i * 17} fontSize="10.5" fill="#cbd5e1">{l}</text>)}
        <rect x="36" y="262" width="138" height="20" rx="10" fill="#ef4444" fillOpacity="0.15" />
        <text x="105" y="276" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fca5a5">⚠ 기술은 완벽했지만 실패</text>
      </g>
      <path d="M194 170H214" stroke="#6b7280" strokeWidth="1.5" markerEnd="url(#cf-arr)" />

      {/* 2 질문 */}
      <g>
        <rect x="220" y="104" width="160" height="132" rx="12" fill="#e879f9" fillOpacity="0.08" stroke="#e879f9" strokeOpacity="0.5" />
        <text x="236" y="132" fontSize="20" fontWeight="900" fill="#e879f9">Q.</text>
        {wrap(c.question, 12, 4).map((l, i) => <text key={i} x="236" y={156 + i * 18} fontSize="12" fontWeight="700" fill="#f5d0fe">{l}</text>)}
      </g>
      <path d="M384 170H408" stroke="#6b7280" strokeWidth="1.5" markerEnd="url(#cf-arr)" />

      {/* 3 렌즈 허브 */}
      <circle cx={hub.x} cy={hub.y} r="70" fill="url(#cf-hub)" />
      <circle cx={hub.x} cy={hub.y} r={R} fill="none" stroke="#a78bfa" strokeOpacity="0.15" strokeDasharray="3 5">
        <animateTransform attributeName="transform" type="rotate" from={`0 ${hub.x} ${hub.y}`} to={`360 ${hub.x} ${hub.y}`} dur="40s" repeatCount="indefinite" />
      </circle>
      {lenses.map((l, i) => {
        const a = (-90 + i * 60) * (Math.PI / 180)
        const x = hub.x + R * Math.cos(a)
        const y = hub.y + R * Math.sin(a)
        return (
          <g key={l.key}>
            <path d={`M${hub.x} ${hub.y}L${x} ${y}`} stroke={l.color} strokeOpacity="0.5" strokeDasharray="3 4">
              <animate attributeName="stroke-dashoffset" from="14" to="0" dur="1s" repeatCount="indefinite" />
            </path>
            <circle cx={x} cy={y} r="24" fill={l.color} fillOpacity="0.35" filter="url(#cf-blur)" />
            <circle cx={x} cy={y} r="22" fill="#0b0f19" stroke={l.color} strokeWidth="1.5" />
            <text x={x} y={y - 2} textAnchor="middle" fontSize="9" fontWeight="800" fill={l.color}>{l.no}</text>
            <text x={x} y={y + 10} textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">{l.title}</text>
          </g>
        )
      })}
      <circle cx={hub.x} cy={hub.y} r="34" fill="#0b0f19" stroke="#a78bfa" strokeWidth="2" />
      <text x={hub.x} y={hub.y - 3} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">{c.company}</text>
      <text x={hub.x} y={hub.y + 12} textAnchor="middle" fontSize="9" fill="#c4b5fd">원인 해부</text>
      <path d="M642 170H684" stroke="#6b7280" strokeWidth="1.5" markerEnd="url(#cf-arr)" />

      {/* 4 대안 */}
      <g>
        <rect x="690" y="44" width="190" height="250" rx="12" fill="#34d399" fillOpacity="0.07" stroke="#34d399" strokeOpacity="0.5" />
        <text x="706" y="72" fontSize="12" fontWeight="800" fill="#34d399">💡 우리라면 이렇게</text>
        {wrap(c.answer, 15, 6).map((l, i) => <text key={i} x="706" y={98 + i * 18} fontSize="11.5" fill="#d1fae5">{l}</text>)}
        {["작게 검증", "멈춤 기준", "다시 정의"].map((t, i) => (
          <g key={t}>
            <rect x="706" y={216 + i * 24} width="158" height="18" rx="9" fill="#34d399" fillOpacity="0.12" />
            <text x="716" y={229 + i * 24} fontSize="10" fontWeight="700" fill="#6ee7b7">{["①", "②", "③"][i]} {t}</text>
          </g>
        ))}
      </g>
      <text x="450" y="326" textAnchor="middle" fontSize="10.5" fill="#6b7280">사건을 바로 판단하지 않고 → 질문을 뒤집고 → 6개 렌즈로 쪼갠 뒤 → 대안을 냅니다</text>
    </svg>
  )
}

/** 실제 기업 케이스 × 6개 렌즈 */
export function CaseExplorer({ cases, lenses }: { cases: Case[]; lenses: Lens[] }) {
  const [active, setActive] = useState(cases[0].key)
  const c = cases.find((x) => x.key === active) ?? cases[0]
  return (
    <div className="mb-10">
      <div role="tablist" aria-label="기업 케이스" className="mb-6 grid grid-cols-2 gap-2 md:grid-cols-4">
        {cases.map((x) => {
          const on = x.key === active
          return (
            <button
              key={x.key}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(x.key)}
              className={`rounded-2xl border p-4 text-left transition ${
                on ? "border-violet-400/60 bg-violet-500/15" : "border-white/10 bg-white/[0.02] hover:border-violet-400/40"
              }`}
            >
              <div className="text-xs text-gray-500">{x.company} · {x.year}</div>
              <div className={`mt-1 text-sm font-bold break-keep ${on ? "text-white" : "text-gray-300"}`}>{x.title}</div>
            </button>
          )
        })}
      </div>

      <div role="tabpanel" className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
        <div className="-mx-2 mb-8 overflow-x-auto px-2 [scrollbar-width:none]">
          <div className="min-w-[760px]"><CaseFlowSvg c={c} lenses={lenses} /></div>
        </div>
        <StepTitle n="1" color="#94a3b8" t="사건 — 무슨 일이 있었나" />
        <div className="mb-6 grid gap-4 md:grid-cols-[1fr_auto] md:items-start">
          <p className="text-sm leading-relaxed text-gray-400 break-keep"><H text={c.summary} /></p>
          <div className="rounded-xl border border-fuchsia-500/30 bg-fuchsia-500/[0.07] px-4 py-3 text-sm font-semibold text-fuchsia-200 break-keep md:max-w-xs">
            <div className="mb-1 text-[11px] font-bold tracking-widest text-fuchsia-400">STEP 2 · 질문 뒤집기</div>
            Q. {c.question}
          </div>
        </div>
        <StepTitle n="3" color="#a78bfa" t="해부 — 6개 렌즈로 원인 찾기" />
        <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {lenses.map((l) => (
            <div key={l.key} className="rounded-2xl border bg-gray-950/70 p-5" style={{ borderColor: `${l.color}44` }}>
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-bold" style={{ color: l.color }}>{l.no}</span>
                <span className="text-sm font-bold" style={{ color: l.color }}>{l.title} 렌즈</span>
              </div>
              <p className="text-sm leading-relaxed text-gray-300 break-keep">
                <H text={c.lenses[l.key as keyof Case["lenses"]]} />
              </p>
            </div>
          ))}
        </div>
        <StepTitle n="4" color="#34d399" t="대안 — 우리라면 어떻게 했을까" />
        <div className="flex gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-5">
          <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <div>
            <div className="mb-1 text-xs font-bold tracking-widest text-emerald-400">우리라면 이렇게 — 토론 결론 예시</div>
            <p className="text-sm leading-relaxed text-gray-200 break-keep"><H text={c.answer} /></p>
          </div>
        </div>
      </div>
    </div>
  )
}

/** 7개 도시 — 장면 카드 갤러리 + 상세 패널 */
export function CityExplorer({ cities }: { cities: City[] }) {
  const [active, setActive] = useState(cities[0].key)
  const c = cities.find((x) => x.key === active) ?? cities[0]
  const card = (x: City, big: boolean) => {
    const on = x.key === active
    return (
      <button
        key={x.key}
        role="tab"
        aria-selected={on}
        onClick={() => setActive(x.key)}
        className={`group overflow-hidden rounded-2xl border text-left transition hover:-translate-y-1 ${on ? "" : "border-white/10"}`}
        style={on ? { borderColor: x.color, boxShadow: `0 0 0 2px ${x.color}55, 0 12px 40px -12px ${x.color}88` } : undefined}
      >
        <CityScene city={x.key as CityKey} color={x.color} uid={`card-${x.key}`} />
        <div className="flex items-center justify-between gap-2 bg-gray-950/90 px-4 py-3">
          <div className="min-w-0">
            <div className={`font-bold break-keep ${big ? "text-lg" : "text-sm"}`} style={{ color: x.color }}>{x.city}</div>
            <div className="truncate text-[11px] text-gray-500">{x.landmark}</div>
          </div>
          <span className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold" style={{ background: `${x.color}22`, color: x.color }}>{x.semester}</span>
        </div>
      </button>
    )
  }
  return (
    <div>
      <div role="tablist" aria-label="도시" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {["1학년", "2학년", "3학년", "4학년"].map((yr, i) => (
          <div key={yr} className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-violet-500/20 text-xs font-extrabold text-violet-300">{i + 1}</span>
              <span className="text-sm font-bold text-white">{yr}</span>
              <span className="text-xs text-gray-500">{i === 0 ? "한 도시에서 1년" : "학기마다 이사"}</span>
            </div>
            {cities.filter((x) => x.year === yr).map((x) => card(x, i === 0))}
          </div>
        ))}
      </div>

      <div role="tabpanel" className="mt-6 grid overflow-hidden rounded-3xl border bg-gray-950/70 md:grid-cols-[1fr_1.3fr]" style={{ borderColor: `${c.color}55` }}>
        <div className="relative">
          <CityScene city={c.key as CityKey} color={c.color} uid="panel" fill />
        </div>
        <div className="p-6 md:p-8">
          <div className="mb-5 flex flex-wrap items-baseline gap-3">
            <MapPin className="h-5 w-5 self-center" style={{ color: c.color }} />
            <h3 className="text-2xl font-extrabold text-white">{c.city}</h3>
            <span className="text-sm text-gray-500">{c.en}</span>
            <span className="rounded-full px-3 py-1 text-xs font-semibold" style={{ background: `${c.color}22`, color: c.color }}>{c.year} {c.semester}</span>
          </div>
          <div className="mb-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <div className="mb-1 text-xs font-bold tracking-widest text-gray-500">살면서 배우는 문화</div>
            <p className="text-sm leading-relaxed text-gray-200 break-keep"><H text={c.culture} /></p>
          </div>
          <dl className="mb-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
              <dt className="mb-1 text-xs font-bold tracking-widest text-gray-500">도시의 산업</dt>
              <dd className="text-sm text-gray-200 break-keep"><H text={c.industry} /></dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
              <dt className="mb-1 text-xs font-bold tracking-widest text-gray-500">협업 기관 유형</dt>
              <dd className="text-sm text-gray-200 break-keep">{c.partners}</dd>
            </div>
          </dl>
          <div className="rounded-2xl p-5" style={{ background: `${c.color}12`, border: `1px solid ${c.color}44` }}>
            <div className="mb-2 text-xs font-bold tracking-widest" style={{ color: c.color }}>예시 프로젝트 과제</div>
            <p className="mb-3 text-base font-semibold leading-relaxed text-white break-keep"><H text={c.challenge} /></p>
            <div className="text-xs text-gray-400">핵심 렌즈 · <span className="font-semibold text-gray-200">{c.lens}</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}

type LensDetail = MinervaContent["lensDetails"][keyof MinervaContent["lensDetails"]]

/** 6개 렌즈 — 수업 · 프로젝트 · 사고 습관 · 읽을거리 */
export function LensExplorer({ lenses, details }: { lenses: Lens[]; details: Record<string, LensDetail> }) {
  const [active, setActive] = useState(lenses[0].key)
  const l = lenses.find((x) => x.key === active) ?? lenses[0]
  const d = details[l.key]
  return (
    <div>
      <div role="tablist" aria-label="렌즈" className="mb-4 grid grid-cols-3 gap-2 md:grid-cols-6">
        {lenses.map((x) => {
          const on = x.key === active
          return (
            <button
              key={x.key}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(x.key)}
              className={`flex flex-col items-center gap-1 rounded-2xl border px-2 py-4 transition hover:-translate-y-0.5 ${on ? "" : "border-white/10 bg-white/[0.02]"}`}
              style={on ? { borderColor: x.color, background: `${x.color}1a` } : undefined}
            >
              <LensIcon kind={x.key} color={on ? x.color : "#6b7280"} size={36} />
              <span className="text-sm font-bold" style={{ color: on ? x.color : "#d1d5db" }}>{x.title}</span>
              <span className="hidden text-[10px] text-gray-500 md:block">{x.en}</span>
            </button>
          )
        })}
      </div>

      <div role="tabpanel" className="rounded-3xl border bg-gray-950/70 p-6 md:p-8" style={{ borderColor: `${l.color}55` }}>
        <div className="mb-6 flex items-start gap-4">
          <div className="shrink-0 rounded-2xl p-2" style={{ background: `${l.color}1a` }}><LensIcon kind={l.key} color={l.color} size={56} /></div>
          <div>
            <div className="text-xs font-bold tracking-widest" style={{ color: l.color }}>LENS {l.no} · {l.en}</div>
            <p className="mt-1 text-xl font-bold leading-snug text-white md:text-2xl break-keep">“<H text={l.question} />”</p>
          </div>
        </div>
        <div className="mb-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-widest text-sky-300"><MessageCircle className="h-4 w-4" />수업에서 — 토론 질문</div>
            <p className="text-sm leading-relaxed text-gray-200 break-keep"><H text={d.classQ} /></p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-widest text-amber-300"><Briefcase className="h-4 w-4" />프로젝트에서 — 기업 과제 적용</div>
            <p className="text-sm leading-relaxed text-gray-200 break-keep"><H text={d.project} /></p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <div className="mb-2 text-xs font-bold tracking-widest text-gray-500">관련 사고 습관(HC) 예</div>
            <div className="flex flex-wrap gap-1.5">
              {d.hcs.map((h) => (
                <span key={h} className="rounded-md px-2 py-1 font-mono text-xs" style={{ background: `${l.color}1a`, color: l.color }}>{h}</span>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-widest text-gray-500"><BookOpen className="h-4 w-4" />미리 읽어 오는 책</div>
            <p className="text-sm text-gray-200 break-keep">{d.reading}</p>
            <p className="mt-1 text-xs text-gray-500 break-keep">사상적 뿌리 · {l.roots}</p>
          </div>
          <div className="rounded-2xl border border-rose-500/25 bg-rose-500/[0.05] p-5">
            <div className="mb-2 text-xs font-bold tracking-widest text-rose-300">이 렌즈가 막는 함정</div>
            <p className="text-sm text-gray-200 break-keep"><H text={l.trap} /></p>
            <p className="mt-1 text-xs text-gray-500 break-keep">실전 도구 · {l.tools}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
