"use client";
import { WebAppMockSvg } from "../../why-project/vibe-coding/mockups";
import Link from "next/link";
import { Hl, stripHl } from "@/lib/highlight";
import { useAboutSectionContent, type ProjectsSectionContent } from "@/app/about/hooks/useAboutContent";
import { Github, Cloud, Server, GitBranch, ArrowRight, ArrowUpRight, Rocket } from "lucide-react";

type ProjectTheme = ProjectsSectionContent["items"][number]["theme"];

const stack = [
  {
    icon: Cloud,
    label: "Vercel",
    desc: "프론트엔드 배포 · Edge 최적화",
    accent: "from-sky-400 to-blue-500",
    shadow: "shadow-sky-500/25",
  },
  {
    icon: Server,
    label: "Django",
    desc: "백엔드 API · 관리자 시스템",
    accent: "from-emerald-400 to-teal-500",
    shadow: "shadow-emerald-500/25",
  },
  {
    icon: Github,
    label: "GitHub",
    desc: "협업 · 코드 리뷰 · 이슈 관리",
    accent: "from-violet-400 to-purple-500",
    shadow: "shadow-violet-500/25",
  },
  {
    icon: GitBranch,
    label: "CI/CD",
    desc: "자동 빌드 · 테스트 · 무중단 배포",
    accent: "from-amber-400 to-orange-500",
    shadow: "shadow-amber-500/25",
  },
];

/** About 페이지와 같은 테마 키 → 홈 카드 색상 */
const THEME_ACCENT: Record<ProjectTheme, string> = {
  orange: "#F59E0B",
  blue: "#38BDF8",
  green: "#34D399",
  pink: "#F472B6",
  purple: "#A78BFA",
  yellow: "#FACC15",
};

export function OutsourcingSection() {
  // 프로젝트 목록은 About 페이지(public/about/about-content.json → projects)와 같은 데이터를 씁니다
  const { content: projects } = useAboutSectionContent("projects");

  return (
    <section id="outsourcing" className="relative overflow-hidden bg-gray-950 py-24 text-white">
      <div className="ai-glow pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="ai-glow pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl" style={{ animationDelay: "2s" }} />
      <div className="ai-grid-bg pointer-events-none absolute inset-0 opacity-30" />

      <div className="container relative mx-auto px-4">
        <div className="mb-14 text-center">
          <div className="ai-chip mb-4 border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
            <Rocket className="h-3.5 w-3.5" />
            OUTSOURCING · CUSTOM DEV
          </div>
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            아이디어를 <span className="ai-gradient-text">서비스</span>로 만들어 드립니다
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-white/70">
            기획부터 배포, 운영까지 — 웹/앱 외주 개발을 풀스택으로 지원합니다
          </p>
        </div>

        {/* Tech stack */}
        <div className="mx-auto mb-12 max-w-5xl rounded-3xl border border-white/10 bg-white/[0.02] p-3 md:p-6">
          <WebAppMockSvg />
          <p className="mt-3 text-center text-sm text-white/45">하나의 Django 백엔드로 <span className="text-white/80">웹 서비스와 모바일 앱</span>을 함께 운영합니다</p>
        </div>

        <div className="mb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map(({ icon: Icon, label, desc, accent, shadow }) => (
            <div
              key={label}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06]"
            >
              <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accent} opacity-50 transition-opacity group-hover:opacity-100`} />
              <div className="flex items-center gap-3">
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${accent} shadow-lg ${shadow}`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div className="font-semibold">{label}</div>
              </div>
              <div className="mt-3 break-keep text-sm leading-relaxed text-white/55">{desc}</div>
            </div>
          ))}
        </div>

        {/* Project showcase — About 「대표가 직접 만든 서비스」와 동일 데이터 */}
        {projects && (
          <>
            <div className="mb-3 flex items-center gap-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/15" />
              <h3 className="whitespace-nowrap text-lg font-bold text-white md:text-xl">{projects.heading}</h3>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/15" />
            </div>
            <p className="mx-auto mb-8 max-w-2xl break-keep text-center text-sm text-white/50">
              <Hl text={projects.subtitle} />
            </p>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {projects.items.map((p) => {
                const accent = THEME_ACCENT[p.theme] ?? "#A78BFA";
                const body = (
                  <div
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white/[0.04] transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-black/50"
                    style={{ borderColor: `${accent}35` }}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden" style={{ background: `linear-gradient(135deg, ${accent}55, #0b1020)` }}>
                      {p.image && (
                        <img
                          src={p.image}
                          alt={stripHl(p.title)}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
                        />
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent" />
                      <span
                        className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur-md"
                        style={{ background: `${accent}30`, color: accent, border: `1px solid ${accent}60` }}
                      >
                        {p.categoryBadge}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="mb-2 flex items-start justify-between gap-3">
                        <h4 className="text-lg font-bold text-white">{p.title}</h4>
                        {p.url && (
                          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/80" />
                        )}
                      </div>
                      <p className="mb-4 break-keep text-sm leading-relaxed text-white/60">
                        <Hl text={p.description} />
                      </p>
                      <div className="mt-auto flex items-center gap-1.5 text-xs font-medium" style={{ color: accent }}>
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
                        {p.student}
                      </div>
                    </div>
                  </div>
                );

                return p.url ? (
                  <a key={p.id} href={p.url} target="_blank" rel="noopener noreferrer" className="block h-full">
                    {body}
                  </a>
                ) : (
                  <div key={p.id} className="h-full">
                    {body}
                  </div>
                );
              })}
            </div>
          </>
        )}

        <div className="mt-12 text-center">
          <Link
            href="/inquiry/online"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 px-8 py-3 font-semibold text-white shadow-lg shadow-indigo-500/30 transition-shadow hover:shadow-indigo-500/50"
          >
            외주 개발 문의하기
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
