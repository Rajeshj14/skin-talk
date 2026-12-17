import type { ReactNode } from "react";
import Image from "next/image";

type Treatment = { title: string; description: string };
type Category = { label: string; title: string; icon: ReactNode; iconImage: string; treatments: Treatment[] };

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: "h-6 w-6 sm:h-7 sm:w-7",
};

const categories: Category[] = [
  {
    label: "Category 01",
    title: "Anti-Ageing Treatments",
    iconImage: "/icons/tre-icon-1.png",
    icon: (
      <svg {...iconProps}>
        <path d="M6.5 11c0-4 2.5-6.5 5.5-6.5s5.5 2.5 5.5 6.5c0 4.5-2.5 8.5-5.5 8.5S6.5 15.5 6.5 11Z" />
        <path d="M9.5 8.5c1.6-.5 3.4-.5 5 0" />
        <path d="M10.5 15c1 .6 2 .6 3 0" />
        <path d="M20 3v3M18.5 4.5h3" />
      </svg>
    ),
    treatments: [
      {
        title: "HIFU Skin Tightening",
        description:
          "Uses focused ultrasound energy to stimulate collagen production and improve skin firmness and facial definition.",
      },
      {
        title: "Wrinkle-Relaxing Treatments",
        description:
          "Helps soften expression lines and wrinkles around the forehead and eyes while maintaining natural facial movement.",
      },
      {
        title: "Dermal Fillers",
        description: "Helps restore facial volume, soften deeper folds and enhance facial contours.",
      },
    ],
  },
  {
    label: "Category 02",
    title: "Pigmentation Treatments",
    iconImage: "/icons/tre-icon-2.png",
    icon: (
      <svg {...iconProps}>
        <circle cx="10" cy="13" r="6.5" />
        <circle cx="8" cy="11.5" r=".8" />
        <circle cx="12" cy="15" r="1" />
        <circle cx="18.5" cy="5" r="2" />
        <path d="M18.5 1.5v.5M18.5 8v.5M15 5h.5M21.5 5h.5" />
      </svg>
    ),
    treatments: [
      {
        title: "Pico Laser Treatment",
        description:
          "Uses targeted laser energy to address selected dark spots, uneven pigmentation and post-acne marks.",
      },
      {
        title: "Chemical Peels",
        description:
          "Supports skin renewal while addressing superficial pigmentation, dullness and uneven skin texture.",
      },
      {
        title: "Medical Melasma Management",
        description:
          "Combines personalised medical treatments, skincare and sun protection to manage melasma and recurring pigmentation.",
      },
    ],
  },
];

export default function TreatmentOptions() {
  return (
    <section
      id="treatments"
      className="relative scroll-mt-20 overflow-hidden bg-[#F8F4EE] px-4 py-10 font-['Poppins'] text-[#1A1A1A] sm:px-6 sm:py-12 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-[1272px]">
        {/* Header */}
        <div data-reveal="up" className="text-center">
          <p className="mb-2 text-[12px] font-semibold tracking-[0.16em] text-[#012B2A] sm:text-[13px]">
            ADVANCED TREATMENT OPTIONS
          </p>
          <h2 className="mx-auto max-w-[880px] font-['Aboreto'] text-[28px] leading-[1.15] text-[#1A1A1A] sm:text-[36px] md:text-[44px] lg:text-[52px] lg:leading-[1.12]">
            Explore Targeted Treatments for Your Skin Concerns
          </h2>
        </div>

        {/* Categories */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 lg:mt-12 lg:grid-cols-2 lg:gap-8">
          {categories.map(({ label, title, iconImage, treatments }, ci) => (
            <article
              key={title}
              data-reveal={ci % 2 === 0 ? "left" : "right"}
              data-reveal-delay="1"
              className="flex flex-col overflow-hidden rounded-[24px] border border-[#D4B06A]/25 bg-white shadow-[0_2px_12px_rgba(1,43,42,0.05)]"
            >
              {/* Category header */}
              <header className="relative flex items-center justify-between gap-4 overflow-hidden bg-[#012B2A] px-6 py-6 sm:px-8 sm:py-7">
                <svg
                  viewBox="0 0 160 160"
                  className="pointer-events-none absolute -right-14 -top-10 h-[150px] w-[150px] text-[#D4B06A]/10"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <circle cx="80" cy="40" r="38" />
                  <circle cx="40" cy="80" r="38" />
                  <circle cx="80" cy="120" r="38" />
                  <circle cx="120" cy="80" r="38" />
                  <rect x="52" y="52" width="56" height="56" />
                </svg>
                <div className="relative">
                  <span className="block text-[11px] font-semibold tracking-[0.18em] text-[#D4B06A] uppercase sm:text-[12px]">
                    {label}
                  </span>
                  <h3 className="mt-1.5 font-['Aboreto'] text-[21px] leading-[1.2] text-white sm:text-[26px]">{title}</h3>
                </div>
                <span className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D4B06A] text-[#012B2A] sm:h-14 sm:w-14">
                  <Image
                    src={iconImage}
                    alt=""
                    width={32}
                    height={32}
                    className="h-6 w-6 object-contain sm:h-7 sm:w-7"
                    style={{ filter: "invert(12%) sepia(21%) saturate(2379%) hue-rotate(130deg) brightness(91%) contrast(101%)" }}
                  />
                </span>
              </header>

              {/* Treatments */}
              <ul className="divide-y divide-[#D4B06A]/25">
                {treatments.map(({ title: name, description }, i) => (
                  <li
                    key={name}
                    className="group flex gap-4 px-6 py-6 transition-colors duration-300 hover:bg-[#F8F4EE]/70 sm:gap-6 sm:px-8 sm:py-7"
                  >
                    <span className="w-9 shrink-0 font-['Aboreto'] text-[22px] leading-none text-[#D4B06A] sm:w-11 sm:text-[26px]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-['Aboreto'] text-[17px] leading-[1.3] text-[#1A1A1A] transition-colors duration-300 group-hover:text-[#012B2A] sm:text-[20px]">
                        {name}
                      </h4>
                      <p className="mt-2 text-[13px] font-medium leading-[1.7] text-[#1A1A1A]/65 sm:text-[14px]">
                        {description}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="hidden h-9 w-9 shrink-0 items-center justify-center self-center rounded-full border border-[#D4B06A]/50 text-[#012B2A] transition-all duration-300 group-hover:translate-x-0.5 group-hover:border-[#D4B06A] group-hover:bg-[#D4B06A] sm:inline-flex"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 12h16M14 6l6 6-6 6" />
                      </svg>
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div data-reveal="up" className="mt-10 flex justify-center sm:mt-12">
          <a
            href="#appointment"
            className="inline-flex items-center justify-between gap-3 rounded-full bg-[#012B2A] py-2.5 pl-6 pr-2.5 text-[13px] font-medium tracking-[0.03em] text-white shadow-sm transition-colors hover:bg-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4B06A] sm:text-sm"
          >
            Explore Treatment Options
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#D4B06A] text-[20px] leading-none text-[#012B2A]">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
