// 사이트 공통 설정 데이터
// 새 프로젝트에서는 이 파일만 수정하면 헤더, 푸터, metadata 문구가 함께 바뀝니다.

export type NavItem = {
  title: string
  href: string
}

export const siteConfig = {
  name: "스타터킷",
  description: "Next.js, Tailwind CSS, shadcn/ui로 빠르게 시작하는 웹 스타터킷",
  nav: [
    { title: "홈", href: "/" },
    { title: "컴포넌트", href: "/#components" },
    { title: "폼", href: "/#form" },
  ] satisfies NavItem[],
  footerText: "스타터킷. 자유롭게 사용하세요.",
}

export type SiteConfig = typeof siteConfig
