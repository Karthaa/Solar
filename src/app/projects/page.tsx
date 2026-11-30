import type { Metadata } from "next";
import { EnquiryCTA } from "@/components/EnquiryCTA";
import { ProjectCard } from "@/components/ProjectCard";
import { Camera } from "@/components/Icons";
import { formatDate, projects } from "@/content/projects";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Projects: solar installations in Thrissur, Kerala",
  description:
    "Completed solar installations by Greenline Solar Plus, shown with genuine geo-tagged site photographs: a rooftop solar array in Pananchery and a Kirloskar solar inverter installation in Nenmanikkara.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const dates = projects.map((p) => p.photoDate).sort();
  const oldest = dates[0];
  const newest = dates[dates.length - 1];
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }])} />
      <section className="border-b border-line">
        <div className="container-x grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow">Projects</p>
            <h1 className="mt-4 text-[length:var(--text-display-xl)] leading-[1.02] text-forest">Our installations, photographed on site.</h1>
          </div>
          <div className="lg:col-span-4">
            <p className="flex gap-3 text-[0.98rem] leading-relaxed text-charcoal/75">
              <Camera className="mt-1 h-5 w-5 shrink-0 text-leaf" />
              Every photo on this page is a genuine Greenline Solar Plus installation, photographed on site by our team. The date comes from
              the site camera's stamp. No stock or generated images.
            </p>
          </div>
        </div>
      </section>
      <section className="container-x py-16 md:py-24">
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} priority={i === 0} tall={p.photos[0].height > p.photos[0].width} />
          ))}
        </div>
        <p className="mt-16 max-w-2xl text-[0.95rem] text-slate">
          {projects.length} documented installations so far, photographed between {formatDate(oldest)} and {formatDate(newest)}. More completed
          projects will be added here as photographs and details are documented.
        </p>
      </section>
      <EnquiryCTA context={{ kind: "project" }} />
    </>
  );
}
