import type { ReactNode } from "react";

export function SectionHeader({
  eyebrow,
  title,
  children,
  light = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  light?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow && <p className={`eyebrow ${light ? "!text-sprout" : ""}`}>{eyebrow}</p>}
      <Tag className={`mt-3 text-[length:var(--text-display-lg)] leading-[1.05] ${light ? "text-paper" : "text-forest"}`}>{title}</Tag>
      {children && <div className={`mt-5 text-lg leading-relaxed ${light ? "text-paper/80" : "text-charcoal/75"}`}>{children}</div>}
    </div>
  );
}
