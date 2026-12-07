import type { Metadata } from "next"
import { Check, ExternalLink, RotateCcw, Minus, Plus } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Highlight as H } from "../components/Highlight"
import { CompareLists, CtaBlock, Figure, PageHero, SectionHeader, Takeaway } from "../components/blocks"
import { meisterContent } from "./content"
import { ChoiceForkSvg, MeisterHeroSvg, PerceptionShiftSvg, ReasonIconSvg, ClubProjectSvg, HighSchoolProjectSvg, VacationTimelineSvg } from "./visuals"
import { PickStepsSvg, SchoolCompareSvg, AdmissionCalendarSvg, CareerFunnelSvg, CollegePathSvg, SchoolIcon, Top20RadarSvg } from "./infographics"

export const metadata: Metadata = {
  title: "마이스터고 · 특성화고 | 왜 프로젝트인가",
  description: "마이스터고·특성화고 입학 전형, 대기업 취업 현황, 상위 20%의 공통점, 특성화고 전형 대입, 중1부터 고3까지 방학의 중요성, 고입·취업·진학의 큰 선택 — 기술로 먼저 출발하는 길",
}

const { hero, rise, compare, admission, fields, vacation, careers, top, college, choices, ai, source, sources, cta } = meisterContent

export default function MeisterPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-950 text-gray-100">
      <Header />
      <main className="flex-1">
        <PageHero {...hero}>
          <div className="mx-auto max-w-4xl"><MeisterHeroSvg /></div>
        </PageHero>

        {/* 01 Rise */}
        <section id={rise.id} className="scroll-mt-32 py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader {...rise} />
            <Figure caption="==막다른 길==로 보이던 선택이, 지금은 ==계단처럼 쌓이는 경력==의 출발점입니다">
              <PerceptionShiftSvg />
            </Figure>
            <CompareLists before={rise.before} after={rise.after} accent="emerald" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {rise.reasons.map((r) => (
                <div key={r.title} className="rounded-2xl border bg-gray-950/60 p-6" style={{ borderColor: `${r.color}55` }}>
                  <div className="mb-4"><ReasonIconSvg kind={r.icon} color={r.color} /></div>
                  <h3 className="mb-2 font-bold" style={{ color: r.color }}>{r.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-400 break-keep"><H text={r.desc} /></p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid items-center gap-8 rounded-3xl border-2 border-pink-400/40 bg-gradient-to-br from-pink-500/10 via-gray-950 to-violet-500/10 p-6 md:grid-cols-2 md:p-10">
              <div>
                <span className="mb-4 inline-block rounded-full bg-pink-500 px-3 py-1 text-xs font-bold text-gray-950">★ {rise.club.badge}</span>
                <h3 className="mb-4 text-2xl font-bold text-white break-keep md:text-3xl"><H text={rise.club.title} /></h3>
                <p className="mb-6 leading-relaxed text-gray-300 break-keep"><H text={rise.club.desc} /></p>
                <ul className="space-y-3">
                  {rise.club.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm text-gray-300 break-keep"><Check className="mt-0.5 h-4 w-4 shrink-0 text-pink-400" /><span><H text={p} /></span></li>
                  ))}
                </ul>
              </div>
              <ClubProjectSvg />
            </div>
          </div>
        </section>

        {/* 02 Compare */}
        <section id={compare.id} className="scroll-mt-32 border-y border-white/5 bg-white/[0.015] py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader {...compare} />
            <div className="overflow-x-auto">
              <Figure caption="도넛은 ==실습 · 전공 수업 비중==, 문의 너비는 ==졸업 후 주로 가는 길== (대략적 경향)">
                <div className="min-w-[760px]"><SchoolCompareSvg /></div>
              </Figure>
            </div>
            <details className="group">
              <summary className="mb-4 cursor-pointer text-center text-sm text-gray-400 hover:text-white">표로 자세히 비교하기 ▾</summary>
            <div className="overflow-x-auto rounded-3xl border border-white/10">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead>
                  <tr className="bg-white/[0.04]">
                    <th className="w-24 p-4" />
                    {compare.columns.map((c, i) => (
                      <th key={c} className={`p-4 text-base font-bold ${i === 0 ? "text-violet-300" : i === 1 ? "text-sky-300" : "text-gray-300"}`}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compare.rows.map((r) => (
                    <tr key={r.k} className="border-t border-white/5 align-top">
                      <td className="p-4 font-semibold text-gray-400">{r.k}</td>
                      {r.v.map((v, i) => (
                        <td key={i} className="p-4 leading-relaxed text-gray-300 break-keep"><H text={v} /></td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            </details>
          </div>
        </section>

        {/* 03 Admission */}
        <section id={admission.id} className="scroll-mt-32 py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader {...admission} />
            <div className="overflow-x-auto">
              <Figure caption="==10월 마이스터고 → 11월 특성화고 특별 → 12월 일반== — 막대는 전형별 반영 비중">
                <div className="min-w-[760px]"><AdmissionCalendarSvg /></div>
              </Figure>
            </div>
            
          </div>
        </section>

        {/* 04 Fields */}
        <section id={fields.id} className="scroll-mt-32 border-y border-white/5 bg-white/[0.015] py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader {...fields} />
            <h3 className="mb-5 text-lg font-bold text-violet-200">이런 학교들이 있습니다</h3>
            <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {fields.schools.map((sc) => (
                <div key={sc.name} className="overflow-hidden rounded-2xl border bg-gray-950/60" style={{ borderColor: `${sc.color}55` }}>
                  <SchoolIcon kind={sc.kind} color={sc.color} />
                  <div className="p-5">
                    <div className="mb-1 flex items-center gap-2">
                      <h4 className="text-lg font-bold text-white">{sc.name}</h4>
                      <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${sc.type === "마이스터고" ? "bg-violet-500/15 text-violet-300" : "bg-sky-500/15 text-sky-300"}`}>{sc.type}</span>
                      <span className="text-[11px] text-gray-500">{sc.region}</span>
                    </div>
                    <p className="mb-4 text-xs text-gray-400 break-keep">{sc.what}</p>
                    <div className="mb-3 flex items-baseline gap-2">
                      <span className="text-2xl font-black" style={{ color: sc.color }}>{sc.rate}</span>
                      <span className="text-[11px] text-gray-500">취업률 (2023 졸업생 · 학교알리미)</span>
                    </div>
                    <p className="mb-2 text-[11px] font-semibold text-gray-500">졸업 후 들어간 곳</p>
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {sc.employers.map((e) => (
                        <span key={e} className="rounded-md px-2 py-1 text-xs font-bold text-white" style={{ background: `${sc.color}26`, boxShadow: `inset 0 0 0 1px ${sc.color}66` }}>{e}</span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 border-t border-white/5 pt-3 text-[11px]">
                      <a href={sc.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-gray-300 underline-offset-2 hover:underline"><ExternalLink className="h-3 w-3" />학교 홈페이지</a>
                      <a href={sc.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-gray-500 underline-offset-2 hover:underline"><ExternalLink className="h-3 w-3" />출처 · {sc.source}</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <h3 className="mb-2 text-lg font-bold text-sky-200">특성화고 학과 계열 — 몇 개 학교가 있을까</h3>
            <p className="mb-5 text-xs text-gray-500 break-keep">{fields.specialNote}</p>
            <div className="mb-14 space-y-3">
              {fields.special.map((sp) => (
                <div key={sp.name} className="grid items-center gap-3 rounded-2xl border border-white/10 bg-gray-950/60 p-4 md:grid-cols-[140px_1fr_auto]">
                  <span className="font-bold" style={{ color: sp.color }}>{sp.name}</span>
                  <div className="flex items-center gap-3">
                    <div className="h-4 flex-1 rounded-full bg-white/5">
                      <div className="h-4 rounded-full" style={{ width: `${(sp.count / 47) * 100}%`, background: sp.color }} />
                    </div>
                    <span className="w-14 text-right text-lg font-black text-white">{sp.count}<span className="text-xs text-gray-500">곳</span></span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {sp.schools.map(([n, u]) => (
                      <a key={n} href={u} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-md bg-white/5 px-2 py-1 text-xs text-gray-200 hover:bg-white/10">{n}<ExternalLink className="h-3 w-3 text-gray-500" /></a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <h3 className="mb-5 text-center text-xl font-bold text-white">학교 고르기 5단계 — 어디서 확인하나</h3>
            <div className="overflow-x-auto">
              <Figure caption="각 단계의 ==공식 확인처==를 눌러 바로 확인하세요. 취업률은 해마다 바뀝니다.">
                <div className="min-w-[760px]"><PickStepsSvg steps={fields.steps} /></div>
                <div className="mt-4 grid min-w-[760px] grid-cols-5 gap-2">
                  {fields.steps.map((st) => (
                    <a key={st.n} href={st.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/10 px-2 py-2 text-xs text-sky-300 hover:bg-white/5">
                      <ExternalLink className="h-3 w-3" />{st.tool}
                    </a>
                  ))}
                </div>
              </Figure>
            </div>
          </div>
        </section>

        {/* 04 Vacation */}
        <section id={vacation.id} className="scroll-mt-32 py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader {...vacation} />
            <div className="overflow-x-auto">
              <Figure caption="중1 여름부터 중3 겨울까지 — ==원서(중3 가을) 전 방학은 다섯 번==, 마지막은 합격 후의 준비">
                <div className="min-w-[760px]"><VacationTimelineSvg items={vacation.middle} /></div>
              </Figure>
            </div>
            <div className="mb-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {vacation.middle.map((v) => (
                <div key={v.when} className="rounded-2xl border border-white/10 bg-gray-950/60 p-5">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="text-lg">{v.emoji}</span>
                    <span className="rounded-md bg-violet-500/15 px-2 py-0.5 text-xs font-bold text-violet-300">{v.when}</span>
                  </div>
                  <h4 className="mb-2 font-bold text-white break-keep">{v.goal}</h4>
                  <p className="mb-3 text-sm leading-relaxed text-gray-400 break-keep">{v.todo}</p>
                  <span className="inline-block rounded-md bg-white/5 px-2 py-1 text-[11px] text-gray-300">→ {v.output}</span>
                </div>
              ))}
            </div>
            <h3 className="mb-6 text-center text-xl font-bold text-white">고등학교 3년도, 프로젝트가 실력을 만듭니다</h3>
            <div className="overflow-x-auto">
              <Figure caption="학년마다 ==프로젝트의 규모와 팀==이 커지고, 결국 ==하나의 포트폴리오==로 모입니다">
                <div className="min-w-[680px]"><HighSchoolProjectSvg /></div>
              </Figure>
            </div>
            <div className="mb-14 grid gap-4 md:grid-cols-3">
              {vacation.high.map((h) => (
                <div key={h.when} className="relative rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.04] p-6">
                  <div className="mb-1 text-xs font-bold text-emerald-300">{h.when}</div>
                  <h4 className="mb-2 text-lg font-bold text-white">{h.goal}</h4>
                  <p className="text-sm leading-relaxed text-gray-400 break-keep"><H text={h.desc} /></p>
                </div>
              ))}
            </div>
            <Takeaway text={vacation.quote} />
          </div>
        </section>

        {/* 06 Careers */}
        <section id={careers.id} className="scroll-mt-32 border-y border-white/5 bg-white/[0.015] py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader {...careers} />
            <div className="overflow-x-auto">
              <Figure caption="졸업생 100명 중 ==약 70~80명이 취업==, 대기업 · 공기업은 ==학교 추천==이 첫 관문">
                <div className="min-w-[780px]"><CareerFunnelSvg /></div>
              </Figure>
            </div>
            <h3 className="mb-6 text-center text-2xl font-bold text-white">졸업생이 실제로 들어간 기업</h3>
            <div className="mb-6 grid gap-4 md:grid-cols-2">
              {careers.wall.map((w) => (
                <div key={w.field} className="rounded-3xl border p-6" style={{ borderColor: `${w.color}55`, background: `${w.color}0d` }}>
                  <h4 className="mb-4 text-sm font-bold" style={{ color: w.color }}>{w.field}</h4>
                  <div className="flex flex-wrap gap-2">
                    {w.firms.map(([firm, from]) => (
                      <div key={firm} className="rounded-xl border border-white/10 bg-gray-950/70 px-3 py-2">
                        <div className="text-base font-black text-white">{firm}</div>
                        <div className="text-[11px] text-gray-500">{from}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-gray-500 break-keep"><H text={careers.note} /></p>
          </div>
        </section>

        {/* 07 Top 20% */}
        <section id={top.id} className="scroll-mt-32 py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader {...top} />
            <div className="overflow-x-auto">
              <Figure caption="초록 육각형이 클수록 추천 순번이 앞섭니다 — ==프로젝트 · 자격증 · 대회==에서 차이가 가장 큽니다">
                <div className="min-w-[700px]"><Top20RadarSvg traits={top.traits} /></div>
              </Figure>
            </div>
            <Takeaway text={top.quote} />
          </div>
        </section>

        {/* 08 College */}
        <section id={college.id} className="scroll-mt-32 border-y border-white/5 bg-white/[0.015] py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader {...college} />
            <div className="overflow-x-auto">
              <Figure caption="먼저 일하면 ==현장에서 생긴 질문==을 들고 대학에 갑니다">
                <div className="min-w-[780px]"><CollegePathSvg /></div>
              </Figure>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {college.paths.map((c) => (
                <div key={c.name} className="rounded-3xl border bg-gray-950/60 p-6" style={{ borderColor: `${c.color}55` }}>
                  <span className="rounded-md px-2 py-0.5 text-xs font-bold" style={{ background: `${c.color}22`, color: c.color }}>{c.when}</span>
                  <h3 className="mb-4 mt-3 text-lg font-bold text-white break-keep">{c.name}</h3>
                  <dl className="space-y-3 text-sm">
                    <div><dt className="text-xs text-gray-500">지원 자격</dt><dd className="text-gray-300 break-keep"><H text={c.who} /></dd></div>
                    <div><dt className="text-xs text-gray-500">평가</dt><dd className="text-gray-300 break-keep"><H text={c.how} /></dd></div>
                    <div><dt className="text-xs text-gray-500">포인트</dt><dd className="text-gray-400 break-keep"><H text={c.tip} /></dd></div>
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 09 Choices */}
        <section id={choices.id} className="scroll-mt-32 py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader {...choices} />
            <div className="overflow-x-auto">
              <Figure caption="네 번의 갈림길 — 막대 높이는 ==되돌리는 데 드는 힘==">
                <div className="min-w-[640px]"><ChoiceForkSvg items={choices.items} /></div>
              </Figure>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {choices.items.map((c, i) => (
                <div key={c.title} className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-7">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-fuchsia-500/20 text-sm font-bold text-fuchsia-200">{i + 1}</span>
                    <div>
                      <div className="text-xs font-semibold text-fuchsia-300">{c.when}</div>
                      <h3 className="text-lg font-bold text-white break-keep">{c.title}</h3>
                    </div>
                  </div>
                  <p className="mb-4 text-xs text-gray-500 break-keep">{c.pick}</p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2 text-gray-300 break-keep"><Plus className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /><span><H text={c.gain} /></span></li>
                    <li className="flex gap-2 text-gray-300 break-keep"><Minus className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" /><span><H text={c.lose} /></span></li>
                    <li className="flex gap-2 text-gray-300 break-keep"><RotateCcw className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" /><span><H text={c.undo} /></span></li>
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10 AI */}
        <section id={ai.id} className="scroll-mt-32 border-y border-white/5 bg-white/[0.015] py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader {...ai} />
            <CompareLists before={ai.before} after={ai.after} accent="emerald" />
            <div className="flex gap-3 rounded-3xl border border-violet-500/30 bg-violet-500/[0.06] p-7 text-sm leading-relaxed text-gray-200 break-keep">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-violet-300" /><span><H text={ai.link} /></span>
            </div>
            <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <h3 className="mb-3 text-sm font-bold text-gray-300">출처</h3>
              <ul className="space-y-1.5 text-xs">
                {sources.map((x) => (
                  <li key={x.url}><a href={x.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sky-300 underline-offset-2 hover:underline"><ExternalLink className="h-3 w-3" />{x.label}</a></li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-gray-500 break-keep">{source}</p>
            </div>
          </div>
        </section>

        <CtaBlock {...cta} />
      </main>
      <Footer />
    </div>
  )
}
