"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react"
import { useLocationContent } from "../hooks/useLocationContent"

const iconMap = { Phone, Mail, Clock }

/** 강일역 → 건물 도보 경로 일러스트 */
function RouteSVG() {
  return (
    <svg viewBox="0 0 520 200" className="h-auto w-full" role="img" aria-label="강일역 1번 출구에서 도보 10분">
      {/* 도로 */}
      <rect x="0" y="120" width="520" height="28" fill="#1f2937" />
      <line x1="0" y1="134" x2="520" y2="134" stroke="#4b5563" strokeWidth="2" strokeDasharray="12 10" />
      {/* 지하철역 */}
      <rect x="30" y="62" width="90" height="50" rx="10" fill="#7c3aed" />
      <text x="75" y="84" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">5호선</text>
      <text x="75" y="101" textAnchor="middle" fontSize="12" fill="#fff">강일역</text>
      <circle cx="120" cy="112" r="11" fill="#0a0a12" stroke="#c084fc" strokeWidth="3" />
      <text x="120" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill="#c084fc">1</text>
      {/* 도보 경로 */}
      <path d="M130 112 C 220 70, 330 70, 395 100" fill="none" stroke="#60a5fa" strokeWidth="3" strokeDasharray="6 7" />
      <rect x="215" y="52" width="92" height="26" rx="13" fill="#1e293b" stroke="#3b82f6" />
      <text x="261" y="70" textAnchor="middle" fontSize="12" fontWeight="600" fill="#93c5fd">🚶 도보 10분</text>
      {/* 버스 정류장 */}
      <rect x="250" y="152" width="70" height="22" rx="6" fill="#16a34a" />
      <text x="285" y="167" textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff">풍산사거리</text>
      {/* 건물 */}
      <rect x="400" y="20" width="80" height="100" rx="4" fill="#1e293b" stroke="#64748b" />
      {Array.from({ length: 5 }).map((_, r) =>
        Array.from({ length: 3 }).map((_, c) => (
          <rect key={`${r}-${c}`} x={412 + c * 22} y={30 + r * 17} width="14" height="10" rx="2"
            fill={r === 0 && c === 1 ? "#ef4444" : "#334155"} />
        )),
      )}
      <text x="440" y="190" textAnchor="middle" fontSize="12" fontWeight="700" fill="#e5e7eb">10층 F1046호</text>
      {/* 핀 */}
      <path d="M441 -2 a10 10 0 0 1 10 10 c0 8 -10 18 -10 18 s-10 -10 -10 -18 a10 10 0 0 1 10 -10z" fill="#ef4444" transform="translate(0,6)" />
    </svg>
  )
}

export default function LocationPage() {
  const { content, isLoading, error } = useLocationContent()

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-[#0a0a12]">
        <div className="container mx-auto max-w-5xl px-4 py-20 md:py-28">
          {isLoading ? (
            <div className="h-64 animate-pulse rounded-2xl bg-white/5" />
          ) : error || !content ? (
            <p className="py-20 text-center text-red-600">컨텐츠를 불러오는데 실패했습니다.</p>
          ) : (
            <>
              <h1 className="mb-2 text-3xl font-bold text-white md:text-4xl">{content.hero.title}</h1>
              <p className="mb-14 text-gray-400">{content.hero.description.replace(/==/g, "")}</p>

              {/* 연락처 */}
              <div className="mb-14 grid gap-3 sm:grid-cols-3">
                {content.contact.map((item) => {
                  const Icon = iconMap[item.icon as keyof typeof iconMap] ?? Clock
                  const inner = (
                    <>
                      <Icon className="h-5 w-5 flex-shrink-0 text-purple-400" />
                      <div className="min-w-0">
                        <p className="text-xs text-gray-400">{item.title}</p>
                        <p className="truncate font-semibold text-white">{item.value}</p>
                        <p className="text-xs text-gray-400">{item.subtitle}</p>
                      </div>
                    </>
                  )
                  const cls = "flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
                  return item.href ? (
                    <a key={item.title} href={item.href} className={`${cls} hover:border-purple-400/60 hover:bg-white/10`}>{inner}</a>
                  ) : (
                    <div key={item.title} className={cls}>{inner}</div>
                  )
                })}
              </div>

              {/* 오시는 길 */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <div className="mb-4 flex items-start gap-2">
                    <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" />
                    <div>
                      <p className="font-semibold text-white">{content.address.mainAddress}</p>
                      <p className="text-sm text-gray-400">{content.address.subAddress}</p>
                    </div>
                  </div>
                  <RouteSVG />
                  <ul className="mt-4 space-y-1 text-sm text-gray-300">
                    <li>🚇 {content.transportation.subway.routes.join(" · ")}</li>
                    <li>🚌 {content.transportation.bus.routes.join(" / ")} — {content.transportation.bus.stop.replace("정류장: ", "")}</li>
                    <li>📅 방문 상담은 사전 예약 부탁드립니다.</li>
                  </ul>
                </div>
                <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10">
                  <iframe
                    src={content.map.embedUrl}
                    className="min-h-[300px] w-full flex-1"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="AI Maker Lab 위치 지도"
                  />
                  <a
                    href={content.map.roadViewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 border-t border-white/10 bg-white/5 py-3 text-sm font-semibold text-green-400 hover:bg-white/10"
                  >
                    <ExternalLink className="h-4 w-4" /> 네이버 지도에서 보기
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
