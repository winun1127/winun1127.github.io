import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Thumbnail } from "@/components/thumbnail";
import { projects } from "@/lib/data";
import { statusLabel, tagLabel } from "@/lib/labels";

type Project = (typeof projects)[number];

export function ProjectItem({ project }: { project: Project }) {
  return (
    <li className="py-7">
      <Link
        href={`/projects/${project.slug}`}
        className="group flex flex-col gap-4 sm:flex-row-reverse sm:gap-5"
      >
        <Thumbnail
          src={project.image}
          alt={project.title}
          className="aspect-video w-full sm:w-64 lg:w-80"
        />
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{project.type}</Badge>
            {project.with && (
              <p className="font-mono text-xs italic text-muted-foreground/80">
                <span className="font-semibold">{project.with}</span> 협력
              </p>
            )}
          </div>
          <h3 className="font-serif text-lg font-medium leading-snug text-foreground sm:text-xl group-hover:underline">
            {project.title}
          </h3>
          <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
            <span>{project.period}</span>
            <span>({statusLabel(project.status)})</span>
          </div>

          <div className="mt-2 max-w-2xl space-y-1 text-sm leading-relaxed text-muted-foreground">
            {(project.role || project.funding) && (
              <p>
                {project.role}
                {project.role && project.funding && <> &middot; </>}
                {project.funding}
              </p>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tagLabel(tag)}
              </Badge>
            ))}
          </div>
        </div>
      </Link>
    </li>
  );
}
