import type { Metadata } from "next"
import { ArrowRight, Check } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Highlight as H } from "../components/Highlight"
import { CtaBlock, Figure, PageHero, SectionHeader, Takeaway } from "../components/blocks"
import { minervaContent } from "./content"
import { minervaStory } from "./story"
import { MvAlumniMapSvg, MvCompetencySvg, MvOutcomeDonutsSvg, MvRankingSvg } from "./story-visuals"
import { CaseExplorer, CityExplorer, LensExplorer } from "./interactive"
import { CampusVsWorldSvg, CityPanoramaSvg, ProjectCycleSvg } from "./scenes"
import { AdmissionPipelineSvg, MinervaBridgeSvg, FlippedFlowSvg, IcebergSvg, LensHexSvg, ProblemFunnelSvg, SeminarSvg, ValueCrossSvg, YearStairSvg } from "./visuals"

export const metadata: Metadata = {
  title: "미네르바 스쿨 | 왜 프로젝트인가",
  description:
    "읽고 와서 토론하는 세미나, 6개 렌즈로 해부하는 실제 기업 문제, 세계 도시 기업과 연계한 학년별 프로젝트 — 테크 기업과 AI 시대가 미네르바 졸업생을 주목하는 이유",
}

const { ranking, competency, alumni } = minervaStory
const { hero, diff, seminar, lenses, lensDetails, project, cases, years, cities, hiring, ai, admission, outcome, link, source, cta } = minervaContent

export default function MinervaPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-950 text-gray-100">
      <Header />
      <main className="flex-1">
        <PageHero {...hero}>
          <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none]">
            <CityPanoramaSvg cities={cities.list} />
          </div>
          <p className="mt-2 text-xs text-gray-500 md:hidden">← 옆으로 밀어 7개 도시 보기 →</p>
        </PageHero>

        {/* 01 */}
        <section id={outcome.id} className="scroll-mt-32 py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader {...ranking} />
            <Figure caption="스탠퍼드·MIT를 제치고 ==세계에서 가장 혁신적인 대학== — 2022년부터 5년 연속"><MvRankingSvg /></Figure>
            <Figure caption="졸업 성과 (미네르바 공개 자료)"><MvOutcomeDonutsSvg /></Figure>
          </div>
        </section>

        {/* 02 */}
        <section id={diff.id} className="scroll-mt-32 border-y border-white/5 bg-white/[0.015] py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader {...diff} />
            <Figure caption="한 건물에서 보내는 4년 vs 네 대륙 7개 도시에서 살아 보는 4년"><CampusVsWorldSvg cities={cities.list} /></Figure>
            <CityExplorer cities={cities.list} />
            <p className="mt-6 text-center text-xs text-gray-500 break-keep">{cities.note}</p>
          </div>
        </section>

        {/* 03 */}
        <section id={lenses.id} className="scroll-mt-32 py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader {...competency} />
            <Figure caption="네 가지 힘을 ==80여 개 사고 습관(HC)==으로 쪼개 4년 내내 훈련합니다"><MvCompetencySvg /></Figure>
            <h3 className="mb-6 mt-4 text-center text-xl font-bold text-white">문제를 볼 때는 6개의 렌즈로</h3>
            <Figure caption="Cornerstone 4과목 + 윤리 + 맥락 = 프로젝트를 통과시키는 여섯 관문"><LensHexSvg items={lenses.items} /></Figure>
            <LensExplorer lenses={lenses.items} details={lensDetails} />
          </div>
        </section>

        {/* 04 */}
        <section id={seminar.id} className="scroll-mt-32 border-y border-white/5 bg-white/[0.015] py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader {...seminar} />
            <Figure caption="같은 90분 — 듣는 시간이 아니라 꺼내 쓰는 시간"><FlippedFlowSvg /></Figure>
            <Figure caption="수업 시간에는 교과서를 다시 설명하지 않습니다 — 읽은 것을 꺼내 부딪힙니다"><SeminarSvg /></Figure>
          </div>
        </section>

        {/* 05 */}
        <section id={project.id} className="scroll-mt-32 py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader {...project} />
            <div className="mb-8 flex flex-col gap-3 rounded-2xl border border-sky-500/30 bg-sky-500/[0.05] p-5 md:flex-row md:items-center">
              <span className="shrink-0 rounded-full bg-sky-500/20 px-3 py-1 text-xs font-bold text-sky-300">{project.example.city} · {project.example.partner}</span>
              <p className="font-semibold text-white break-keep">파트너의 요청 — {project.example.brief}</p>
            </div>
            <Figure caption="한 바퀴를 돌 때마다 서로 다른 렌즈가 켜집니다 (점 색 = 사용하는 렌즈)">
              <ProjectCycleSvg steps={project.steps} lensColors={Object.fromEntries(lenses.items.map((l) => [l.key, l.color]))} />
            </Figure>
            <h3 className="mb-6 mt-4 text-center text-xl font-bold text-white">4년 동안 문제는 점점 실제가 됩니다</h3>
            <Figure caption="생각하는 법 → 전공 → 현지 기업 프로젝트 → 캡스톤"><YearStairSvg items={years.items} /></Figure>
            <Takeaway text={project.quote} />
          </div>
        </section>

        {/* 06 */}
        <section id={cases.id} className="scroll-mt-32 border-y border-white/5 bg-white/[0.015] py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader {...cases} />
            <CaseExplorer cases={cases.items} lenses={lenses.items} />
            <Figure caption="네 케이스 모두 수면 위(기술)는 완벽했습니다 — 문제는 수면 아래에 있었습니다"><IcebergSvg items={lenses.items} /></Figure>
            <Takeaway text={cases.note} />
          </div>
        </section>

        {/* 07 */}
        <section id={hiring.id} className="scroll-mt-32 py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader {...alumni} />
            <Figure caption="졸업생은 ==빅테크·국제기구·컨설팅·명문 대학원·창업==으로 흩어집니다 (미네르바 공개 사례)"><MvAlumniMapSvg /></Figure>
            <Figure caption="AI가 풀이를 맡을수록, ‘문제를 정의하는 사람’이 귀해집니다"><ProblemFunnelSvg /></Figure>
            <Figure caption="AI가 등장한 뒤, 두 가치의 방향이 엇갈렸습니다"><ValueCrossSvg /></Figure>
          </div>
        </section>

        {/* 08 */}
        <section id={admission.id} className="scroll-mt-32 border-y border-white/5 bg-white/[0.015] py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader {...admission} />
            <div className="mb-14 flex flex-col gap-3 md:flex-row md:items-center">
              {admission.steps.map((s, i) => (
                <div key={s.title} className="flex flex-1 items-center gap-3">
                  <div className="flex-1 rounded-2xl border border-violet-500/30 bg-violet-500/[0.05] p-5 text-center">
                    <div className="mb-1 text-xs font-bold text-violet-400">STEP {i + 1}</div>
                    <div className="mb-1 font-bold text-white break-keep">{s.title}</div>
                    <p className="text-xs text-gray-400 break-keep"><H text={s.desc} /></p>
                  </div>
                  {i < admission.steps.length - 1 && <ArrowRight className="hidden h-5 w-5 shrink-0 text-violet-400 md:block" />}
                </div>
              ))}
            </div>
            <Figure caption="점수 필터를 걷어 내고 — 사고력(챌린지)과 실행력(성취 자료)으로 봅니다. 준비 전략은 각 단계로 곧장 연결됩니다">
              <div className="-mx-2 overflow-x-auto px-2 [scrollbar-width:none]"><div className="min-w-[760px]"><AdmissionPipelineSvg /></div></div>
            </Figure>
            <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/[0.05] p-8">
              <h3 className="mb-5 text-lg font-bold text-emerald-300">{admission.prep.title}</h3>
              <ul className="grid gap-3 md:grid-cols-2">
                {admission.prep.items.map((it) => (
                  <li key={it} className="flex gap-3 text-sm text-gray-200 break-keep">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /><span><H text={it} /></span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-16" />
            <h3 className="mb-6 text-center text-xl font-bold text-white">{outcome.korea.title}</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {outcome.korea.items.map((k) => (
                <div key={k.name} className="rounded-2xl border border-sky-500/25 bg-sky-500/[0.05] p-6">
                  <div className="mb-2 font-bold text-sky-200">{k.name}</div>
                  <p className="text-sm leading-relaxed text-gray-300 break-keep"><H text={k.desc} /></p>
                </div>
              ))}
            </div>
            <div className="mt-16" />
            <SectionHeader {...link} />
            <div className="mb-14 grid gap-3 md:grid-cols-4">
              {link.mapping.map((m) => (
                <div key={m.mv} className="rounded-2xl border bg-gray-950/70 p-5 text-center" style={{ borderColor: `${m.color}66` }}>
                  <div className="mb-3 font-bold break-keep" style={{ color: m.color }}>{m.mv}</div>
                  <svg viewBox="0 0 20 24" className="mx-auto mb-3 h-5 w-4" aria-hidden="true">
                    <path d="M10 0 V20 M3 13 l7 8 7 -8" fill="none" stroke={m.color} strokeWidth="2.5" />
                  </svg>
                  <div className="text-sm font-bold text-white break-keep">{m.ours}</div>
                </div>
              ))}
            </div>
            <Figure caption="미네르바 4년의 구조를 고교 프로젝트로 미리 — 두 트랙은 같은 역량으로 이어집니다">
              <div className="-mx-2 overflow-x-auto px-2 [scrollbar-width:none]"><div className="min-w-[760px]"><MinervaBridgeSvg mapping={link.mapping} /></div></div>
            </Figure>
            <Takeaway text={link.quote} />
            <p className="mt-12 text-center text-xs text-gray-600 break-keep">{source}</p>
          </div>
        </section>

        <CtaBlock {...cta} />
      </main>
      <Footer />
    </div>
  )
}
