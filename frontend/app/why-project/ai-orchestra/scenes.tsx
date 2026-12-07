import { ToolIcon } from "./tool-ui"
import { tools, type ToolId } from "./tools"

const font = { fontFamily: "inherit" }
const BG = "#0b0b12"

/** AI 하나에게 통째로 맡기기 vs 오케스트라로 나눠 지휘하기 */
export function SoloVsOrchestraSvg() {
  const nodes = [
    { x: 394, label: "정하기", c: "#c084fc" },
    { x: 466, label: "만들기", c: "#38bdf8" },
    { x: 538, label: "출시", c: "#34d399" },
    { x: 610, label: "알리기", c: "#fbbf24" },
  ]
  return (
    <svg viewBox="0 0 720 250" className="h-auto w-full" style={font} role="img" aria-label="왼쪽은 AI 하나에게 앱 만들어 줘 한마디로 맡겨 장난감 같은 결과가 나오는 모습, 오른쪽은 단계를 나누고 단계 사이마다 사람이 판단해 실제 서비스가 나오는 오케스트라 방식">
      {/* 왼쪽: 통째로 */}
      <rect x="16" y="14" width="318" height="222" rx="20" fill="#ffffff" fillOpacity="0.02" stroke="#4b5563" strokeDasharray="5 5" />
      <text x="36" y="42" fontSize="13" fontWeight="800" fill="#9ca3af">AI 하나에게 통째로</text>
      <path d="M36 70 h112 a8 8 0 0 1 8 8 v22 a8 8 0 0 1 -8 8 h-84 l-12 10 v-10 h-16 a8 8 0 0 1 -8 -8 v-22 a8 8 0 0 1 8 -8z" fill={BG} stroke="#6b7280" strokeWidth="1.5" />
      <text x="96" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fill="#e5e7eb">“앱 만들어 줘”</text>
      <path d="M162 90 H184" stroke="#6b7280" strokeWidth="1.5" />
      <circle cx="208" cy="90" r="22" fill={BG} stroke="#6b7280" strokeWidth="1.5" />
      <text x="208" y="95" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9ca3af">AI</text>
      <path d="M232 90 H252" stroke="#6b7280" strokeWidth="1.5" />
      <g transform="rotate(7 286 90)">
        <rect x="256" y="64" width="60" height="52" rx="8" fill={BG} stroke="#f87171" strokeDasharray="4 4" strokeWidth="1.5" />
        <text x="286" y="98" textAnchor="middle" fontSize="24" fontWeight="900" fill="#f87171">?</text>
        <animateTransform attributeName="transform" type="rotate" values="7 286 90;-5 286 90;7 286 90" dur="3s" repeatCount="indefinite" />
      </g>
      <text x="286" y="140" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fca5a5">그럴듯한 장난감</text>
      {["누가 쓰는지 모름", "고칠 기준이 없음", "배포 · 홍보 없음"].map((t, i) => (
        <g key={t}>
          <path d={`M40 ${168 + i * 22} l8 8 M48 ${168 + i * 22} l-8 8`} stroke="#f87171" strokeWidth="2" strokeLinecap="round" />
          <text x="58" y={176 + i * 22} fontSize="12" fill="#9ca3af">{t}</text>
        </g>
      ))}

      {/* VS */}
      <circle cx="355" cy="125" r="17" fill={BG} stroke="#a78bfa" />
      <text x="355" y="129" textAnchor="middle" fontSize="11" fontWeight="900" fill="#c4b5fd">VS</text>

      {/* 오른쪽: 오케스트라 */}
      <rect x="376" y="14" width="328" height="222" rx="20" fill="#8b5cf6" fillOpacity="0.07" stroke="#a78bfa" strokeOpacity="0.6" />
      <text x="396" y="42" fontSize="13" fontWeight="800" fill="#c4b5fd">오케스트라로 나눠서 지휘</text>
      <path d="M394 90 H690" stroke="#a78bfa" strokeOpacity="0.4" strokeWidth="1.5" />
      <circle r="4" fill="#f5f3ff">
        <animateMotion dur="4s" repeatCount="indefinite" path="M394 90 H690" />
      </circle>
      {nodes.map((n, i) => (
        <g key={n.label}>
          <rect x={n.x} y="70" width="56" height="40" rx="10" fill={BG} stroke={n.c} strokeWidth="1.6" />
          <text x={n.x + 28} y="95" textAnchor="middle" fontSize="12" fontWeight="800" fill={n.c}>{n.label}</text>
          {i < nodes.length - 1 && (
            <rect x={n.x + 64 - 5.5} y="84.5" width="11" height="11" transform={`rotate(45 ${n.x + 64} 90)`} fill={BG} stroke="#f5f3ff" strokeWidth="1.4" />
          )}
        </g>
      ))}
      <circle cx="684" cy="90" r="11" fill="#34d399" />
      <path d="M678.5 90 l4 4 l7 -8" fill="none" stroke={BG} strokeWidth="2.2" strokeLinecap="round" />
      <text x="530" y="140" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e9d5ff">◇ 사이마다 사람이 판단 → 실제 서비스</text>
      {["단계마다 가장 잘하는 AI", "통과 기준을 넘어야 다음으로", "결과는 실서비스 + 광고"].map((t, i) => (
        <g key={t}>
          <path d={`M398 ${172 + i * 22} l3.5 3.5 l6.5 -7.5`} fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" />
          <text x="418" y={176 + i * 22} fontSize="12" fill="#e5e7eb">{t}</text>
        </g>
      ))}
    </svg>
  )
}

/** 7단계 각각을 한눈에 보여 주는 장면 그림 */
export function StageScene({ index, color }: { index: number; color: string }) {
  const c = color
  const caption = ["불편 10개 → 문제 1개", "시안 3개 → 1개 선택 + 이유", "설명 → 코드 → 동작 확인", "피드백 → 분류 → 급한 것만 지금", "git push → 누구나 여는 주소", "20초 숏폼 → 조회 → 가입", "숫자 → 다음 한 수 → 레시피"][index]
  const scenes = [
    // 0 정하기 — 불편 메모 여러 장 → 깔때기 → 한 문장 문제 카드
    <g key="0">
      <text x="62" y="16" textAnchor="middle" fontSize="9" fontWeight="700" fill="#9ca3af">내 불편 10개</text>
      {["단어 까먹음", "알림 귀찮", "시간표", "급식 메뉴", "버스 시간", "숙제 마감"].map((t, i) => {
        const pick = i === 0
        const x = 14 + (i % 2) * 50
        const y = 24 + Math.floor(i / 2) * 34
        return (
          <g key={t} transform={`rotate(${pick ? 0 : i % 2 ? 4 : -4} ${x + 22} ${y + 14})`}>
            <rect x={x} y={y} width="44" height="28" rx="3" fill={pick ? c : "#fde68a"} fillOpacity={pick ? 0.95 : 0.22} stroke={pick ? "#fff" : "none"} strokeWidth="1.5" />
            <text x={x + 22} y={y + 17} textAnchor="middle" fontSize="7.5" fontWeight="700" fill={pick ? BG : "#fde68a"}>{t}</text>
          </g>
        )
      })}
      {/* 깔때기 */}
      <path d="M118 30 H162 L148 64 V96 H132 V64 Z" fill={c} fillOpacity="0.12" stroke={c} strokeOpacity="0.7" />
      <text x="140" y="48" textAnchor="middle" fontSize="8" fontWeight="700" fill={c}>고르기</text>
      <circle r="3.5" fill={c}>
        <animateMotion dur="2s" repeatCount="indefinite" path="M140 34 V92 Q150 110 176 100" />
      </circle>
      {/* 한 문장 문제 카드 */}
      <rect x="176" y="42" width="136" height="68" rx="10" fill={BG} stroke={c} strokeWidth="2" />
      <circle cx="194" cy="58" r="8" fill="none" stroke={c} strokeWidth="1.5" />
      <circle cx="194" cy="58" r="3" fill={c} />
      <text x="208" y="62" fontSize="9" fontWeight="800" fill={c}>문제 1개</text>
      <text x="186" y="82" fontSize="9.5" fontWeight="700" fill="#f9fafb">고2가 외운 단어를</text>
      <text x="186" y="97" fontSize="9.5" fontWeight="700" fill="#f9fafb">3일이면 잊는다</text>
      <circle cx="304" cy="44" r="10" fill="#34d399" />
      <path d="M299 44 l3.5 3.5 l6 -7" fill="none" stroke={BG} strokeWidth="2" strokeLinecap="round" />
    </g>,
    // 1 그리기 — 시안 3개 → 사람이 1개 고름 (이유 메모)
    <g key="1">
      <text x="110" y="16" textAnchor="middle" fontSize="9" fontWeight="700" fill="#9ca3af">AI가 그린 화면 시안 3개</text>
      {["카드형", "리스트형", "퀴즈형"].map((t, k) => {
        const x = 14 + k * 68
        const on = k === 2
        return (
          <g key={t} opacity={on ? 1 : 0.5}>
            <rect x={x} y="24" width="56" height="92" rx="9" fill={BG} stroke={on ? c : "#6b7280"} strokeWidth={on ? 2.2 : 1.3} />
            {k === 0 && <rect x={x + 8} y="36" width="40" height="40" rx="5" fill="#9ca3af" fillOpacity="0.35" />}
            {k === 1 && [0, 1, 2, 3].map((r) => <rect key={r} x={x + 8} y={36 + r * 11} width="40" height="7" rx="3" fill="#9ca3af" fillOpacity="0.45" />)}
            {k === 2 && (
              <g>
                <text x={x + 28} y="48" textAnchor="middle" fontSize="10" fontWeight="800" fill="#f9fafb">apple?</text>
                {[0, 1].map((r) => <rect key={r} x={x + 8} y={56 + r * 12} width="40" height="8" rx="4" fill={r === 0 ? c : "#ffffff22"} />)}
              </g>
            )}
            <text x={x + 28} y="106" textAnchor="middle" fontSize="9" fontWeight="800" fill={on ? c : "#9ca3af"}>{t}</text>
          </g>
        )
      })}
      <circle cx="206" cy="26" r="10" fill="#34d399"><animate attributeName="r" values="10;12;10" dur="1.6s" repeatCount="indefinite" /></circle>
      <path d="M201 26 l3.5 3.5 l6 -7" fill="none" stroke={BG} strokeWidth="2" strokeLinecap="round" />
      <path d="M216 70 H230" stroke={c} strokeWidth="1.6" /><path d="M226 65 l5 5 l-5 5" fill="none" stroke={c} strokeWidth="1.6" />
      <g transform="rotate(3 272 70)">
        <rect x="234" y="34" width="76" height="72" rx="5" fill="#fef3c7" />
        <text x="272" y="52" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#78350f">고른 이유</text>
        <text x="242" y="70" fontSize="8.5" fill="#78350f">· 3초 안에 시작</text>
        <text x="242" y="84" fontSize="8.5" fill="#78350f">· 게임처럼 재밌음</text>
        <text x="242" y="98" fontSize="8.5" fill="#78350f">· 버튼이 큼</text>
      </g>
    </g>,
    // 2 만들기 — 말 → AI 코드 → 폰에서 동작
    <g key="2">
      {["① 말로 설명", "② AI가 코드", "③ 눌러서 확인"].map((t, i) => (
        <text key={t} x={54 + i * 106} y="16" textAnchor="middle" fontSize="9" fontWeight="800" fill={i === 2 ? "#34d399" : c}>{t}</text>
      ))}
      <path d="M10 30 h88 a7 7 0 0 1 7 7 v44 a7 7 0 0 1 -7 7 h-60 l-10 10 v-10 h-18 a7 7 0 0 1 -7 -7 v-44 a7 7 0 0 1 7 -7z" fill={BG} stroke="#e5e7eb" strokeWidth="1.4" />
      <text x="16" y="48" fontSize="8.5" fill="#e5e7eb">“단어 보여 주고</text>
      <text x="16" y="62" fontSize="8.5" fill="#e5e7eb">뜻 4개 중 고르는</text>
      <text x="16" y="76" fontSize="8.5" fill="#e5e7eb">퀴즈 만들어 줘”</text>
      <path d="M108 60 H118" stroke={c} strokeWidth="1.6" /><path d="M114 55 l5 5 l-5 5" fill="none" stroke={c} strokeWidth="1.6" />
      <rect x="122" y="26" width="90" height="84" rx="8" fill="#0f172a" stroke={c} strokeWidth="1.5" />
      {["function Quiz() {", "  const [w] = …", "  return <Card", "    word={w} />", "}"].map((l, r) => (
        <text key={r} x="128" y={42 + r * 14} fontSize="7.5" fontFamily="monospace" fill={[c, "#f472b6", "#a3e635", "#a3e635", c][r]} opacity="0">
          {l}
          <animate attributeName="opacity" values="0;1" dur="0.3s" begin={`${r * 0.35}s`} fill="freeze" />
        </text>
      ))}
      <path d="M216 60 H226" stroke={c} strokeWidth="1.6" /><path d="M222 55 l5 5 l-5 5" fill="none" stroke={c} strokeWidth="1.6" />
      <rect x="236" y="22" width="56" height="96" rx="10" fill={BG} stroke="#34d399" strokeWidth="1.6" />
      <text x="264" y="44" textAnchor="middle" fontSize="10" fontWeight="900" fill="#f9fafb">apple</text>
      {["사과", "포도"].map((t, i) => (
        <g key={t}>
          <rect x="243" y={52 + i * 18} width="42" height="13" rx="6" fill={i === 0 ? "#34d399" : "#ffffff18"} />
          <text x="264" y={61.5 + i * 18} textAnchor="middle" fontSize="8" fontWeight="700" fill={i === 0 ? BG : "#d1d5db"}>{t}</text>
        </g>
      ))}
      <text x="264" y="104" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#34d399">정답! ✓</text>
      <circle cx="275" cy="62" r="5" fill="#fff" fillOpacity="0.6"><animate attributeName="r" values="3;9;3" dur="1.4s" repeatCount="indefinite" /><animate attributeName="fill-opacity" values="0.7;0;0.7" dur="1.4s" repeatCount="indefinite" /></circle>
    </g>,
    // 3 고치기 — 친구 피드백 → 3칸 분류 → 이번엔 상위 3개만
    <g key="3">
      <text x="56" y="16" textAnchor="middle" fontSize="9" fontWeight="700" fill="#9ca3af">친구 5명의 피드백</text>
      {["로그인 안 됨", "글씨 작음", "다크모드!", "느려요", "공유 기능!"].map((t, i) => {
        const kind = [0, 1, 2, 0, 2][i]
        const col = ["#f87171", "#fbbf24", "#6b7280"][kind]
        return (
          <g key={t}>
            <rect x="10" y={24 + i * 20} width="92" height="16" rx="8" fill={col} fillOpacity="0.14" stroke={col} strokeOpacity="0.6" />
            <text x="56" y={35 + i * 20} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#e5e7eb">💬 {t}</text>
            <path d={`M104 ${32 + i * 20} Q140 ${32 + i * 20} 156 ${36 + kind * 34}`} fill="none" stroke={col} strokeOpacity="0.5" strokeDasharray="2 3" />
          </g>
        )
      })}
      {[
        { t: "버그", n: "2", col: "#f87171", fix: true },
        { t: "불편", n: "1", col: "#fbbf24", fix: true },
        { t: "새 요청", n: "2", col: "#6b7280", fix: false },
      ].map((b, k) => (
        <g key={b.t}>
          <rect x="158" y={24 + k * 34} width="78" height="26" rx="7" fill={b.col} fillOpacity="0.15" stroke={b.col} strokeWidth="1.4" />
          <text x="170" y={41 + k * 34} fontSize="10" fontWeight="800" fill={b.fix ? b.col : "#9ca3af"}>{b.t}</text>
          <text x="226" y={41 + k * 34} textAnchor="end" fontSize="10" fontWeight="800" fill="#e5e7eb">{b.n}</text>
          {b.fix ? (
            <g><path d={`M240 ${37 + k * 34} H250`} stroke="#34d399" strokeWidth="1.6" /><text x="254" y={41 + k * 34} fontSize="9" fontWeight="800" fill="#34d399">지금 고침</text></g>
          ) : (
            <g><path d={`M240 ${37 + k * 34} H250`} stroke="#6b7280" strokeWidth="1.6" strokeDasharray="2 2" /><text x="254" y={41 + k * 34} fontSize="9" fill="#9ca3af">다음 버전</text></g>
          )}
        </g>
      ))}
    </g>,
    // 4 출시 — 내 컴퓨터 → git push → 누구나 여는 주소
    <g key="4">
      <text x="44" y="16" textAnchor="middle" fontSize="9" fontWeight="700" fill="#9ca3af">내 컴퓨터에서만</text>
      <rect x="10" y="28" width="68" height="46" rx="5" fill={BG} stroke="#6b7280" strokeWidth="1.4" />
      <text x="44" y="55" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#9ca3af">localhost</text>
      <path d="M32 82 h24 M44 74 v8" stroke="#6b7280" strokeWidth="1.4" />
      <rect x="86" y="44" width="62" height="18" rx="9" fill={c} fillOpacity="0.15" stroke={c} />
      <text x="117" y="56.5" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={c}>git push</text>
      <circle r="3.5" fill={c}><animateMotion dur="1.6s" repeatCount="indefinite" path="M80 53 H180" /></circle>
      <text x="236" y="16" textAnchor="middle" fontSize="9" fontWeight="800" fill={c}>누구나 여는 주소</text>
      <rect x="156" y="24" width="158" height="68" rx="8" fill={BG} stroke={c} strokeWidth="1.6" />
      <rect x="164" y="31" width="142" height="12" rx="6" fill={c} fillOpacity="0.15" />
      <text x="172" y="40" fontSize="8" fill="#d1fae5">🔒 vocafit.vercel.app</text>
      <rect x="166" y="52" width="58" height="7" rx="3.5" fill="#f9fafb" fillOpacity="0.8" />
      <rect x="166" y="66" width="90" height="5" rx="2.5" fill="#9ca3af" fillOpacity="0.5" />
      <rect x="166" y="77" width="38" height="9" rx="4.5" fill={c} />
      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k} transform={`translate(${170 + k * 30} 108)`}>
          <circle cx="0" cy="0" r="5" fill="#e5e7eb" fillOpacity="0.8" />
          <path d="M-8 14 q8 -10 16 0" fill="#e5e7eb" fillOpacity="0.5" />
          <path d={`M0 -6 V-14`} stroke={c} strokeDasharray="2 2" strokeOpacity="0.6" />
        </g>
      ))}
    </g>,
    // 5 알리기 — 20초 숏폼 → 조회 → 클릭 → 가입
    <g key="5">
      <rect x="14" y="10" width="62" height="114" rx="11" fill="#18181b" stroke="#3f3f46" strokeWidth="2" />
      <rect x="19" y="15" width="52" height="104" rx="7" fill={c} fillOpacity="0.15" />
      <text x="45" y="40" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#f9fafb">단어 3일 뒤</text>
      <text x="45" y="52" textAnchor="middle" fontSize="8.5" fontWeight="900" fill={c}>다 까먹지?</text>
      <circle cx="45" cy="76" r="11" fill={c} />
      <path d="M41 70 l10 6 l-10 6z" fill={BG} />
      <rect x="23" y="100" width="44" height="4" rx="2" fill="#ffffff30" />
      <rect x="23" y="100" width="44" height="4" rx="2" fill="#fff"><animate attributeName="width" values="0;44" dur="3s" repeatCount="indefinite" /></rect>
      <text x="45" y="114" textAnchor="middle" fontSize="7.5" fill="#d1d5db">0:20</text>
      {[
        { t: "조회", n: "1,200", w: 150 },
        { t: "클릭", n: "96", w: 100 },
        { t: "가입", n: "31", w: 56 },
      ].map((f, k) => (
        <g key={f.t}>
          <rect x={92 + (150 - f.w) / 2} y={22 + k * 34} width={f.w} height="24" rx="6" fill={c} fillOpacity={0.2 + k * 0.3} stroke={c} />
          <text x="167" y={38 + k * 34} textAnchor="middle" fontSize="10" fontWeight="800" fill={k === 2 ? BG : "#f9fafb"}>{f.t} {f.n}</text>
        </g>
      ))}
      <text x="282" y="50" textAnchor="middle" fontSize="9" fontWeight="800" fill="#9ca3af">전환율</text>
      <text x="282" y="72" textAnchor="middle" fontSize="20" fontWeight="900" fill={c}>2.6%</text>
      <path d="M268 84 l14 -8 l14 8" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" />
    </g>,
    // 6 개선 — 숫자 확인 → 다음 한 수 → 레시피로 저장
    <g key="6">
      <text x="64" y="16" textAnchor="middle" fontSize="9" fontWeight="700" fill="#9ca3af">① 숫자 보기</text>
      <path d="M14 108 H118 M14 108 V26" stroke="#6b7280" strokeWidth="1.3" />
      {[24, 30, 18, 46, 70].map((h, k) => (
        <rect key={k} x={22 + k * 19} y={108 - h} width="13" height={h} rx="2" fill={k === 4 ? c : "#9ca3af"} fillOpacity={k === 4 ? 1 : 0.4}>
          <animate attributeName="height" values={`0;${h}`} dur="0.6s" begin={`${k * 0.15}s`} fill="freeze" />
          <animate attributeName="y" values={`108;${108 - h}`} dur="0.6s" begin={`${k * 0.15}s`} fill="freeze" />
        </rect>
      ))}
      <text x="66" y="122" textAnchor="middle" fontSize="8" fill="#9ca3af">주차별 재방문</text>
      <text x="170" y="16" textAnchor="middle" fontSize="9" fontWeight="700" fill="#9ca3af">② 다음 한 수</text>
      <rect x="128" y="40" width="84" height="40" rx="8" fill={c} fillOpacity="0.15" stroke={c} />
      <text x="170" y="57" textAnchor="middle" fontSize="9" fontWeight="800" fill="#f9fafb">3일차 알림 추가</text>
      <text x="170" y="71" textAnchor="middle" fontSize="8.5" fill="#34d399">재방문 ↑ 40%</text>
      <path d="M214 60 H224" stroke={c} strokeWidth="1.6" /><path d="M220 55 l5 5 l-5 5" fill="none" stroke={c} strokeWidth="1.6" />
      <text x="270" y="16" textAnchor="middle" fontSize="9" fontWeight="700" fill="#9ca3af">③ 레시피 저장</text>
      <path d="M230 24 h60 l14 14 v86 h-74z" fill={BG} stroke={c} strokeWidth="1.6" />
      <path d="M290 24 v14 h14" fill="none" stroke={c} strokeWidth="1.6" />
      <text x="262" y="44" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={c}>레시피 v2</text>
      {["피드백 분류", "숏폼 훅 A/B", "3일차 알림"].map((t, k) => (
        <g key={t}>
          <path d={`M236 ${60 + k * 18} l3 3 l5 -6`} fill="none" stroke="#34d399" strokeWidth="1.6" strokeLinecap="round" />
          <text x="248" y={64 + k * 18} fontSize="8" fill="#e5e7eb">{t}</text>
        </g>
      ))}
    </g>,
  ]
  return (
    <svg viewBox="0 0 320 162" className="h-auto w-full" style={font} role="img" aria-label={caption}>
      <rect x="1" y="1" width="318" height="160" rx="18" fill={c} fillOpacity="0.06" stroke={c} strokeOpacity="0.3" />
      {scenes[index]}
      <text x="160" y="152" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#e5e7eb">{caption}</text>
    </svg>
  )
}

/** 홍보 영상 제작 릴레이 — 도구에서 도구로 넘어가는 산출물 */
export function CampaignPipelineSvg() {
  const nodes: { title: string; tool: ToolId | null; out: string; color: string }[] = [
    { title: "대본", tool: "claude", out: "훅 3안 · 4컷 표", color: tools.claude.color },
    { title: "이미지", tool: "freepik", out: "장면 4장", color: tools.freepik.color },
    { title: "영상 컷", tool: "higgsfield", out: "5초 × 4컷", color: tools.higgsfield.color },
    { title: "내레이션", tool: "elevenlabs", out: "18초 MP3", color: tools.elevenlabs.color },
    { title: "편집", tool: "capcut", out: "20초 완성본", color: tools.capcut.color },
    { title: "업로드", tool: null, out: "A · B · C 3편", color: "#34d399" },
  ]
  const xs = nodes.map((_, i) => 66 + i * 117.6)
  const y = 58
  return (
    <svg viewBox="0 0 720 196" className="h-auto w-full" style={font} role="img" aria-label="Claude로 대본, Freepik으로 이미지, Higgsfield와 Kling으로 영상 컷, ElevenLabs로 내레이션, CapCut으로 편집한 뒤 릴스 쇼츠 틱톡에 업로드하는 제작 릴레이">
      <path d={`M${xs[0]} ${y} H${xs[5]}`} stroke="#4b5563" strokeWidth="2" strokeDasharray="2 6" />
      <circle r="5" fill="#fbbf24">
        <animateMotion dur="6s" repeatCount="indefinite" path={`M${xs[0]} ${y} H${xs[5]}`} />
      </circle>
      {nodes.map((n, i) => {
        const x = xs[i]
        return (
          <g key={n.title}>
            <circle cx={x} cy={y} r="28" fill={BG} stroke={n.color} strokeWidth="2" />
            <g transform={`translate(${x - 12} ${y - 12})`}>
              <ToolIcon glyph={n.tool ? tools[n.tool].glyph : "rocket"} color={n.color} size={24} />
            </g>
            <circle cx={x - 22} cy={y - 22} r="9" fill={n.color} />
            <text x={x - 22} y={y - 18} textAnchor="middle" fontSize="10" fontWeight="900" fill={BG}>{i + 1}</text>
            <text x={x} y="110" textAnchor="middle" fontSize="14" fontWeight="800" fill="#f9fafb">{n.title}</text>
            <text x={x} y="127" textAnchor="middle" fontSize="10.5" fill={n.color}>{n.tool ? (n.tool === "higgsfield" ? "Higgsfield · Kling" : tools[n.tool].name) : "릴스 · 쇼츠 · 틱톡"}</text>
            <rect x={x - 50} y="140" width="100" height="24" rx="12" fill={n.color} fillOpacity="0.1" stroke={n.color} strokeOpacity="0.5" strokeDasharray="3 3" />
            <text x={x} y="156" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#e5e7eb">{n.out}</text>
          </g>
        )
      })}
      <text x="360" y="188" textAnchor="middle" fontSize="11" fill="#6b7280">앞 도구의 결과물이 그대로 다음 도구의 입력이 된다 — 이것이 ‘오케스트레이션’</text>
    </svg>
  )
}

/** 훅 A·B·C 테스트 — 감으로 고르지 않고 숫자로 고른다 */
export function HookAbTestSvg() {
  const rows = [
    { k: "A", type: "공감형", copy: "“분명히 외웠는데…?”", v: 62, color: "#f472b6", win: true },
    { k: "B", type: "질문형", copy: "“단어 몇 개 기억나?”", v: 41, color: "#9ca3af", win: false },
    { k: "C", type: "숫자형", copy: "“3일이면 70% 삭제”", v: 53, color: "#9ca3af", win: false },
  ]
  return (
    <svg viewBox="0 0 720 226" className="h-auto w-full" style={font} role="img" aria-label="같은 영상에 훅만 바꾼 A, B, C 세 편의 3초 유지율 예시. A 공감형 62퍼센트, B 질문형 41퍼센트, C 숫자형 53퍼센트로 A가 이겨 다음 편은 A 유형으로 만든다">
      <text x="30" y="26" fontSize="13" fontWeight="800" fill="#f9fafb">같은 영상, 훅만 바꿔 3편 → 48시간 뒤 3초 유지율</text>
      <rect x="636" y="12" width="54" height="20" rx="10" fill="#ffffff" fillOpacity="0.06" />
      <text x="663" y="26" textAnchor="middle" fontSize="10" fill="#9ca3af">예시 수치</text>
      <path d={`M${270 + 50 * 4.4} 44 V176`} stroke="#34d399" strokeDasharray="4 4" strokeOpacity="0.7" />
      <text x={270 + 50 * 4.4} y="192" textAnchor="middle" fontSize="10" fill="#6ee7b7">목표 50%</text>
      {rows.map((r, i) => {
        const y = 52 + i * 44
        const w = r.v * 4.4
        return (
          <g key={r.k}>
            <circle cx="46" cy={y + 15} r="15" fill={r.win ? r.color : BG} stroke={r.color} strokeWidth="1.6" />
            <text x="46" y={y + 20} textAnchor="middle" fontSize="13" fontWeight="900" fill={r.win ? BG : "#d1d5db"}>{r.k}</text>
            <text x="72" y={y + 11} fontSize="10.5" fill="#9ca3af">{r.type}</text>
            <text x="72" y={y + 27} fontSize="12.5" fontWeight="700" fill={r.win ? "#f9fafb" : "#d1d5db"}>{r.copy}</text>
            <rect x="270" y={y + 3} width="396" height="24" rx="6" fill="#ffffff" fillOpacity="0.04" />
            <rect x="270" y={y + 3} width={w} height="24" rx="6" fill={r.color} fillOpacity={r.win ? 0.9 : 0.45}>
              <animate attributeName="width" values={`0;${w}`} dur="1s" begin={`${i * 0.2}s`} fill="freeze" />
            </rect>
            <text x={270 + w + 10} y={y + 20} fontSize="14" fontWeight="900" fill={r.win ? r.color : "#d1d5db"}>{r.v}%</text>
            {r.win && (
              <g>
                <rect x={270 + w + 56} y={y + 4} width="50" height="22" rx="11" fill="#fbbf24" />
                <text x={270 + w + 81} y={y + 19} textAnchor="middle" fontSize="11" fontWeight="900" fill={BG}>WIN</text>
              </g>
            )}
          </g>
        )
      })}
      <text x="360" y="216" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fbcfe8">→ 다음 편은 A(공감형)로 3안을 다시 만든다 · 감이 아니라 숫자로 고른다</text>
    </svg>
  )
}

/** 조회 → 가입 깔때기 */
export function FunnelSvg() {
  const stages = [
    { name: "조회", v: "10,000", rate: "영상이 노출됨", h: 150, color: "#9ca3af" },
    { name: "3초 유지", v: "5,000", rate: "50% — 훅의 힘", h: 110, color: "#f472b6" },
    { name: "완시청", v: "2,500", rate: "25% — 전개의 힘", h: 76, color: "#fbbf24" },
    { name: "프로필 클릭", v: "100", rate: "1% — 궁금증", h: 44, color: "#38bdf8" },
    { name: "가입", v: "50", rate: "진짜 목표", h: 30, color: "#34d399" },
  ]
  const cy = 108
  const w = 128
  return (
    <svg viewBox="0 0 720 236" className="h-auto w-full" style={font} role="img" aria-label="조회 1만에서 3초 유지 5천, 완시청 2천5백, 프로필 클릭 100, 가입 50으로 줄어드는 깔때기 예시">
      <rect x="636" y="6" width="54" height="20" rx="10" fill="#ffffff" fillOpacity="0.06" />
      <text x="663" y="20" textAnchor="middle" fontSize="10" fill="#9ca3af">예시 수치</text>
      {stages.map((s, i) => {
        const x = 34 + i * 132
        const h2 = stages[i + 1]?.h ?? s.h
        return (
          <g key={s.name}>
            <path d={`M${x} ${cy - s.h / 2} L${x + w} ${cy - h2 / 2} V${cy + h2 / 2} L${x} ${cy + s.h / 2} Z`} fill={s.color} fillOpacity="0.22" stroke={s.color} strokeWidth="1.6" />
            <text x={x + 12} y={cy + 6} fontSize={i < 3 ? 18 : 14} fontWeight="900" fill="#f9fafb">{s.v}</text>
            <text x={x + 4} y="204" fontSize="13" fontWeight="800" fill={s.color}>{s.name}</text>
            <text x={x + 4} y="221" fontSize="10.5" fill="#9ca3af">{s.rate}</text>
          </g>
        )
      })}
      <circle r="4" fill="#f5f3ff">
        <animateMotion dur="5s" repeatCount="indefinite" path={`M34 ${cy} H690`} />
        <animate attributeName="opacity" values="1;1;0.2" dur="5s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}

/** 프롬프트 · 프로세스 · 에이전트 · 자동화 — 용어 그림 */
export function GlossaryIcon({ index, color }: { index: number; color: string }) {
  const c = color
  const p = { fill: "none", stroke: c, strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
  const body = [
    // 프롬프트: 말풍선 한 개 → 답 한 개
    <g key="0">
      <path {...p} d="M8 12 h42 a5 5 0 0 1 5 5 v16 a5 5 0 0 1 -5 5 h-28 l-8 7 v-7 h-6 a5 5 0 0 1 -5 -5 v-16 a5 5 0 0 1 5 -5z" />
      <path {...p} d="M14 22 h30 M14 29 h18" strokeOpacity="0.6" />
      <path {...p} d="M66 26 h18 M79 21 l6 5 l-6 5" />
      <rect {...p} x="94" y="12" width="34" height="30" rx="5" />
      <path {...p} d="M101 22 h20 M101 30 h12" strokeOpacity="0.6" />
      <text x="140" y="31" fontSize="12" fontWeight="800" fill={c}>×1</text>
    </g>,
    // 프로세스: 상자 → ◇ → 상자 → ◇ → 상자
    <g key="1">
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <rect {...p} x={6 + k * 58} y="14" width="34" height="26" rx="6" />
          <text x={23 + k * 58} y="32" textAnchor="middle" fontSize="12" fontWeight="800" fill={c}>{k + 1}</text>
          {k < 2 && <rect x={49 + k * 58 - 5} y="22" width="10" height="10" transform={`rotate(45 ${49 + k * 58} 27)`} fill={BG} stroke="#f5f3ff" strokeWidth="1.4" />}
        </g>
      ))}
    </g>,
    // 에이전트: 로봇 + 계획→실행→확인 루프
    <g key="2">
      <rect {...p} x="14" y="16" width="34" height="26" rx="8" />
      <circle cx="25" cy="28" r="2.6" fill={c} /><circle cx="37" cy="28" r="2.6" fill={c} />
      <path {...p} d="M31 16 v-6" /><circle cx="31" cy="8" r="2.2" fill={c} />
      <g>
        <animateTransform attributeName="transform" type="rotate" from="0 108 28" to="360 108 28" dur="5s" repeatCount="indefinite" />
        <path {...p} d="M108 8 a20 20 0 1 1 -17.3 10" />
        <path {...p} d="M85 15 l6 3 l3 -6" />
      </g>
      {["계획", "실행", "확인"].map((t, k) => (
        <text key={t} x="108" y={21 + k * 10} textAnchor="middle" fontSize="8" fontWeight="700" fill="#e5e7eb">{t}</text>
      ))}
      <path {...p} d="M56 28 h20" strokeDasharray="2 4" />
    </g>,
    // 자동화: 시계 → 로봇 (사람 없이 시작)
    <g key="3">
      <circle {...p} cx="26" cy="28" r="17" />
      <path {...p} d="M26 28 v-10">
        <animateTransform attributeName="transform" type="rotate" from="0 26 28" to="360 26 28" dur="4s" repeatCount="indefinite" />
      </path>
      <path {...p} d="M26 28 h7" />
      <path {...p} d="M52 28 h22 M69 23 l6 5 l-6 5" />
      <rect {...p} x="86" y="15" width="34" height="26" rx="8" />
      <circle cx="97" cy="27" r="2.6" fill={c} /><circle cx="109" cy="27" r="2.6" fill={c} />
      <text x="140" y="32" fontSize="14" fontWeight="900" fill={c}>∞</text>
    </g>,
  ]
  return (
    <svg viewBox="0 0 160 54" className="mb-3 h-12 w-auto" style={font} aria-hidden="true">
      {body[index]}
    </svg>
  )
}
