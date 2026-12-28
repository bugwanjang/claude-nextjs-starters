import { siteConfig } from "@/config/site"
import { Container } from "@/components/common/container"

// 사이트 하단 푸터입니다. 문구는 config/site.ts에서 읽습니다.
export function SiteFooter() {
  return (
    <footer className="w-full border-t">
      <Container className="flex h-14 items-center justify-center text-sm text-muted-foreground">
        <p>
          © {new Date().getFullYear()} {siteConfig.footerText}
        </p>
      </Container>
    </footer>
  )
}
