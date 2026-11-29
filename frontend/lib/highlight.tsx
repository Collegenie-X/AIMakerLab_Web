import { Fragment } from "react";
import { cn } from "@/lib/utils";

/**
 * JSON 텍스트의 `==강조==` 표기를 형광펜 하이라이트로 렌더링합니다.
 *
 * 사용 예 (JSON):  "subheading": "전공 지식 + ==AI를 쓸 줄 아는 사람==이 이깁니다"
 * 사용 예 (TSX):   <Hl text={text.subheading} />
 */
const HL_PATTERN = /(==[^=\n]+?==)/g;

export function Hl({ text, className }: { text: string; className?: string }) {
  if (!text || !text.includes("==")) return <>{text}</>;

  return (
    <>
      {text.split(HL_PATTERN).map((part, i) =>
        part.length > 4 && part.startsWith("==") && part.endsWith("==") ? (
          <mark key={i} className={cn("hl-mark", className)}>
            {part.slice(2, -2)}
          </mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}

/** alt·title 속성처럼 마크업을 넣을 수 없는 곳에서 `==` 표기를 제거합니다. */
export function stripHl(text: string) {
  return text.replace(/==([^=\n]+?)==/g, "$1");
}
