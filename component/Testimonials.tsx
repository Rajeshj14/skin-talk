"use client";

import { useState } from "react";

// Image: add this file to /public/testimonials/
const MAIN_IMAGE = "/IMG_2143.png";

const faqs = [
  {
    q: "How do I know which treatment is suitable for my skin?",
    a: "A dermatologist assesses your skin type, medical history and specific concerns before recommending suitable treatment options.",
  },
  {
    q: "What is the right age to start anti-ageing treatments?",
    a: "There is no fixed age. Treatment recommendations depend on visible skin changes, individual concerns and clinical assessment.",
  },
  {
    q: "Can anti-ageing and pigmentation treatments be combined?",
    a: "Yes, selected treatments can be combined based on skin condition, sensitivity and individual treatment requirements.",
  },
  {
    q: "How many treatment sessions are required?",
    a: "The number of sessions varies depending on the skin concern, recommended procedure and individual treatment response.",
  },
  {
    q: "Are laser pigmentation treatments suitable for Indian skin?",
    a: "Selected laser treatments may be suitable for Indian skin, depending on skin tone, pigmentation type and dermatologist assessment.",
  },
  {
    q: "Is there any downtime after treatment?",
    a: "Downtime varies depending on the procedure. Some treatments may cause temporary redness, swelling, sensitivity or mild peeling.",
  },
  {
    q: "Can pigmentation return after treatment?",
    a: "Yes, pigmentation may recur due to hormonal changes, sun exposure and other factors. Appropriate skincare and sun protection can support ongoing management.",
  },
];

function LeafOutline() {
  return (
    <svg
      viewBox="0 0 200 220"
      className="pointer-events-none absolute bottom-0 right-0 h-[160px] w-[150px] text-white/20 sm:h-[200px] sm:w-[180px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M110 220c-6-40 6-86 40-122 14 40 4 88-40 122Z" />
      <path d="M110 220c10-40 22-80 40-122" />
      <path d="M110 220c26-26 60-40 96-38-14 30-50 46-96 38Z" />
      <path d="M110 220c30-12 62-24 96-38" />
      <path d="M110 220c-24-28-36-64-30-100 30 18 40 58 30 100Z" />
      <path d="M110 220c-10-34-20-68-30-100" />
      <path d="M150 98c10-22 28-38 50-42-4 26-22 40-50 42Z" />
      <circle cx="66" cy="94" r="4" />
      <path d="M66 98v122" />
    </svg>
  );
}

export default function Testimonials() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative scroll-mt-20 overflow-hidden bg-[#24544D] px-4 py-10 font-['Poppins'] text-white sm:px-6 sm:py-12 lg:px-10 lg:py-14 xl:px-16"
    >
      <LeafOutline />

      <div className="relative mx-auto grid max-w-[1272px] grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:items-stretch lg:gap-x-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,540px)] xl:gap-x-16">
        {/* LEFT — FAQ (stretches to the image height so top & bottom line up) */}
        <div data-reveal="left" className="flex min-w-0 flex-col">
          <span className="inline-flex w-fit items-center gap-2.5 rounded-full bg-white/20 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white sm:text-[12px]">
            <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
            Frequently Asked Questions
          </span>

          <h2 className="mt-4 max-w-[640px] font-['Aboreto'] text-[26px] leading-[1.18] text-white sm:text-[32px] lg:text-[36px] xl:text-[40px]">
            Your Skin Treatment Questions, Answered
          </h2>

          {/* Accordion */}
          <div className="mt-6 border-t border-white/15 sm:mt-8 lg:my-auto lg:py-6">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className="border-b border-white/15">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                    id={`faq-question-${i}`}
                    className="flex w-full items-center gap-3 py-3.5 text-left sm:gap-4"
                  >
                    <span className="w-6 shrink-0 font-['Aboreto'] text-[13px] text-white/50 sm:w-7 sm:text-[14px]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`flex-1 text-[13px] font-medium leading-[1.45] transition-colors sm:text-[14px] ${isOpen ? "text-white" : "text-white/85"}`}>
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen ? "rotate-45 border-white bg-white text-[#24544D]" : "border-white/40 text-white"
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  <div
                    id={`faq-answer-${i}`}
                    role="region"
                    aria-labelledby={`faq-question-${i}`}
                    className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-4 pl-9 pr-10 text-[12px] font-medium leading-[1.7] text-white/65 sm:pl-11 sm:text-[13px]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-7 lg:mt-0">
            <a
              href="#appointment"
              className="inline-flex items-center justify-between gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-[13px] font-medium tracking-[0.03em] text-[#24544D] shadow-sm transition-colors hover:bg-[#F3ECEE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-sm"
            >
              Have More Questions? Visit Us
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#24544D] text-[20px] leading-none text-white">→</span>
            </a>
          </div>
        </div>

        {/* RIGHT — image card (fills the row height on desktop) */}
        <div data-reveal="right" data-reveal-delay="1" className="mx-auto w-full max-w-[520px] lg:max-w-none">
          <div
            role="img"
            aria-label="Skin specialist performing a facial treatment"
            className="aspect-[4/5] w-full rounded-[28px] bg-[#E8E4E0] bg-cover bg-center lg:aspect-auto lg:h-full lg:min-h-[560px] sm:rounded-[32px]"
            style={{ backgroundImage: `url("${MAIN_IMAGE}")` }}
          />
        </div>

      </div>
    </section>
  );
}
