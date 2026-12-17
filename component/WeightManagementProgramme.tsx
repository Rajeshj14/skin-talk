"use client";

import { useState } from "react";

// Images: add these files to /public/technology/
const technologies = [
  {
    id: "discovery-pico",
    number: "01",
    name: "Discovery Pico",
    description:
      "Uses advanced laser technology to target excess pigmentation, with settings tailored to individual skin characteristics.",
    applications: ["Dark spots", "Post-acne pigmentation", "Uneven skin tone"],
    image: "/IMG_0430.png",
  },
  {
    id: "youlaser-mt",
    number: "02",
    name: "YouLaser MT",
    description:
      "Combines dual-wavelength laser technology to support skin renewal and address visible signs of ageing.",
    applications: ["Fine lines", "Uneven skin texture", "Skin rejuvenation"],
    image: "/IMG_0567.png",
  },
  {
    id: "hifu",
    number: "03",
    name: "HIFU Technology",
    description: "Uses focused ultrasound energy to stimulate collagen production and improve skin firmness.",
    applications: ["Sagging skin", "Reduced skin firmness", "Loss of jawline definition"],
    image: "/icons/HIFU-Technology.webp",
  },
];

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === "left" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
    </svg>
  );
}

export default function AdvancedTechnology() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = technologies[activeIndex];

  const goPrev = () => setActiveIndex((i) => Math.max(0, i - 1));
  const goNext = () => setActiveIndex((i) => Math.min(technologies.length - 1, i + 1));

  return (
    <section
      id="advanced-technology"
      className="scroll-mt-20 bg-white px-4 py-10 font-['Poppins'] text-[#1A1A1A] sm:px-6 sm:py-12 lg:px-10 lg:py-16"
    >
      <style>{`
        @keyframes techFade {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .tech-fade { animation: techFade 0.4s ease forwards; }
        .tech-tabs::-webkit-scrollbar { display: none; }
        @media (prefers-reduced-motion: reduce) { .tech-fade { animation: none; } }
      `}</style>

      <div className="mx-auto max-w-[1100px]">
        {/* Header */}
        <div data-reveal="up" className="mb-8 text-center sm:mb-10">
          <p className="mb-2 text-[12px] font-semibold tracking-[0.16em] text-[#012B2A] sm:text-[13px]">ADVANCED TECHNOLOGY</p>
          <h2 className="mx-auto max-w-[860px] font-['Aboreto'] text-[28px] leading-[1.15] text-[#1A1A1A] sm:text-[36px] md:text-[44px] lg:text-[52px] lg:leading-[1.12]">
            Advanced Laser Solutions for Individual Skin Needs
          </h2>
        </div>

        {/* Tabs */}
        <div data-reveal="left" data-reveal-delay="1" className="mb-6 flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            disabled={activeIndex === 0}
            aria-label="Previous technology"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4B06A]/60 bg-white text-[#012B2A] transition-colors hover:bg-[#D4B06A]/15 disabled:cursor-default disabled:opacity-30 sm:hidden"
          >
            <Arrow dir="left" />
          </button>

          <div role="tablist" aria-label="Laser technologies" className="tech-tabs flex flex-1 gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:gap-3">
            {technologies.map((tech, i) => {
              const isActive = i === activeIndex;
              return (
                <button
                  key={tech.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="tech-panel"
                  onClick={() => setActiveIndex(i)}
                  className={`min-w-[160px] flex-1 rounded-xl border px-4 py-3 text-left transition-all duration-200 sm:min-w-0 sm:px-5 sm:py-4 ${
                    isActive
                      ? "border-[#012B2A] bg-[#012B2A] shadow-[0_4px_14px_rgba(1,43,42,0.18)]"
                      : "border-[#D4B06A]/30 bg-[#F8F4EE] hover:border-[#D4B06A]"
                  }`}
                >
                  <span className={`mb-1 block font-['Aboreto'] text-[15px] leading-none sm:text-[17px] ${isActive ? "text-[#D4B06A]" : "text-[#D4B06A]"}`}>
                    {tech.number}
                  </span>
                  <span className={`block whitespace-nowrap text-[13px] font-semibold leading-tight sm:text-[14px] ${isActive ? "text-white" : "text-[#1A1A1A]"}`}>
                    {tech.name}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={activeIndex === technologies.length - 1}
            aria-label="Next technology"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4B06A]/60 bg-white text-[#012B2A] transition-colors hover:bg-[#D4B06A]/15 disabled:cursor-default disabled:opacity-30 sm:hidden"
          >
            <Arrow dir="right" />
          </button>
        </div>

        {/* Panel (wrapper animates on scroll; the keyed panel keeps its own tab-switch fade) */}
        <div data-reveal="right" data-reveal-delay="2">
        <div id="tech-panel" role="tabpanel" key={current.id} className="tech-fade grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* LEFT — Image */}
          <div className="relative min-h-[220px] overflow-hidden rounded-[18px] bg-[#012B2A] sm:min-h-[280px] lg:min-h-[380px]">
            <div
              role="img"
              aria-label={`${current.name} laser technology`}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url("${current.image}")` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#012B2A]/70 via-[#012B2A]/10 to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-[#012B2A]/60 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm sm:text-[11px]">
              {current.name}
            </span>
          </div>

          {/* RIGHT — Content */}
          <div className="flex flex-col">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-['Aboreto'] text-[18px] leading-none text-[#D4B06A]">{current.number}</span>
              <span className="h-px flex-1 bg-gradient-to-r from-[#D4B06A]/60 to-transparent" />
            </div>

            <h3 className="mb-3 font-['Aboreto'] text-[22px] leading-[1.2] text-[#1A1A1A] sm:text-[26px] lg:text-[30px]">
              {current.name}
            </h3>

            <p className="mb-5 text-[13px] font-medium leading-[1.7] text-[#1A1A1A]/65 sm:text-[14px]">{current.description}</p>

            <div className="rounded-2xl border border-[#D4B06A]/25 bg-[#F8F4EE] p-5">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#012B2A] sm:text-[12px]">
                Treatment Applications
              </p>
              <ul className="flex flex-col gap-2.5">
                {current.applications.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[13px] font-medium text-[#1A1A1A]/80 sm:text-[14px]">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#012B2A] text-[#D4B06A]" aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m5 12 5 5 9-10" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex justify-center lg:mt-auto lg:justify-start lg:pt-6">
              <a
                href="#appointment"
                className="inline-flex items-center justify-between gap-3 rounded-full bg-[#012B2A] py-2.5 pl-6 pr-2.5 text-[13px] font-medium tracking-[0.03em] text-white shadow-sm transition-colors hover:bg-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4B06A] sm:text-sm"
              >
                Explore Suitable Treatment Options
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#D4B06A] text-[20px] leading-none text-[#012B2A]">→</span>
              </a>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
