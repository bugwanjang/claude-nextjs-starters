"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"

import { Button } from "@/components/ui/button"

// 클라이언트에서만 true가 되는 값입니다. 서버와 첫 렌더는 false입니다.
const subscribe = () => () => {}

// 라이트와 다크 모드를 번갈아 전환하는 버튼입니다.
// 마운트 전에는 현재 테마를 알 수 없으므로 아이콘을 렌더링하지 않아 hydration 불일치를 막습니다.
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = React.useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )

  const isDark = resolvedTheme === "dark"

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="테마 전환"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {mounted && (isDark ? <Sun /> : <Moon />)}
    </Button>
  )
}
