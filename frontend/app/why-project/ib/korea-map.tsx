// 한국 IB 학교 분포 — 위치는 대략적인 도식(카토그램)이며 원 크기는 학교 수에 비례
const POS: Record<string, [number, number]> = {
  서울: [150, 108], 인천: [104, 116], 경기: [172, 146], 강원: [252, 92],
  충북: [208, 196], 충남: [118, 212], 세종: [162, 204], 대전: [172, 238],
  경북: [282, 210], 대구: [262, 276], 전북: [146, 288], 광주: [108, 350],
  전남: [130, 392], 경남: [232, 336], 울산: [322, 296], 부산: [296, 346], 제주: [112, 482],
}

export function IbKoreaMapSvg({ regions }: { regions: { name: string; count: number }[] }) {
  const max = Math.max(...regions.map((r) => r.count))
  const byName = Object.fromEntries(regions.map((r) => [r.name, r.count]))
  return (
    <svg viewBox="0 0 400 530" className="mx-auto h-auto w-full max-w-md" role="img" aria-label="시도별 IB 학교 분포 지도">
      <path
        d="M140 38 L300 28 L334 118 L348 250 L334 322 L302 364 L240 384 L170 414 L88 412 L66 330 L88 262 L76 180 L94 108 Z"
        fill="rgba(139,92,246,0.06)" stroke="rgba(167,139,250,0.35)" strokeWidth="1.5" strokeLinejoin="round"
      />
      <ellipse cx="112" cy="482" rx="46" ry="20" fill="rgba(139,92,246,0.06)" stroke="rgba(167,139,250,0.35)" strokeWidth="1.5" />
      {Object.entries(POS).map(([name, [x, y]]) => {
        const c = byName[name]
        if (!c) {
          return (
            <g key={name}>
              <circle cx={x} cy={y} r="4" fill="rgba(255,255,255,0.25)" />
              <text x={x} y={y + 16} textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.4)">{name}</text>
            </g>
          )
        }
        const r = 12 + Math.sqrt(c / max) * 38
        return (
          <g key={name}>
            <circle cx={x} cy={y} r={r} fill="rgba(232,121,249,0.22)" stroke="#e879f9" strokeWidth="1.5" />
            <text x={x} y={y - 2} textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">{name}</text>
            <text x={x} y={y + 13} textAnchor="middle" fontSize="11" fill="#f5d0fe">{c}개교</text>
          </g>
        )
      })}
    </svg>
  )
}
