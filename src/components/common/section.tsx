import * as React from "react"

import { cn } from "@/lib/utils"

// 세로 여백을 주는 섹션 래퍼입니다. id를 넘기면 헤더 메뉴의 앵커 링크로 쓸 수 있습니다.
export function Section({
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      className={cn("scroll-mt-20 py-12 sm:py-16", className)}
      {...props}
    />
  )
}
