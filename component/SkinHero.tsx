"use client";
import { useState } from "react";
import Image from "next/image";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skin Concerns", href: "#skin-concerns" },
  { label: "Treatments", href: "#treatments" },
  { label: "Technology", href: "#advanced-technology" },
  { label: "FAQ", href: "#faq" },
];

const BACKDROP =
  "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=2200&q=90";

const faces = [
  "/IMG_2193.png",
  "/IMG_1658.png",
  "/IMG_1015.png",
  "/IMG_2143.png",
];

function VideoCard({ className, delay }: { className: string; delay: string }) {
  return (
    <article
      data-intro="right"
      data-reveal-delay={delay}
      className={`h-[150px] overflow-hidden rounded-[20px] bg-[#012b2a] shadow-[0_10px_30px_rgba(0,0,0,0.25)] min-[521px]:h-[170px] min-[901px]:absolute min-[901px]:bottom-[30px] min-[901px]:right-8 min-[901px]:m-0 min-[901px]:h-auto min-[901px]:w-[340px] min-[901px]:flex-col ${className}`}
    >
      <div className="relative w-[44%] shrink-0 overflow-hidden min-[901px]:h-[180px] min-[901px]:w-full">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/videos/clinic-poster.jpg"
          aria-label="Inside The SkinTalk Clinic treatment room"
        >
          <source src="/videos/clinic.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-1 items-center justify-between gap-3 px-4 py-3 min-[521px]:px-5 min-[901px]:h-[98px] min-[901px]:flex-none min-[901px]:pl-[23px] min-[901px]:pr-[19px]">
        <h2 className="m-0 font-['Aboreto'] text-[17px] font-normal leading-[1.35] min-[400px]:text-[19px] min-[521px]:text-[23px] min-[901px]:text-[24px]">
          Dermatology &amp; Skin
          <br />
          Wellness
        </h2>
        <a
          href="#appointment"
          aria-label="Book a consultation"
          className="max-sm:hidden grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full bg-[#f8f4ee] text-[22px] text-[#012b2a] no-underline transition-colors hover:bg-[#d4b06a] min-[521px]:h-[52px] min-[521px]:w-[52px] min-[901px]:h-[51px] min-[901px]:w-[51px] min-[901px]:text-[24px]"
        >
          →
        </a>
      </div>
    </article>
  );
}

export default function SkinHero() {
  const [open, setOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#205d54] p-0 font-['Poppins'] min-[521px]:bg-[#f8f4ee] min-[521px]:p-3 min-[901px]:px-6 min-[901px]:py-4">
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#012b2a] text-white min-[521px]:min-h-[calc(100svh-24px)] min-[521px]:rounded-[20px] min-[901px]:block min-[901px]:h-[calc(100vh-32px)] min-[901px]:min-h-[640px] min-[901px]:rounded-[25px]">
        {/* Backdrop */}
        <div className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: `url("${BACKDROP}")` }} />
        {/* Overlay — vertical on mobile, left-to-right on desktop */}
        <div
          className="absolute inset-0 -z-10 min-[901px]:hidden"
          style={{ background: "linear-gradient(180deg, rgba(1,43,42,0.92) 0%, rgba(1,43,42,0.82) 55%, rgba(1,43,42,0.95) 100%)" }}
        />
        <div
          className="absolute inset-0 -z-10 hidden min-[901px]:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(1,43,42,0.96), rgba(1,43,42,0.86) 25%, rgba(1,43,42,0.42) 57%, rgba(26,26,26,0.14))",
          }}
        />

        {/* Header */}
        <header className="relative z-20 flex h-[72px] items-center gap-5 px-4 min-[521px]:h-[90px] min-[521px]:px-[22px] min-[901px]:grid min-[901px]:h-[108px] min-[901px]:grid-cols-[1fr_auto_1fr] min-[901px]:pl-[15px] min-[901px]:pr-[13px]">
          <a href="#home" data-intro="left" aria-label="The Skin Talk Clinic home" className="justify-self-start">
            <Image
              src="/the-skin-talk-clinic-white.png"
              alt="The Skin Talk Clinic"
              width={739}
              height={616}
              priority
              className="block h-auto w-[68px] drop-shadow-[0_2px_10px_rgba(1,43,42,0.35)] min-[521px]:w-[88px] min-[901px]:w-[112px]"
            />
          </a>

          <nav
            data-intro="up"
            aria-label="Main navigation"
            className={`${open ? "flex" : "hidden"} absolute left-4 right-4 top-[68px] flex-col gap-[18px] rounded-[20px] border border-[#d4b06a]/35 bg-[#012b2a]/95 p-5 backdrop-blur-[10px] min-[521px]:top-[80px] min-[901px]:static min-[901px]:flex min-[901px]:h-[56px] min-[901px]:flex-row min-[901px]:items-center min-[901px]:justify-center min-[901px]:gap-4 min-[901px]:justify-self-center min-[901px]:rounded-[40px] min-[901px]:border-white/[0.22] min-[901px]:bg-white/[0.12] min-[901px]:px-[18px] min-[901px]:py-0 min-[1101px]:gap-[22px] min-[1101px]:px-6 min-[1251px]:gap-[30px] min-[1251px]:px-8`}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="group relative whitespace-nowrap text-[14px] font-semibold uppercase tracking-[0.08em] text-white no-underline transition-colors duration-200 hover:text-[#d4b06a] min-[901px]:text-[11px] min-[901px]:tracking-[0.05em] min-[1101px]:text-[12px] min-[1101px]:tracking-[0.08em] min-[1251px]:text-[13px]"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-1/2 hidden h-[1.5px] w-0 bg-[#d4b06a] transition-all duration-200 group-hover:left-0 group-hover:w-full min-[901px]:block" />
              </a>
            ))}
          </nav>

          <button
            type="button"
            data-intro="right"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="ml-auto inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-[20px] text-white min-[901px]:hidden"
          >
            {open ? "✕" : "☰"}
          </button>

          <div data-intro="right" className="hidden items-center gap-5 justify-self-end min-[901px]:flex">
            <a
              href="#appointment"
              className="whitespace-nowrap rounded-[33px] bg-[#f8f4ee] px-[18px] py-3 text-[14px] tracking-[0.4px] text-[#012b2a] no-underline transition-colors hover:bg-[#d4b06a] min-[1101px]:px-[29px] min-[1101px]:pb-4 min-[1101px]:pt-[15px] min-[1101px]:text-[18px]"
            >
              Book Your Consultation
            </a>
          </div>
        </header>

        {/* Copy */}
        <div
          id="home"
          className="flex flex-col items-start px-5 pb-8 pt-8 min-[521px]:px-[27px] min-[901px]:block min-[521px]:pt-12 min-[901px]:w-[min(850px,60%)] min-[901px]:pb-5 min-[901px]:pl-[26px] min-[901px]:pr-0 min-[901px]:pt-[68px]"
        >
          <p data-intro="left" data-reveal-delay="1" className="mb-5 inline-block rounded-[27px] border border-[#f0fffb59] px-[15px] py-[7px] text-[13px] font-medium min-[521px]:mb-6 min-[521px]:px-5 min-[521px]:text-[16px] min-[901px]:mb-[15px] min-[901px]:pb-2 min-[901px]:text-[17px]">
            Advanced Care For Every Skin Type
          </p>

          <h1 data-intro="left" data-reveal-delay="2" className="m-0 font-['Aboreto'] text-[clamp(30px,9.6vw,58px)] font-normal leading-[1.08] tracking-[-1px] min-[521px]:tracking-[-2px] min-[901px]:text-[clamp(54px,5.35vw,94px)] min-[901px]:leading-[1.02] min-[901px]:tracking-[-4px]">
            The Right Skin Treatment
            <br />
            Begins With the Right Assessment
          </h1>

          {/* Video card — mobile/tablet only, right after the title */}
          <VideoCard delay="3" className="mt-6 flex self-stretch min-[521px]:mt-7 min-[901px]:hidden" />

          <p data-intro="left" data-reveal-delay="3" className="mb-6 mt-5 max-w-[680px] text-[15px] font-medium leading-[1.65] text-white/80 min-[521px]:mb-8 min-[521px]:mt-7 min-[521px]:text-[18px] min-[901px]:mb-5 min-[901px]:mt-[17px] min-[901px]:max-w-[810px] min-[901px]:text-[17px] min-[901px]:leading-[1.45]">
            From fine lines and facial volume loss to melasma and dark spots, consult Dr. Pooja Chopra for a detailed skin
            assessment and personalised treatment plan.
          </p>

          <a
            href="#appointment"
            data-intro="up"
            data-reveal-delay="5"
            className="order-last mt-6 inline-flex items-center gap-[17px] rounded-[30px] bg-[#d4b06a] px-[23px] py-[14px] text-[15px] min-[521px]:mt-7 min-[901px]:mt-0 font-semibold text-[#012b2a] no-underline transition-colors hover:bg-white min-[521px]:py-[15px] min-[521px]:text-[16px]"
          >
            Book Your Consultation <span className="text-[21px] leading-none">→</span>
          </a>

          {/* Reviews */}
          <div data-intro="left" data-reveal-delay="4" className="flex flex-wrap items-center gap-x-3 gap-y-2 min-[521px]:gap-x-[18px] min-[901px]:mt-[22px]">
            <div className="flex items-center">
              {faces.map((src) => (
                <i
                  key={src}
                  className="-mr-3 block h-[37px] w-[37px] rounded-full border-[3px] border-white bg-cover bg-center min-[521px]:-mr-[14px] min-[521px]:h-[43px] min-[521px]:w-[43px]"
                  style={{ backgroundImage: `url("${src}")` }}
                />
              ))}
              <b className="relative z-[1] grid h-[40px] w-[40px] place-items-center rounded-full border-[3px] border-white bg-white text-[27px] font-normal text-[#131e1b] min-[521px]:h-[46px] min-[521px]:w-[46px] min-[521px]:text-[30px]">
                +
              </b>
            </div>
            <strong className="text-[34px] font-medium leading-none min-[521px]:text-[42px] min-[901px]:text-[46px]">4.9</strong>
            <div>
              <div className="text-[15px] tracking-[1px] text-[#d4b06a] min-[521px]:text-[19px] min-[521px]:tracking-[3px]">★★★★★</div>
              <small className="whitespace-nowrap text-[12px] font-semibold min-[521px]:text-[14px]">Based on 627 Reviews</small>
            </div>
          </div>
        </div>

        {/* Video card — desktop only (floating bottom-right) */}
        <VideoCard delay="4" className="hidden min-[901px]:flex" />
      </section>
    </main>
  );
}
