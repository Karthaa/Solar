"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { Close, Menu, Phone } from "./Icons";
import { nav } from "@/lib/site";
import { primaryPhone, telHref } from "@/content/company";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`sticky top-0 z-40 bg-paper transition-shadow ${scrolled ? "shadow-[0_1px_0_var(--color-line)]" : ""}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-forest focus:px-3 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <div className="container-x flex h-[80px] lg:h-[92px] items-center justify-between gap-6">
        <Link href="/" aria-label="Greenline Solar Plus, home">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors ${active ? "bg-forest/[0.07] text-forest" : "text-charcoal/80 hover:text-forest"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a href={telHref(primaryPhone.e164)} className="inline-flex items-center gap-2 text-[0.95rem] font-semibold text-forest">
            <Phone /> {primaryPhone.display}
          </a>
          <Link href="/contact#enquiry" className="btn-primary !py-2.5">
            Get a site assessment
          </Link>
        </div>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-forest lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>
      {open && (
        <div id="mobile-nav" className="fixed inset-x-0 bottom-0 top-[80px] lg:top-[92px] z-40 overflow-y-auto bg-paper lg:hidden">
          <nav aria-label="Mobile" className="container-x py-6">
            <ul className="divide-y divide-line border-y border-line">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="flex items-center justify-between py-5 font-display text-2xl text-forest">
                    {item.label}
                    <span aria-hidden="true" className="text-leaf">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/contact#enquiry" className="btn-primary mt-8 w-full">
              Get a site assessment
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
