import { Layers, Palette, Zap } from "lucide-react";

import { Container } from "@/components/common/container";
import { PageHeader } from "@/components/common/page-header";
import { Section } from "@/components/common/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// 기능 소개 카드에 쓰는 데이터입니다. 아이콘은 lucide-react 컴포넌트를 사용합니다.
const features = [
  {
    icon: Zap,
    title: "빠른 시작",
    description: "Next.js App Router와 TypeScript가 미리 설정되어 있습니다.",
  },
  {
    icon: Palette,
    title: "다크모드",
    description: "시스템 설정을 따르고, 헤더에서 직접 전환할 수 있습니다.",
  },
  {
    icon: Layers,
    title: "재사용 컴포넌트",
    description: "shadcn/ui 원시 컴포넌트와 공통 레이아웃을 조합해 사용합니다.",
  },
];

export default function Home() {
  return (
    <>
      <Section className="pb-8">
        <Container className="flex flex-col items-start gap-6">
          <Badge variant="secondary">v0.1.0</Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            웹 개발을 바로 시작하세요
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Next.js 16, Tailwind CSS v4, shadcn/ui, Lucide React가 설정된 스타터킷입니다.
            src/app/page.tsx부터 수정해 보세요.
          </p>
          <div className="flex gap-3">
            <Button size="lg">시작하기</Button>
            <Button size="lg" variant="outline">
              문서 보기
            </Button>
          </div>
        </Container>
      </Section>

      <Section id="components">
        <Container className="flex flex-col gap-8">
          <PageHeader
            title="컴포넌트"
            description="shadcn/ui 카드와 Lucide 아이콘을 조합한 예시입니다."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardHeader>
                  <feature.icon className="size-6 text-primary" />
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Badge variant="outline">예시</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="form">
        <Container className="flex flex-col gap-8">
          <PageHeader
            title="폼"
            description="Input, Label, Button을 조합한 기본 폼 예시입니다. 실제 제출 로직은 포함하지 않았습니다."
          />
          <Card className="max-w-md">
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">이메일</Label>
                <Input id="email" type="email" placeholder="you@example.com" />
              </div>
              <Button className="w-full">구독하기</Button>
            </CardContent>
          </Card>
        </Container>
      </Section>
    </>
  );
}
