/**
 * WhatsApp enquiry configuration. Change the number here and every button on the site follows.
 * Messages are prefilled only. The customer always reviews and presses Send in WhatsApp themselves.
 */
export const WHATSAPP_NUMBER = "919567135014"; // 95671 35014, country code 91, digits only

export type WhatsAppContext =
  | { kind: "general" }
  | { kind: "consultation" }
  | { kind: "technology"; slug: string; name: string }
  | { kind: "project"; title?: string; locality?: string }
  | { kind: "form"; name: string; district: string; interest: string; consumption?: string; message?: string };

/** Default template, used for the free consultation buttons. */
export const DEFAULT_MESSAGE = `Hello Greenline Solar Plus! 👋
I visited your website and would like to enquire about your solar solutions.
My details:
Name:
Location / District:
Interested in:
Electricity bill / monthly consumption (optional):
Please share more information about the suitable system, installation process and estimated cost.
Thank you!`;

const TECHNOLOGY_MESSAGES: Record<string, string> = {
  "hybrid-solar":
    "Hello Greenline Solar Plus! I'm interested in a Hybrid Solar System. I'd like to understand the available options, battery backup and installation cost. Please assist me.",
  "battery-storage":
    "Hello Greenline Solar Plus! I'm interested in a Battery Energy Storage System (BESS). I'd like to know about battery storage capacity, applications, system compatibility and installation options. Please contact me.",
  "on-grid-solar":
    "Hello Greenline Solar Plus! I'm interested in installing an On-grid Solar System. Please guide me about suitable system capacity, installation and estimated cost.",
  "off-grid-solar":
    "Hello Greenline Solar Plus! I'm interested in an Off-grid Solar System. Please help me understand the suitable configuration and battery backup options.",
};

export const GENERAL_MESSAGE =
  "Hello Greenline Solar Plus! I visited your website and would like to know more about your solar products and installation services. Please assist me.";

export function whatsappMessage(ctx: WhatsAppContext): string {
  switch (ctx.kind) {
    case "general":
      return GENERAL_MESSAGE;
    case "consultation":
      return DEFAULT_MESSAGE;
    case "technology":
      return (
        TECHNOLOGY_MESSAGES[ctx.slug] ??
        `Hello Greenline Solar Plus! I'm interested in ${ctx.name}. Please share details about suitable options, installation and estimated cost.`
      );
    case "project":
      return ctx.title
        ? `Hello Greenline Solar Plus! I viewed your project showcase (${ctx.title}${ctx.locality ? `, ${ctx.locality}` : ""}) and would like to know more about your installation services. Please contact me.`
        : "Hello Greenline Solar Plus! I viewed your project showcase and would like to know more about your installation services. Please contact me.";
    case "form": {
      const lines = [
        "Hello Greenline Solar Plus! 👋",
        "I visited your website and would like to enquire about your solar solutions.",
        "My details:",
        `Name: ${ctx.name}`,
        `Location / District: ${ctx.district}`,
        `Interested in: ${ctx.interest}`,
        `Electricity bill / monthly consumption (optional): ${ctx.consumption?.trim() || "-"}`,
      ];
      if (ctx.message?.trim()) lines.push(`Message: ${ctx.message.trim()}`);
      lines.push("Please share more information about the suitable system, installation process and estimated cost.", "Thank you!");
      return lines.join("\n");
    }
  }
}

/** Official click-to-chat link: https://wa.me/<number>?text=<encoded message> */
export function whatsappUrl(ctx: WhatsAppContext = { kind: "general" }, number: string = WHATSAPP_NUMBER): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(whatsappMessage(ctx))}`;
}
