import type { ReactNode } from "react";
import { whatsappUrl, type WhatsAppContext } from "@/config/whatsapp";
import { WhatsApp } from "./Icons";

type Variant = "solid" | "light" | "outline" | "outline-light" | "link";

const styles: Record<Variant, string> = {
  solid: "btn bg-[#1f7a4c] text-white hover:bg-[#186540] focus-visible:outline-[#1f7a4c]",
  light: "btn bg-paper text-forest hover:bg-sprout",
  outline: "btn border border-[#1f7a4c]/40 text-[#186540] hover:border-[#1f7a4c] hover:bg-[#1f7a4c]/[0.06]",
  "outline-light": "btn border border-paper/30 text-paper hover:border-paper hover:bg-paper/10",
  link: "inline-flex items-center gap-1.5 font-semibold text-[#1f7a4c] underline decoration-[#1f7a4c]/30 decoration-2 underline-offset-4 hover:decoration-[#1f7a4c]",
};

/**
 * A plain link to the official click-to-chat URL. Works on Android, iPhone (opens the app when installed)
 * and desktop (WhatsApp Desktop or WhatsApp Web). The message is prefilled; the customer presses Send.
 */
export function WhatsAppButton({
  context = { kind: "general" },
  variant = "solid",
  children = "Enquire on WhatsApp",
  className = "",
  label,
}: {
  context?: WhatsAppContext;
  variant?: Variant;
  children?: ReactNode;
  className?: string;
  /** Accessible name when the visible text is not descriptive enough */
  label?: string;
}) {
  return (
    <a
      href={whatsappUrl(context)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label ? `${label} (opens WhatsApp)` : undefined}
      data-wa-context={context.kind === "technology" ? `technology:${context.slug}` : context.kind === "project" ? `project:${context.title ?? "showcase"}` : context.kind}
      className={`${styles[variant]} ${className}`}
    >
      <WhatsApp className="h-[1.15em] w-[1.15em]" /> {children}
    </a>
  );
}
