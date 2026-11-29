import { Highlight as H } from "./Highlight"

export type StoryPart = {
  id: string
  no: string
  title: string
  subtitle: string
  chapters: string[]
  anchors: string[]
}

/** 책의 목차 — 전체(시대)에서 세부(우리의 준비)로 이어지는 4개 파트 */
export function StoryToc({ parts }: { parts: StoryPart[] }) {
  return (
    <section className="border-b border-white/5 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <p className="mb-3 text-center text-sm font-semibold tracking-widest text-violet-400">CONTENTS</p>
        <h2 className="mb-10 text-center text-2xl font-bold text-white md:text-3xl break-keep">
          넓은 세상에서 시작해, 우리 아이의 준비로 좁혀 갑니다
        </h2>
        <ol className="relative grid gap-4 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-violet-500/10 via-violet-500/50 to-fuchsia-500/10 md:block" />
          {parts.map((p, i) => (
            <li key={p.id} className="relative">
              <a href={`#${p.anchors[0]}`} className="relative mx-auto mb-4 flex h-10 w-fit items-center rounded-full border border-violet-500/40 bg-gray-950 px-4 text-xs font-bold tracking-widest text-violet-300 transition hover:bg-violet-500/20">
                {p.no}
              </a>
              <div
                className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-5"
                style={{ opacity: 1 - i * 0.04 }}
              >
                <a href={`#${p.anchors[0]}`} className="mb-3 block font-bold text-white hover:text-violet-200 break-keep">{p.title}</a>
                <ul className="space-y-1.5">
                  {p.chapters.map((c, j) => (
                    <li key={c}>
                      <a href={`#${p.anchors[j]}`} className="text-sm text-gray-400 transition hover:text-white break-keep">{c}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
