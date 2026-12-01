export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.greenlinesolarplus.com").replace(/\/$/, "");

export const nav = [
  { href: "/technology", label: "Technology" },
  { href: "/solutions", label: "Solutions" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
