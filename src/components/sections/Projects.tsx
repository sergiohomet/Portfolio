"use client";

import { useState } from "react";
import { Section } from "../Section";
import { Button } from "../ui/button";
import { ProjectCard } from "../ProjectCard";
import { FolderGit2 } from "lucide-react";
import Image from "next/image";
import projectsData from "@/lib/projects-data.json";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { localize, type LocalizedText } from "@/lib/i18n/localize";
import { FadeIn, Stagger, StaggerItem } from "../ui/fade-in";

const { projects } = projectsData;

type ProjectFilter = "all" | "business" | "personal";

export default function Projects() {
  const { t, locale } = useLanguage();
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const visibleProjects = projects.filter((project) => filter === "all" || project.category === filter);
  const filters: { value: ProjectFilter; label: string }[] = [
    { value: "all", label: t.projects.filterAll },
    { value: "business", label: t.projects.filterBusiness },
    { value: "personal", label: t.projects.filterPersonal },
  ];

  return (
    <Section id="proyectos" className="bg-muted/50 dark:bg-card">
      <FadeIn direction="up">
        <h2 className="flex items-center gap-3 font-headline text-2xl sm:text-3xl font-bold text-primary mb-6">
          <FolderGit2 className="w-8 h-8" />
          {t.projects.sectionTitle}
        </h2>
        <div role="group" aria-label={t.projects.filterLabel} className="flex flex-wrap gap-2 mb-10">
          {filters.map(({ value, label }) => (
            <Button
              key={value}
              size="sm"
              variant={filter === value ? "default" : "outline"}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {label}
            </Button>
          ))}
        </div>
      </FadeIn>

      <Stagger key={filter} className="space-y-10">
        {visibleProjects.map((project, index) => {
          const description = localize(project.description, locale);
          const caseStudy =
            "caseStudy" in project && project.caseStudy
              ? (
                  [
                    [t.projects.caseProblem, project.caseStudy.problem],
                    [t.projects.caseSolution, project.caseStudy.solution],
                    [t.projects.caseResult, project.caseStudy.result],
                  ] as [string, LocalizedText][]
                ).map(([label, text]) => ({ label, text: localize(text, locale) }))
              : undefined;

          return (
            <StaggerItem key={project.title}>
              <ProjectCard
                title={project.title}
                year={project.year}
                description={description}
                repoUrl={"repoUrl" in project ? project.repoUrl : undefined}
                liveUrl={"liveUrl" in project ? project.liveUrl : undefined}
                tags={project.tags}
                isReversed={index % 2 !== 0}
                repositoryLabel={t.projects.repository}
                tryItLabel={t.projects.tryIt}
                projectPreviewLabel={t.projects.projectPreview}
                privateLabel={t.projects.privateProject}
                caseStudy={caseStudy}
                images={"images" in project ? project.images : undefined}
                imageAlt={"imageAlt" in project ? project.imageAlt : undefined}
              >
                {"imageSrc" in project && (
                  <Image
                    src={(project as { imageSrc: string }).imageSrc}
                    alt={(project as { imageAlt: string }).imageAlt}
                    width={600}
                    height={400}
                    className="object-cover rounded-lg"
                  />
                )}
              </ProjectCard>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
