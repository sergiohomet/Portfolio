import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, Lock } from "lucide-react";
import type { ReactNode } from "react";
import { ProjectImageCarousel } from "./ProjectImageCarousel";
import { techColors } from "@/lib/tech-colors";

export type CaseStudyItem = { label: string; text: string };

type ProjectCardProps = {
  title: string;
  year?: number;
  description: string;
  repoUrl?: string;
  liveUrl?: string;
  tags: string[];
  children?: ReactNode;
  isReversed?: boolean;
  repositoryLabel?: string;
  tryItLabel?: string;
  projectPreviewLabel?: string;
  privateLabel?: string;
  caseStudy?: CaseStudyItem[];
  images?: string[];
  imageAlt?: string;
};

export function ProjectCard({
  title,
  year,
  description,
  repoUrl,
  liveUrl,
  tags,
  children,
  isReversed = false,
  repositoryLabel = "Repository",
  tryItLabel = "Try it",
  projectPreviewLabel = "Project preview",
  privateLabel = "Private project",
  caseStudy,
  images,
  imageAlt,
}: ProjectCardProps) {
  const carousel =
    images && images.length > 0 ? (
      <ProjectImageCarousel images={images} alt={imageAlt ?? title} />
    ) : null;
  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className={cn("grid grid-cols-1 md:grid-cols-2", isReversed ? "md:grid-flow-col-dense" : "")}>
        <div className={cn("p-6 sm:p-8 flex flex-col justify-center", isReversed ? "md:col-start-2" : "md:row-start-1")}>
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-headline text-2xl font-bold md:row-start-1">{title}</h3>
            {year && <span className="text-sm text-muted-foreground">{year}</span>}
          </div>
          <div className="md:hidden mt-4">
            {carousel ?? children ?? (
              <div className="w-full h-48 bg-muted rounded-lg flex items-center justify-center">
                <span className="text-muted-foreground text-sm">{projectPreviewLabel}</span>
              </div>
            )}
          </div>
          <p className="mt-4 text-muted-foreground">{description}</p>
          {caseStudy && caseStudy.length > 0 && (
            <dl className="mt-4 space-y-3">
              {caseStudy.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-primary">{item.label}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{item.text}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => {
              const color = techColors[tag];
              return (
                <Badge
                  key={tag}
                  variant="secondary"
                  style={
                    color
                      ? { backgroundColor: color.bg, color: color.text, borderColor: "transparent" }
                      : undefined
                  }
                >
                  {tag}
                </Badge>
              );
            })}
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            {repoUrl ? (
              <a href={repoUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline">
                  <Github className="mr-2" />
                  {repositoryLabel}
                </Button>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <Lock className="h-4 w-4" />
                {privateLabel}
              </span>
            )}
            {liveUrl && (
              <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                <Button>
                  <ExternalLink className="mr-2" />
                  {tryItLabel}
                </Button>
              </a>
            )}
          </div>
        </div>
        <div className={cn("bg-muted/30 dark:bg-card p-6 sm:p-8 hidden md:flex items-center justify-center", isReversed ? "md:col-start-1" : "")}>
          {carousel ?? children ?? (
            <div className="w-full h-48 bg-muted rounded-lg flex items-center justify-center">
              <span className="text-muted-foreground text-sm">{projectPreviewLabel}</span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
