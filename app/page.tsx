import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import profileImage from "@/public/profile.png";

import { PatentItem } from "@/components/patent-item";
import { ProjectItem } from "@/components/project-item";
import { PublicationItem } from "@/components/publication-item";
import { Badge } from "@/components/ui/badge";
import { cv, interests, patents, projects, publications } from "@/lib/data";

function byFeaturedOrder<T extends { featured?: number }>(items: T[]): T[] {
  return items
    .filter((item) => item.featured != null)
    .sort((a, b) => a.featured! - b.featured!);
}

const highlights = [
  {
    label: "연구개발과제",
    value: `${projects.filter((p) => p.type === "연구개발과제").length}`,
    sub: `실무책임자 ${projects.filter((p) => p.role === "실무책임자").length}건`,
  },
  {
    label: "주저자 논문",
    value: `${publications.filter((p) => p.authors[0] === "SeungEon Cha").length}`,
    sub: "피인용 65회",
  },
  {
    label: "개발한 AI 에이전트",
    value: `${projects.filter((p) => p.tags.includes("AI Agent") && p.status === "Completed").length}`,
    sub: "3년",
  },
];

export default function Home() {
  const selectedProjects = byFeaturedOrder(projects);
  const selectedPublications = byFeaturedOrder(publications);
  const selectedPatents = byFeaturedOrder(patents);

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-16 sm:py-20">
      {/* Hero */}
      <section className="flex flex-wrap items-stretch justify-between gap-4">
        <div className="flex flex-col">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            AI 에이전트 엔지니어
          </p>
          <h1 className="mt-4 text-balance font-serif text-4xl font-medium leading-[1.1] text-foreground sm:text-5xl">
            차승언
            <span className="ml-3 align-middle font-serif text-xl text-muted-foreground sm:text-2xl">
              SeungEon Cha
            </span>
          </h1>

          <div className="mt-6 flex flex-wrap gap-2">
            {interests.map((interest) => (
              <Badge key={interest} variant="secondary">
                {interest}
              </Badge>
            ))}
          </div>

          <div className="mt-6 grid flex-1 grid-cols-3 gap-4">
            {highlights.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-border px-4 py-3"
              >
                <p className="font-serif text-2xl font-medium text-foreground">
                  {stat.value}
                </p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
                  {stat.label}
                </p>
                {stat.sub && (
                  <p className="mt-1 font-mono text-[10px] text-muted-foreground/70">
                    {stat.sub}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
        <Image
          src={profileImage}
          alt="차승언 프로필 사진"
          priority
          className="h-64 w-auto aspect-2/3 rounded-lg object-cover"
        />
      </section>

      {/* About */}
      <section className="mt-12 border-y border-border py-7">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          소개
        </p>
        <p className="mt-3 text-base leading-relaxed text-foreground/90 sm:text-lg">
          조직과 개인의 비효율적이고 반복적인 업무를 AI-assisted 워크플로우로
          전환해 생산성을 높이는{" "}
          <strong className="font-semibold">AX를 위한 AI 에이전트</strong>를
          만듭니다. LLM 기반 에이전트의 도구(Tools), 워크플로우, 스킬(Skills),
          메모리(Memory)를 설계하고 개발하는 일에 집중하고 있습니다.
        </p>
        <p className="mt-3 text-base leading-relaxed text-foreground/90 sm:text-lg">
          현대자동차그룹, 아이센스(i-SENS), SNC Lab과 연구개발과제를 수행하며 각
          조직 내부에 에이전트를 직접 구축하고 배포해 왔습니다. 회사의 디자인
          시스템을 따르는 UI 생성부터 제조 품질관리(QC) 데이터 분석, 웹 접근성
          진단 및 보고서 작성까지 다양한 업무를 다룹니다.
        </p>
      </section>

      {/* Skills */}
      <section className="mt-14 mb-4">
        <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          기술 스택
        </h2>
        <ul className="mt-4 list-disc space-y-3 border-t border-border pl-5 pt-6">
          {cv.skills.map(({ category, items }) => (
            <li key={category}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-sm text-muted-foreground">
                  {category}
                </span>
                {items.map((item) => (
                  <Badge key={item} variant="outline">
                    {item}
                  </Badge>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Selected projects */}
      <section className="mt-14">
        <div className="flex items-baseline justify-between">
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            대표 프로젝트
          </h2>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
          >
            전체 보기
            <ArrowUpRight className="size-3" />
          </Link>
        </div>

        <ul className="mt-4 divide-y divide-border border-t border-border">
          {selectedProjects.map((project) => (
            <ProjectItem key={project.slug} project={project} />
          ))}
        </ul>
      </section>

      {/* Selected publications */}
      <section className="mt-14">
        <div className="flex items-baseline justify-between">
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            대표 논문
          </h2>
          <Link
            href="/publications"
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
          >
            전체 보기
            <ArrowUpRight className="size-3" />
          </Link>
        </div>

        <ul className="mt-4 divide-y divide-border border-t border-border">
          {selectedPublications.map((pub) => (
            <PublicationItem key={pub.id} publication={pub} />
          ))}
        </ul>
      </section>

      {/* Selected patents */}
      <section className="mt-14">
        <div className="flex items-baseline justify-between">
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            대표 특허
          </h2>
          <Link
            href="/patents"
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
          >
            전체 보기
            <ArrowUpRight className="size-3" />
          </Link>
        </div>

        <ul className="mt-4 divide-y divide-border border-t border-border">
          {selectedPatents.map((patent) => (
            <PatentItem key={patent.id} patent={patent} />
          ))}
        </ul>
      </section>
    </div>
  );
}
