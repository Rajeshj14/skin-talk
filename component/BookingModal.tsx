"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

const concerns = [
  "Fine Lines & Wrinkles",
  "Sagging Skin & Laxity",
  "Loss of Facial Volume",
  "Melasma",
  "Dark Spots & Uneven Skin Tone",
  "Post-Acne Pigmentation",
  "Other / Not Sure",
];

const times = ["Morning (10 AM – 1 PM)", "Afternoon (1 PM – 4 PM)", "Evening (4 PM – 7 PM)"];

const highlights = [
  "Dermatologist-led consultation with Dr. Pooja Chopra",
  "Detailed skin assessment before any treatment",
  "Personalised anti-ageing & pigmentation plan",
];

const inputClass =
  "w-full rounded-xl border border-[#D4B06A]/35 bg-[#F8F4EE] px-4 py-3 font-['Poppins'] text-[14px] text-[#1A1A1A] outline-none transition-all placeholder:text-[#1A1A1A]/35 hover:border-[#D4B06A]/70 focus:border-[#D4B06A] focus:bg-white focus:ring-4 focus:ring-[#D4B06A]/20";

const labelClass = "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#012B2A] sm:text-[12px]";

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#012B2A]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function BookingModal() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  // Open the popup from any link pointing to #appointment
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href="#appointment"]');
      if (!link) return;
      e.preventDefault();
      lastTriggerRef.current = link;
      setSubmitted(false);
      setError("");
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Animate in/out, lock scroll, Esc to close, focus first field
  useEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(() => setVisible(true));
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = setTimeout(() => firstFieldRef.current?.focus(), 150);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function close() {
    setVisible(false);
    setTimeout(() => {
      setOpen(false);
      lastTriggerRef.current?.focus();
    }, 250);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    setError("");
    setSending(true);

    const form = new FormData(e.currentTarget);
    const payload = {
      source: "Skin Talk Clinic",
      formName: "The Skin Talk Form",
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? ""),
      concern: String(form.get("concern") ?? ""),
      preferredTime: String(form.get("time") ?? ""),
      location: "Andheri West, Mumbai",
      pageUrl: window.location.href,
    };

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await res.json().catch(() => ({}))) as { success?: boolean; error?: string };
      if (!res.ok || !result.success) throw new Error(result.error || "Submission failed");

      setSubmitted(true);
      // Full page reload onto the thank-you page (as requested; also lets ad/analytics tags fire there)
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/thank-you");
    } catch {
      setError("Sorry, we couldn't submit your request. Please try again or call us on +91 86553 88917.");
      setSending(false);
    }
  }

  if (!open) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-end justify-center p-0 font-['Poppins'] transition-opacity duration-300 sm:items-center sm:p-5 ${visible ? "opacity-100" : "opacity-0"}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
    >
      {/* Backdrop */}
      <button type="button" aria-label="Close booking form" onClick={close} className="absolute inset-0 cursor-default bg-[#012B2A]/75 backdrop-blur-sm" />

      {/* Panel */}
      <div
        className={`relative grid max-h-[94svh] w-full max-w-[940px] overflow-y-auto rounded-t-[28px] bg-white shadow-[0_30px_80px_rgba(0,0,0,0.45)] transition-all duration-300 ease-out sm:rounded-[28px] md:grid-cols-[0.9fr_1.1fr] md:overflow-hidden ${
          visible ? "translate-y-0 scale-100" : "translate-y-8 scale-[0.97]"
        }`}
      >
        {/* Close */}
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/30 transition-colors hover:bg-[#D4B06A] hover:text-[#012B2A] md:bg-[#F8F4EE] md:text-[#012B2A] md:ring-[#D4B06A]/40"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        {/* LEFT — persuasive panel */}
        <div className="relative overflow-hidden bg-[#012B2A] px-6 pb-6 pt-8 text-white sm:px-8 md:px-9 md:py-10">
          <svg viewBox="0 0 160 160" className="pointer-events-none absolute -bottom-16 -left-16 h-[200px] w-[200px] text-[#D4B06A]/10" fill="currentColor" aria-hidden="true">
            <circle cx="80" cy="40" r="38" />
            <circle cx="40" cy="80" r="38" />
            <circle cx="80" cy="120" r="38" />
            <circle cx="120" cy="80" r="38" />
            <rect x="52" y="52" width="56" height="56" />
          </svg>
          <span aria-hidden="true" className="pointer-events-none absolute -right-10 top-10 h-28 w-28 rounded-full border-[16px] border-[#D4B06A]/20" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#D4B06A] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#012B2A] sm:text-[11px]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#012B2A] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#012B2A]" />
              </span>
              Limited Consultation Slots
            </span>

            <h2 id="booking-title" className="mt-4 font-['Aboreto'] text-[26px] leading-[1.12] sm:text-[30px] md:text-[34px]">
              Book Your Skin Consultation
            </h2>
            <p className="mt-3 text-[13px] font-medium leading-[1.7] text-white/70 sm:text-[14px]">
              Get a detailed skin assessment and a personalised treatment plan at The SkinTalk Clinic, Andheri West.
            </p>

            <ul className="mt-6 hidden space-y-3 md:block">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[13px] font-medium leading-[1.5] text-white/90 sm:text-[14px]">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D4B06A] text-[#012B2A]" aria-hidden="true">
                    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 12 5 5 9-10" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-3 border-t border-white/15 pt-5 md:mt-8">
              <span className="font-['Aboreto'] text-[34px] leading-none text-[#D4B06A]">4.9</span>
              <div>
                <div className="text-[14px] tracking-[2px] text-[#D4B06A]">★★★★★</div>
                <p className="text-[12px] font-semibold text-white/80">Based on 627 Google Reviews</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — form */}
        <div className="px-6 py-7 sm:px-8 md:max-h-[94svh] md:overflow-y-auto md:px-9 md:py-10">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#012B2A] text-[#D4B06A]">
                <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5 9-10" />
                </svg>
              </span>
              <h3 className="mt-5 font-['Aboreto'] text-[24px] leading-[1.2] text-[#1A1A1A] sm:text-[28px]">Request Received</h3>
              <p className="mt-3 max-w-[320px] text-[13px] font-medium leading-[1.7] text-[#1A1A1A]/65 sm:text-[14px]">
                Taking you to the confirmation page…
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate={false}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D4B06A] sm:text-[12px]">Fill in your details</p>

              <div>
                <label htmlFor="bk-name" className={labelClass}>Full Name</label>
                <input ref={firstFieldRef} id="bk-name" name="name" type="text" required autoComplete="name" placeholder="Your full name" className={inputClass} />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="bk-phone" className={labelClass}>Phone Number</label>
                  <input
                    id="bk-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    pattern="^(\+91[\s-]?)?[6-9]\d{9}$"
                    title="Enter a valid 10-digit mobile number"
                    placeholder="+91 98765 43210"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="bk-email" className={labelClass}>Email</label>
                  <input id="bk-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={inputClass} />
                </div>
              </div>

              <div>
                <label htmlFor="bk-concern" className={labelClass}>Skin Concern</label>
                <div className="relative">
                  <select id="bk-concern" name="concern" required defaultValue="" className={`${inputClass} cursor-pointer appearance-none pr-10`}>
                    <option value="" disabled>Select your main concern</option>
                    {concerns.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <Chevron />
                </div>
              </div>

              <div>
                <span className={labelClass}>Preferred Time</span>
                <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-3" role="radiogroup" aria-label="Preferred time">
                  {times.map((t, i) => {
                    const [label, range] = t.split(" (");
                    return (
                      <label key={t} className="cursor-pointer">
                        <input type="radio" name="time" value={t} required defaultChecked={i === 0} className="peer sr-only" />
                        <span className="flex h-full flex-col items-center justify-center rounded-xl border border-[#D4B06A]/35 bg-[#F8F4EE] px-2 py-2.5 text-center transition-all hover:border-[#D4B06A] peer-checked:border-[#012B2A] peer-checked:bg-[#012B2A] peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-[#D4B06A]/30">
                          <span className="text-[13px] font-semibold">{label}</span>
                          <span className="text-[11px] font-medium opacity-70">{range.replace(")", "")}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {error && (
                <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-[12px] font-medium text-red-700 sm:text-[13px]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                aria-busy={sending}
                className="group relative mt-2 flex w-full items-center justify-between gap-3 overflow-hidden rounded-full bg-[#D4B06A] py-2.5 pl-6 pr-2.5 text-[14px] font-bold uppercase tracking-[0.08em] text-[#012B2A] shadow-[0_10px_28px_rgba(212,176,106,0.45)] transition-all hover:bg-[#012B2A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4B06A] disabled:cursor-wait disabled:opacity-80 disabled:hover:bg-[#D4B06A] disabled:hover:text-[#012B2A] sm:text-[15px]"
              >
                <span aria-hidden="true" className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">{sending ? "Submitting…" : "Book My Consultation"}</span>
                <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#012B2A] text-[20px] leading-none text-[#D4B06A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:bg-[#D4B06A] group-hover:text-[#012B2A]">
                  {sending ? (
                    <svg viewBox="0 0 24 24" className="h-4 w-4 animate-spin" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                      <path d="M12 3a9 9 0 1 0 9 9" />
                    </svg>
                  ) : (
                    "→"
                  )}
                </span>
              </button>

              <p className="text-center text-[11px] font-medium text-[#1A1A1A]/50">
                Your details are kept private and used only to contact you about your consultation.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
