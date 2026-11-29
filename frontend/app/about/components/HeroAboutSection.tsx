import { Highlight } from "@/app/why-project/components/Highlight"
import { useAboutSectionContent } from "../hooks/useAboutContent"
import { themeText, themeColors } from "@/theme"
import { aboutColors, heroIcons, sectionBackgrounds } from "../config"

/**
 * About 페이지 히어로 섹션
 * JSON 파일에서 컨텐츠를 불러오고, config.ts에서 스타일 설정을 가져옵니다.
 */
export function HeroAboutSection() {
  const { content, isLoading, error } = useAboutSectionContent('hero')

  // 로딩 상태
  if (isLoading) {
    return (
      <section className={`relative ${sectionBackgrounds.hero} py-32`}>
        <div className="container relative z-5 mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="animate-pulse">
              <div className="mb-8 h-24 w-full bg-white/10 rounded"></div>
              <div className="mb-6 h-12 w-3/4 mx-auto bg-white/10 rounded"></div>
              <div className="mb-4 h-6 w-2/3 mx-auto bg-white/10 rounded"></div>
              <div className="h-6 w-full bg-white/10 rounded"></div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // 에러 상태
  if (error || !content) {
    console.error('Hero 섹션 컨텐츠 로딩 실패:', error)
    return null
  }

  return (
    <section className={`relative ${sectionBackgrounds.hero} py-32`}>
      <div className="container relative z-5 mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 flex justify-center gap-6">
            {heroIcons.map(({ Icon, bgColor, iconColor, delay }, idx) => (
              <div key={idx} className={`animate-bounce ${delay}`}>
                <div className={`flex h-24 w-24 items-center justify-center rounded-full ${bgColor} shadow-lg`}>
                  <Icon className={`h-14 w-14 ${iconColor}`} />
                </div>
              </div>
            ))}
          </div>
          <h1 className={`mb-6 ${themeText.h1} ${aboutColors.heading}`}>
            {content.title}
          </h1>
          <p className={`mb-4 ${themeText.lead} ${aboutColors.subheading}`}>
            {content.subtitle}
          </p>
          <p className={`${themeText.body} leading-relaxed ${aboutColors.body}`}>
            <Highlight text={content.descriptions[0]} />
            <br />
            <Highlight text={content.descriptions[1]} />
          </p>
        </div>
      </div>
    </section>
  )
}

