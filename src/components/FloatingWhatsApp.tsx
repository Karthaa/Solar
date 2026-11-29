import { whatsappUrl } from "@/config/whatsapp";
import { WhatsApp } from "./Icons";

/** Floating WhatsApp button on tablet and desktop. On phones the sticky bottom bar takes its place. */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl({ kind: "general" })}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp (opens WhatsApp)"
      data-wa-context="general"
      className="group fixed bottom-6 right-6 z-30 hidden items-center gap-3 rounded-full bg-[#1f7a4c] py-3 pl-3 pr-3 text-white shadow-[0_10px_30px_-8px_rgba(15,61,46,0.55)] transition-all hover:bg-[#186540] hover:pr-5 focus-visible:pr-5 lg:inline-flex"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
        <WhatsApp className="h-6 w-6" />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-[0.95rem] font-semibold transition-all duration-300 group-hover:max-w-[200px] group-focus-visible:max-w-[200px]">
        Enquire on WhatsApp
      </span>
    </a>
  );
}
