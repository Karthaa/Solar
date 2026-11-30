import type { ProjectPhoto as Photo } from "@/content/projects";

type Props = {
  photo: Photo;
  sizes: string;
  className?: string;
  /** "cover" crops to the container using the photo's focus point; "contain" shows the full frame */
  fit?: "cover" | "contain";
  priority?: boolean;
};

/** Responsive <picture> for genuine project photographs: WebP srcset with a JPEG fallback. */
export function ProjectPhoto({ photo, sizes, className = "", fit = "cover", priority = false }: Props) {
  const base = `/images/projects/${photo.dir}`;
  const ext = photo.format === "jpeg" ? "jpg" : "webp";
  const srcSet = photo.widths.map((w) => `${base}/${w}.${ext} ${w}w`).join(", ");
  return (
    <picture>
      <source type={photo.format === "jpeg" ? "image/jpeg" : "image/webp"} srcSet={srcSet} sizes={sizes} />
      <img
        src={`${base}/${photo.fallback}.jpg`}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={`h-full w-full ${fit === "cover" ? "object-cover" : "object-contain"} ${className}`}
        style={fit === "cover" ? { objectPosition: photo.focus } : undefined}
      />
    </picture>
  );
}
