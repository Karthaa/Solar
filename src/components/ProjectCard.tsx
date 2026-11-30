import Link from "next/link";
import type { Project } from "@/content/projects";
import { formatDate, placeLabel, shortPlace } from "@/content/projects";
import { ProjectPhoto } from "./ProjectPhoto";
import { ArrowRight, Calendar, Pin } from "./Icons";
import { WhatsAppButton } from "./WhatsAppButton";

export function ProjectCard({ project, priority = false, tall = false }: { project: Project; priority?: boolean; tall?: boolean }) {
  const photo = project.photos[0];
  return (
    <article className="group relative flex h-full flex-col">
      <div className={`relative overflow-hidden rounded-2xl bg-stone ${tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
        <ProjectPhoto
          photo={photo}
          sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
          priority={priority}
          className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <span className="tag-real absolute left-4 top-4">Greenline installation</span>
        {project.sector && (
          <span className="absolute right-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-[0.75rem] font-semibold text-forest backdrop-blur">{project.sector}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-[0.85rem] text-slate">
          <span className="inline-flex items-center gap-1.5"><Pin /> {placeLabel(project)}</span>
          <span className="inline-flex items-center gap-1.5"><Calendar /> {formatDate(project.photoDate)}</span>
        </div>
        <h3 className="mt-2 text-2xl leading-tight text-forest">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-[0.98rem] leading-relaxed text-charcoal/80">{project.summary}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-4">
          <span className="link-arrow text-[0.95rem]">
            View project <ArrowRight />
          </span>
          <WhatsAppButton
            variant="link"
            className="relative z-10 text-[0.95rem]"
            context={{ kind: "project", title: project.title, locality: project.locality }}
            label={`Enquire about the ${shortPlace(project)} project on WhatsApp`}
          >
            Enquire on WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </article>
  );
}
