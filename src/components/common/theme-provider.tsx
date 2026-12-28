"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

// 다크모드 상태를 하위 컴포넌트에 제공합니다.
// attribute="class"로 <html>에 .dark 클래스를 붙여 globals.css의 .dark 변수와 맞춥니다.
export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      {...props}
    >
      {children}
    </NextThemesProvider>
  )
}
