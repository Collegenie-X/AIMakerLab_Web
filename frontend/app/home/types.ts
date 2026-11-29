/**
 * Home 섹션 타입 정의
 * 
 * JSON 파일의 구조를 정의합니다.
 * @see /public/home/home-content.json
 * @see /app/home/hooks/useHomeContent.ts
 */

export type HeroSlide = {
  img: string
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
}

export type CarouselConfig = {
  autoplay: boolean
  intervalMs: number
  indicators: boolean
  pauseOnHover: boolean
}

export type FeatureItem = {
  icon: string
  title: string
  desc: string
}

export type CurriculumItem = {
  href: string
  img: string
  levelBadge: string
  title: string
  desc: string
  duration: string
  size: string
}

export type MetricItem = {
  icon: string
  value: string
  caption: string
}

export type OutreachRight = {
  img: string
  cardTitle: string
  cardLines: string[]
  hashtags: string[]
}

export type AxisKind = 'esp32' | 'pi' | 'vibe'
export type FieldKind = 'service' | 'arm' | 'car' | 'vision'

/** 텍스트 값에는 `==강조==` 하이라이트 표기를 쓸 수 있습니다 (lib/highlight.tsx) */
export type HeroMainConfig = {
  badge: string
  titleTop: string
  titleBottom: string
  subtitle: string
  /** 교육용 작품 vs 상용 서비스·제품 비교 */
  contrast: {
    before: { label: string; items: string[] }
    after: { label: string; items: string[] }
  }
  primaryCta: { label: string; href: string }
  secondaryCta: { label: string; href: string }
}

export type AxesCompareRow =
  | { label: string; type: 'text'; values: string[] }
  | { label: string; type: 'meter'; values: number[] }

export type AxesConfig = {
  badge: string
  heading: string
  subheading: string
  items: { kind: AxisKind; name: string; eyebrow: string; href: string }[]
  rows: AxesCompareRow[]
  footnote: string
}

export type ProjectsConfig = {
  badge: string
  heading: string
  subheading: string
  items: {
    kind: FieldKind
    title: string
    desc: string
    axes: AxisKind[]
    outputs: string[]
  }[]
}

export type HomeTextConfig = {
  meta: {
    siteName: string
  }
  heroMain: HeroMainConfig
  axesFlow: { badge: string; heading: string; subheading: string }
  axes: AxesConfig
  projects: ProjectsConfig
  hero: {
    slides: HeroSlide[]
    carousel: CarouselConfig
  }
  introVideo: {
    heading: string
    subheading: string
    youtubeTitle: string
    youtubeEmbedUrl: string
  }
  features: {
    heading: string
    subheading: string
    items: FeatureItem[]
  }
  curriculum: {
    sectionBadge: string
    heading: string
    subheading: string
    items: CurriculumItem[]
    viewAllLabel: string
  }
  outreach: {
    heading: string
    subheading: string
    grades: string[]
    metrics: MetricItem[]
    right: OutreachRight
  }
}

