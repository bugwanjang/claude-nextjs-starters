# 스타터킷

Next.js 16 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui, Lucide React가 설정된 웹 개발 스타터킷입니다.
다크모드, 공통 레이아웃, 재사용 가능한 컴포넌트를 포함합니다.

## 기술 스택

| 영역 | 사용 기술 |
|---|---|
| 프레임워크 | Next.js 16 (App Router), React 19 |
| 언어 | TypeScript |
| 스타일 | Tailwind CSS v4, shadcn/ui (`radix-nova` 스타일) |
| 아이콘 | Lucide React |
| 다크모드 | next-themes |
| 클래스 병합 | `cn` (`src/lib/utils.ts`) |

## 시작하기

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다.

## 주요 스크립트

| 명령 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드 결과 실행 |
| `npm run lint` | ESLint 검사 |

## 폴더 구조

```
src/
├─ app/                     # 라우트, 루트 레이아웃, 데모 페이지
├─ config/
│  └─ site.ts               # 사이트 이름, 메뉴, 푸터 문구, metadata 설정
├─ components/
│  ├─ ui/                   # shadcn/ui 원시 컴포넌트 (L1)
│  ├─ common/               # 도메인과 무관한 공통 컴포넌트 (L2)
│  └─ layout/               # 사이트 골격: 헤더, 푸터 (L3)
└─ lib/
   └─ utils.ts              # cn 함수
```

### 계층 규칙

- 하위 계층은 상위 계층을 import하지 않습니다. 예를 들어 `ui/`는 `layout/`을 import하지 않습니다.
- 도메인 용어(로그인, 상품 등)는 `ui/`, `common/`, `layout/`에 넣지 않습니다.
- 메뉴와 사이트 문구는 컴포넌트에 직접 쓰지 않고 `config/site.ts`에서 가져옵니다.

## 새 프로젝트에서 바꿀 곳

1. `src/config/site.ts`: 사이트 이름, 설명, 메뉴(`nav`), 푸터 문구를 수정합니다. 헤더, 푸터, metadata가 함께 바뀝니다.
2. `src/app/page.tsx`: 데모 내용을 실제 화면으로 바꿉니다.
3. `src/app/globals.css`: `:root`와 `.dark`의 색상 변수를 수정해 브랜드 색을 적용합니다.

## shadcn/ui 컴포넌트 추가

shadcn/ui CLI로 필요한 컴포넌트를 `src/components/ui/`에 추가합니다.

```bash
npx shadcn@latest add dialog
npx shadcn@latest add sheet
```

추가된 파일은 프로젝트 소스의 일부이므로 자유롭게 수정할 수 있습니다.

## 다크모드

- `src/components/common/theme-provider.tsx`가 `next-themes`를 감싸며, `<html>`에 `.dark` 클래스를 붙입니다.
- 기본값은 시스템 설정(`defaultTheme="system"`)입니다.
- `src/components/common/theme-toggle.tsx` 버튼을 헤더에 배치해 라이트와 다크 모드를 전환합니다.
- 색상은 `globals.css`의 `:root`와 `.dark` 변수로 정의합니다.

## 공통 컴포넌트

| 컴포넌트 | 위치 | 역할 |
|---|---|---|
| `Container` | `common/container.tsx` | 최대 너비와 좌우 여백 |
| `Section` | `common/section.tsx` | 세로 여백이 있는 섹션. `id`로 앵커 링크 대상 지정 |
| `PageHeader` | `common/page-header.tsx` | 제목과 설명을 props로 받는 상단 영역 |
| `ThemeProvider` | `common/theme-provider.tsx` | 다크모드 상태 제공 |
| `ThemeToggle` | `common/theme-toggle.tsx` | 라이트와 다크 모드 전환 버튼 |
| `SiteHeader` | `layout/site-header.tsx` | 사이트 상단 헤더와 메뉴 |
| `SiteFooter` | `layout/site-footer.tsx` | 사이트 하단 푸터 |

## 배포

[Vercel](https://vercel.com/new)에 저장소를 연결하면 바로 배포할 수 있습니다. 자세한 내용은 [Next.js 배포 문서](https://nextjs.org/docs/app/building-your-application/deploying)를 참고하세요.
