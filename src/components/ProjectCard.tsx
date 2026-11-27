import Image from "next/image";
import { ArrowUpRightIcon } from "@/components/Icons";
import type { ProjectItem } from "@/data/siteContent";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#111116] transition-all duration-200 hover:border-[#FF3B8B]/50 hover:bg-[#15151C]">
      {project.imageSrc ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#0C0C10]">
          <Image
            src={project.imageSrc}
            alt={project.imageAlt || project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="rounded-full border border-[#FF3B8B]/30 bg-[#FF3B8B]/10 px-2.5 py-1 font-medium text-[#FF88BC]">
              {project.status}
            </span>
            <span className="text-[#A1A1B2]">
              {project.category} · {project.year}
            </span>
          </div>

          <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#F5F5F7]">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#B8B8C4]">
            {project.summary}
          </p>

          {project.deliverables.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Deliverables">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-white/8 bg-[#181821] px-2.5 py-1 text-xs text-[#C4C4D0]"
                >
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {project.externalUrl ? (
          <div className="mt-6 border-t border-white/8 pt-4">
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FF88BC] transition-colors hover:text-[#FFB1D3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
            >
              <span>{project.externalLabel || "View details"}</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>
        ) : null}
      </div>
    </article>
  );
}
