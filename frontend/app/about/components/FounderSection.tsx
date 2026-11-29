import { Cpu, Code, Quote, GraduationCap, BookOpen, Briefcase, School } from "lucide-react"
import { useAboutSectionContent } from "../hooks/useAboutContent"
import { themeText } from "@/theme"
import { Highlight } from "@/app/why-project/components/Highlight"
import { PhysicalAiArt, VibeCodingArt } from "./FounderTrackArt"
import { aboutColors, themeStyles, sectionBackgrounds, type ThemeColor } from "../config"

const trackIcons = { cpu: Cpu, code: Code }

/**
 * 대표 소개 섹션 — 1인 기업 AI Maker Lab의 대표 김종필
 */
export function FounderSection() {
  const { content, isLoading, error } = useAboutSectionContent("founder")
  if (isLoading || error || !content) return null

  return (
    <section className={`${sectionBackgrounds.founder} py-24`}>
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          {/* 프로필 */}
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                <img
                  src={content.photos?.[0]?.src}
                  alt={`${content.name} 대표 강의 현장`}
                  className="aspect-[4/3] w-full object-cover object-top brightness-125"
                />
              </div>
              <div className="absolute -bottom-5 left-5 right-5 rounded-xl border border-purple-400/30 bg-slate-900/95 px-5 py-4 backdrop-blur">
                <div className="text-xs font-semibold tracking-widest text-purple-300">{content.eyebrow}</div>
                <div className="mt-1 text-2xl font-bold text-white">{content.name}</div>
                <div className="text-sm text-gray-300">{content.role}</div>
              </div>
            </div>

            <div className="mt-8 lg:mt-0">
              <div className="mb-6 flex gap-3">
                <Quote className="h-8 w-8 flex-shrink-0 text-purple-400" />
                <p className="text-xl font-semibold leading-snug text-white md:text-2xl"><Highlight text={content.quote} /></p>
              </div>
              <div className={`space-y-4 ${themeText.body} leading-relaxed ${aboutColors.body}`}>
                {content.intro.map((t, i) => (
                  <p key={i}><Highlight text={t} /></p>
                ))}
              </div>
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {content.stats.map((s) => (
                  <div key={s.label} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center">
                    <div className="text-2xl font-bold text-white">{s.value}</div>
                    <div className="text-xs text-gray-400">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 두 트랙 + 영상 */}
          <div className="mt-24 grid gap-8 md:grid-cols-2">
            {content.tracks.map((t) => {
              const Icon = trackIcons[t.icon]
              const theme = themeStyles[t.color as ThemeColor]
              return (
                <div key={t.id} className={`overflow-hidden rounded-2xl border ${theme.border} bg-gradient-to-br ${theme.bgGradient}`}>
                  {t.id === "physical" ? <PhysicalAiArt steps={t.steps} /> : <VibeCodingArt steps={t.steps} />}
                  <div className="p-6">
                    <div className="mb-2 flex items-center gap-2">
                      <Icon className={`h-6 w-6 ${theme.icon}`} />
                      <h3 className="text-xl font-bold text-white">{t.title}</h3>
                    </div>
                    <p className={`mb-2 font-semibold ${theme.text}`}>{t.line}</p>
                    <p className="text-sm leading-relaxed text-gray-300"><Highlight text={t.body} /></p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* 경력 · 교육 이력 · 저서 */}
          <div className="mt-20 grid gap-8 lg:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 lg:col-span-1">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-white">
                <Briefcase className="h-5 w-5 text-blue-300" /> 경력
              </h3>
              <ol className="relative space-y-5 border-l border-white/15 pl-5">
                {content.career.map((c) => (
                  <li key={c.org} className="relative">
                    <span className="absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full bg-blue-400" />
                    <div className="text-xs text-blue-300">{c.period}</div>
                    <div className="font-semibold text-white">{c.org}</div>
                    <div className="text-sm text-gray-400">{c.desc}</div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-white">
                <School className="h-5 w-5 text-green-300" /> 주요 교육 이력
              </h3>
              <ul className="space-y-3 text-sm text-gray-300">
                {content.teaching.map((t) => (
                  <li key={t} className="flex gap-2">
                    <span className="text-green-400">•</span>
                    <span><Highlight text={t} /></span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-white">
                <BookOpen className="h-5 w-5 text-pink-300" /> 저서 · 특허
              </h3>
              <ul className="space-y-3 text-sm text-gray-300">
                {content.books.map((t) => (
                  <li key={t} className="flex gap-2">
                    <span className="text-pink-400">•</span>
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-sm text-gray-300">
                <GraduationCap className="h-5 w-5 text-yellow-300" />
                {content.education}
              </div>
            </div>
          </div>

          {/* 현장 사진 */}
          {content.photos && content.photos.length > 1 && (
            <div className="mt-20">
              <h3 className={`mb-8 text-center ${themeText.h3} ${aboutColors.heading}`}>{content.photosHeading}</h3>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {content.photos.slice(1).map((p) => (
                  <figure key={p.src} className="group relative overflow-hidden rounded-xl border border-white/10">
                    <img src={p.src} alt={p.caption} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-6 text-xs text-white">
                      {p.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
