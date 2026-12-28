import Link from "next/link"

import { siteConfig } from "@/config/site"
import { Container } from "@/components/common/container"
import { ThemeToggle } from "@/components/common/theme-toggle"

// 사이트 상단 헤더입니다. 사이트 이름, 메뉴는 config/site.ts에서 읽습니다.
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur">
      <Container className="flex h-14 items-center justify-between">
        <Link href="/" className="font-semibold">
          {siteConfig.name}
        </Link>
        <div className="flex items-center gap-2">
          <nav className="flex items-center gap-4 text-sm">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.title}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </Container>
    </header>
  )
}
