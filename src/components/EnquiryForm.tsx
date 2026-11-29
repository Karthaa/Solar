"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import { customerTypes, keralaDistricts } from "@/content/company";
import { whatsappUrl } from "@/config/whatsapp";
import { interestOptions } from "@/content/technologies";
import { Check, WhatsApp } from "./Icons";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
      remove: (id?: string) => void;
    };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "1x00000000000000000000AA";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done"; name: string; channel: "whatsapp" | "callback" } | { kind: "error"; message: string };

const field =
  "mt-2 block w-full rounded-xl border border-line bg-white px-4 py-3 text-[1rem] text-charcoal placeholder:text-slate/60 transition-colors focus:border-leaf focus:outline-none focus:ring-2 focus:ring-leaf/25";
const label = "text-[0.9rem] font-semibold text-charcoal";

export function EnquiryForm({ defaultInterest, sourcePage, compact = false }: { defaultInterest?: string; sourcePage: string; compact?: boolean }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [token, setToken] = useState<string>("");
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);
  const initialInterest = defaultInterest && interestOptions.includes(defaultInterest) ? defaultInterest : "";

  const renderWidget = useCallback(() => {
    if (!window.turnstile || !widgetRef.current || widgetId.current) return;
    widgetId.current = window.turnstile.render(widgetRef.current, {
      sitekey: SITE_KEY,
      theme: "light",
      size: "flexible",
      callback: (t: string) => setToken(t),
      "expired-callback": () => setToken(""),
      "error-callback": () => setToken(""),
    });
  }, []);

  useEffect(() => {
    renderWidget();
    return () => {
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = undefined;
    };
  }, [renderWidget]);

  function validate(form: HTMLFormElement) {
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const errs: Record<string, string> = {};
    if (!data.name || data.name.trim().length < 2) errs.name = "Please enter your name.";
    const digits = (data.phone || "").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) errs.phone = "Please enter a 10-digit Indian mobile number.";
    if (!data.district) errs.district = "Please choose your district.";
    if (!data.customerType) errs.customerType = "Please choose one.";
    if (!data.interest) errs.interest = "Please choose what you are interested in.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return null;
    }
    return data;
  }

  function save(data: Record<string, string>, channel: "whatsapp" | "callback") {
    return fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, channel, turnstileToken: token, sourcePage }),
      keepalive: true,
    });
  }

  function resetWidget() {
    setToken("");
    if (window.turnstile && widgetId.current) window.turnstile.reset(widgetId.current);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel = submitter?.value === "callback" ? "callback" : "whatsapp";
    const data = validate(form);
    if (!data) return;

    if (channel === "whatsapp") {
      // Open WhatsApp straight away (inside the click) so pop-up blockers allow it.
      const url = whatsappUrl({
        kind: "form",
        name: data.name.trim(),
        district: data.district,
        interest: data.interest,
        consumption: data.consumption,
        message: data.message,
      });
      const win = window.open(url, "_blank", "noopener,noreferrer");
      if (!win) window.location.href = url;
      // Keep a copy for the admin inbox when the spam check has passed. WhatsApp works either way.
      if (token) save(data, "whatsapp").catch(() => undefined);
      resetWidget();
      setStatus({ kind: "done", name: data.name.trim().split(" ")[0], channel: "whatsapp" });
      return;
    }

    if (!token) {
      setStatus({ kind: "error", message: "Please wait for the security check to finish, then try again." });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await save(data, "callback");
      const body = (await res.json().catch(() => ({}))) as { error?: string; fields?: Record<string, string> };
      if (!res.ok) {
        if (body.fields) setErrors(body.fields);
        throw new Error(body.error || "Something went wrong.");
      }
      setStatus({ kind: "done", name: data.name.trim().split(" ")[0], channel: "callback" });
      form.reset();
    } catch (err) {
      setStatus({ kind: "error", message: `${(err as Error).message} You can also call or WhatsApp us directly.` });
    } finally {
      resetWidget();
    }
  }

  if (status.kind === "done") {
    return (
      <div role="status" className="rounded-2xl border border-leaf/30 bg-sprout/40 p-8">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-forest text-paper">
          <Check className="h-5 w-5" />
        </span>
        {status.channel === "whatsapp" ? (
          <>
            <h3 className="mt-5 text-2xl text-forest">Thank you, {status.name}. WhatsApp is opening.</h3>
            <p className="mt-3 text-charcoal/80">
              Your details are filled in. Review the message in WhatsApp and press Send. If WhatsApp did not open, use the button below.
            </p>
          </>
        ) : (
          <>
            <h3 className="mt-5 text-2xl text-forest">Thank you, {status.name}. We have your enquiry.</h3>
            <p className="mt-3 text-charcoal/80">Our team will call you back on the number you gave. If it is urgent, message us on WhatsApp.</p>
          </>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={whatsappUrl({ kind: "general" })} target="_blank" rel="noopener noreferrer" className="btn bg-[#1f7a4c] text-white hover:bg-[#186540]">
            <WhatsApp /> Open WhatsApp
          </a>
          <button type="button" className="btn-outline" onClick={() => setStatus({ kind: "idle" })}>
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const err = (k: string) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-[0.85rem] font-medium text-[#b3261e]">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: string) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={renderWidget} />
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div>
        <label htmlFor="name" className={label}>Your name</label>
        <input id="name" name="name" autoComplete="name" required maxLength={80} className={field} {...aria("name")} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="phone" className={label}>Phone number</label>
        <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="10-digit mobile" maxLength={16} className={field} {...aria("phone")} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="district" className={label}>District</label>
        <select id="district" name="district" required defaultValue="" className={field} {...aria("district")}>
          <option value="" disabled>Choose district</option>
          {keralaDistricts.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
        {err("district")}
      </div>
      <div>
        <label htmlFor="customerType" className={label}>This is for</label>
        <select id="customerType" name="customerType" required defaultValue="" className={field} {...aria("customerType")}>
          <option value="" disabled>Choose one</option>
          {customerTypes.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
        {err("customerType")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="interest" className={label}>Interested in</label>
        <select id="interest" name="interest" required defaultValue={initialInterest} className={field} {...aria("interest")}>
          <option value="" disabled>Choose a technology</option>
          {interestOptions.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
        {err("interest")}
      </div>
      {!compact && (
        <div className="sm:col-span-2">
          <label htmlFor="consumption" className={label}>
            Electricity use <span className="font-normal text-slate">(optional)</span>
          </label>
          <input id="consumption" name="consumption" maxLength={120} placeholder="e.g. about 400 units every two months, or bill amount" className={field} />
        </div>
      )}
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>
          Message <span className="font-normal text-slate">(optional)</span>
        </label>
        <textarea id="message" name="message" rows={compact ? 3 : 4} maxLength={2000} placeholder="Roof type, power-cut problems, anything you would like us to know" className={field} />
      </div>
      <div className="sm:col-span-2">
        <div ref={widgetRef} className="min-h-[65px]" />
      </div>
      {status.kind === "error" && (
        <p role="alert" className="rounded-xl bg-[#fbeae8] px-4 py-3 text-[0.95rem] text-[#8c1d18] sm:col-span-2">
          {status.message}
        </p>
      )}
      <div className="flex flex-col gap-4 sm:col-span-2">
        <p className="text-[0.82rem] text-slate">We keep your details so we can reply, and use them only for this enquiry. On WhatsApp, the message goes only when you press Send.</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="submit" name="channel" value="callback" className="btn-outline" disabled={status.kind === "sending"}>
            {status.kind === "sending" ? "Sending…" : "Request a call back"}
          </button>
          <button type="submit" name="channel" value="whatsapp" className="btn bg-[#1f7a4c] text-white hover:bg-[#186540]">
            <WhatsApp /> Send on WhatsApp
          </button>
        </div>
      </div>
    </form>
  );
}
