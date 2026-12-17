import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You | The SkinTalk Clinic",
  description: "Your consultation request has been received.",
  robots: { index: false, follow: false },
};

const steps = [
  { title: "We review your request", text: "Our team checks your skin concern and preferred time." },
  { title: "We call to confirm", text: "You'll receive a call to confirm your consultation slot." },
  { title: "Meet Dr. Pooja Chopra", text: "A detailed skin assessment and personalised treatment plan." },
];

export default function ThankYouPage() {
  return (
    <div className="flex min-h-[90svh] flex-col bg-[#F8F4EE] font-['Poppins'] text-[#1A1A1A]">
      <header className="sticky top-0 z-30 border-b border-[#D4B06A]/25 bg-[#012B2A]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between gap-4 px-4 sm:h-[80px] sm:px-6 lg:px-10">
          <Link href="/" aria-label="The SkinTalk Clinic home" className="shrink-0">
            <Image
              src="/the-skin-talk-clinic-white.png"
              alt="The SkinTalk Clinic"
              width={739}
              height={616}
              priority
              className="h-auto w-[60px] sm:w-[72px]"
            />
          </Link>
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full bg-[#D4B06A] py-1.5 pl-1.5 pr-4 text-[12px] font-semibold tracking-[0.03em] text-[#012B2A] transition-colors hover:bg-white sm:gap-3 sm:py-2 sm:pl-2 sm:pr-5 sm:text-[14px]"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#012B2A] text-[#D4B06A] transition-transform duration-300 group-hover:-translate-x-0.5 sm:h-8 sm:w-8">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 12H4M10 6l-6 6 6 6" />
              </svg>
            </span>
            Back to Home
          </Link>
        </div>
      </header>

    <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-8 sm:px-6">
      <span aria-hidden="true" className="pointer-events-none absolute -left-32 -top-40 h-[28rem] w-[28rem] rounded-full border-[36px] border-[#D4B06A]/20" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-32 h-[28rem] w-[28rem] rounded-full bg-[#012B2A]/[0.06]" />

      <div className="relative w-full max-w-[1080px] overflow-hidden rounded-[28px] bg-white shadow-[0_24px_60px_rgba(1,43,42,0.12)]">
        {/* Header */}
        <div className="relative overflow-hidden bg-[#012B2A] px-6 pb-6 pt-4 text-center text-white sm:px-10">
          <svg viewBox="0 0 160 160" className="pointer-events-none absolute -right-14 -top-14 h-[180px] w-[180px] text-[#D4B06A]/10" fill="currentColor" aria-hidden="true">
            <circle cx="80" cy="40" r="38" />
            <circle cx="40" cy="80" r="38" />
            <circle cx="80" cy="120" r="38" />
            <circle cx="120" cy="80" r="38" />
            <rect x="52" y="52" width="56" height="56" />
          </svg>

          <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#D4B06A] text-[#012B2A] shadow-[0_0_0_8px_rgba(212,176,106,0.2)]">
            <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m5 12 5 5 9-10" />
            </svg>
          </span>

          <h1 className="relative mt-5 font-['Aboreto'] text-[28px] leading-[1.15] sm:text-[38px]">Thank You!</h1>
          <p className="relative mx-auto mt-3 max-w-[460px] text-[13px] font-medium leading-[1.7] text-white/75 sm:text-[15px]">
            Your consultation request has been received. Our team will contact you shortly to confirm your appointment.
          </p>
        </div>

        {/* What happens next */}
        <div className="px-6 py-6 sm:px-10">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-[#012B2A] sm:text-[12px]">What happens next</p>
          <ol className="mt-5 grid gap-4 sm:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-[#D4B06A]/30 bg-[#F8F4EE] p-4 text-center">
                <span className="font-['Aboreto'] text-[22px] leading-none text-[#D4B06A]">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-2 font-['Aboreto'] text-[15px] leading-[1.3] text-[#1A1A1A]">{step.title}</h2>
                <p className="mt-1.5 text-[12px] font-medium leading-[1.6] text-[#1A1A1A]/65">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-between gap-3 rounded-full bg-[#012B2A] py-2.5 pl-6 pr-2.5 text-[13px] font-medium tracking-[0.03em] text-white transition-colors hover:bg-[#1A1A1A] sm:text-sm"
            >
              Back to Home
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#D4B06A] text-[20px] leading-none text-[#012B2A]">→</span>
            </Link>
            <a
              href="tel:+918655388917"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4B06A] px-6 py-3 text-[13px] font-semibold text-[#012B2A] transition-colors hover:bg-[#D4B06A] sm:text-sm"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1Z" />
              </svg>
              Call +91 86553 88917
            </a>
          </div>
        </div>
      </div>
    </main>
    </div>
  );
}
