import { primaryPhone, telHref } from "@/content/company";
import { whatsappUrl } from "@/config/whatsapp";
import { Phone, WhatsApp } from "./Icons";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 px-4 pb-[calc(env(safe-area-inset-bottom)+12px)] pt-3 backdrop-blur lg:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a href={telHref(primaryPhone.e164)} className="btn-outline !py-3" aria-label={`Call ${primaryPhone.display}`}>
          <Phone /> Call
        </a>
        <a
          href={whatsappUrl({ kind: "general" })}
          target="_blank"
          rel="noopener noreferrer"
          data-wa-context="general"
          aria-label="Enquire on WhatsApp (opens WhatsApp)"
          className="btn !py-3 bg-[#1f7a4c] text-white hover:bg-[#186540]"
        >
          <WhatsApp /> WhatsApp
        </a>
      </div>
    </div>
  );
}
