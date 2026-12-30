---
description: 재사용 가능한 React 컴포넌트 생성
argument-hint: [컴포넌트 이름]
---

# 컴포넌트 생성: $1

컴포넌트 이름 `$1`을 사용해 `src/components/` 아래에 새 React 컴포넌트 파일을 만듭니다.
작업 전에 아래 순서를 따르고, 각 단계의 목적을 한 줄로 설명하면서 진행하세요.

## 1. 입력 확인

- `$1`이 비어 있으면 작업을 멈추고 컴포넌트 이름을 물어봅니다.
- 이름은 PascalCase 함수명으로 씁니다. 예: `my-card` → 파일 `my-card.tsx`, 함수 `MyCard`.
- 파일명은 kebab-case, 함수명과 타입 이름은 영어로 씁니다.

## 2. 저장 위치 결정

- 기본 위치: `src/components/common/<파일명>.tsx`
- 사용자가 다른 위치를 지정하면 그 위치를 따릅니다. 단, `src/components/` 하위에만 만듭니다.
- 같은 이름의 파일이 이미 있으면 덮어쓰지 말고 작업을 멈춘 뒤 알려줍니다.

## 3. 구현 규칙

- TypeScript로 작성하고, Props는 `type XxxProps = { ... }` 형태로 정의합니다.
- named export로 `function`을 선언합니다. `export default`는 쓰지 않습니다.
- 스타일은 Tailwind CSS 클래스만 사용합니다.
- `className`은 `import { cn } from "@/lib/utils"`의 `cn`으로 병합합니다.
- 들여쓰기는 2칸, 세미콜론은 쓰지 않습니다. 기존 파일(`src/components/common/section.tsx`, `page-header.tsx`)과 맞춥니다.
- 함수 위에 한국어 주석을 한 줄 붙입니다. 주석과 설명은 한국어로 씁니다.
- `"use client"`는 state나 이벤트 핸들러처럼 클라이언트 기능이 필요할 때만 파일 맨 위에 추가합니다. 그 밖에는 서버 컴포넌트로 둡니다.

## 4. shadcn/ui 활용

- 버튼, 카드, 입력 같은 UI는 `src/components/ui/`에 있는 컴포넌트를 import해서 씁니다. 현재 `button`, `card`, `input`, `label`, `badge`가 있습니다.
- 필요한 shadcn 컴포넌트가 `src/components/ui/`에 없으면, `npx shadcn@latest add <이름>` 명령을 실행하기 전에 목적을 설명하고 사용자 확인을 받습니다.

## 5. 기존 파일 보호

- `src/components/ui/`, `components.json`, `package.json`, `AGENTS.md` 등 기존 파일은 수정하지 않습니다.
- 이번 작업으로 만드는 파일은 새 컴포넌트 파일 하나입니다.

## 6. 마무리

- 작업이 끝나면 다음을 한국어로 요약합니다.
  - 생성한 파일 경로
  - 파일 구조와 주요 설계 결정의 이유
  - 사용한 shadcn/ui 컴포넌트가 있다면 그 목록
- 다음 확인 단계로 `npm run lint`와 `npm run build` 실행을 안내합니다. 실행 전에는 각 명령의 목적을 한 줄로 설명합니다.
