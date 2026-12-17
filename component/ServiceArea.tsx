import type { ReactNode } from "react";
import Image from "next/image";

type Concern = { title: string; description: string; image: string; iconImage: string; icon: ReactNode };

const iconProps = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: "h-[38px] w-[38px] sm:h-[44px] sm:w-[44px]",
};

// Hover images: add these files to /public/skin-concerns/
const concerns: Concern[] = [
  {
    title: "Fine Lines & Wrinkles",
    description: "Visible lines and deeper creases around the forehead, eyes and mouth.",
    image: "/skin-concerns/fine-lines-wrinkles.jpg",
    iconImage: "/icons/ser-icon-1.png",
    icon: (
      <svg {...iconProps}>
        <path d="M13 22c0-8 5-13 11-13s11 5 11 13c0 8-5 15-11 15s-11-7-11-15Z" />
        <path d="M18 15.5c4-1.2 8-1.2 12 0M19 18.5c3.4-.8 6.6-.8 10 0" />
        <path d="M18 24c1 .8 2.5.8 3.5 0M26.5 24c1 .8 2.5.8 3.5 0" />
        <path d="M15.5 25.5l1.5 1.2M32.5 25.5 31 26.7" />
        <path d="M20 30.5c1 1.6 2.4 2.4 4 2.4s3-.8 4-2.4" />
        <path d="M9 7v4M7 9h4M40 30v4M38 32h4" />
      </svg>
    ),
  },
  {
    title: "Sagging Skin & Laxity",
    description: "Gradual loss of skin firmness, elasticity and jawline definition.",
    image: "/skin-concerns/sagging-skin-laxity.jpg",
    iconImage: "/icons/ser-icon-2.png",
    icon: (
      <svg {...iconProps}>
        <path d="M14 20c0-7 4.5-11 10-11s10 4 10 11c0 5-1 8.5-3 11.5-2 3-4.5 5-7 5s-5-2-7-5c-2-3-3-6.5-3-11.5Z" />
        <path d="M19 22h.01M29 22h.01" />
        <path d="M21.5 29c1.6.8 3.4.8 5 0" />
        <path d="M40 14v12M37 23l3 3 3-3" />
        <path d="M8 14v12M5 23l3 3 3-3" />
      </svg>
    ),
  },
  {
    title: "Loss of Facial Volume",
    description: "Reduced fullness around the cheeks and temples, affecting facial contours.",
    image: "/skin-concerns/loss-of-facial-volume.jpg",
    iconImage: "/icons/ser-icon-3.png",
    icon: (
      <svg {...iconProps}>
        <path d="M15 18c0-6 4.5-10 10-10s10 4 10 10" />
        <path d="M17 13.5c2.5-2 5.2-2.8 8-2.8s5.5.8 8 2.8" />
        <path d="M16 18c0 7 4 12 9 12s9-5 9-12" />
        <path d="M21.5 20.5h.01M28.5 20.5h.01" />
        <path d="M23 25.5c1.2.8 2.8.8 4 0" />
        <circle cx="19" cy="24" r="1.6" />
        <circle cx="31" cy="24" r="1.6" />
        <path d="M14 42c.8-5 4.5-8.5 11-8.5s10.2 3.5 11 8.5" />
        <path d="M39 8v4M37 10h4M10 20h.01M41 24h.01" />
      </svg>
    ),
  },
  {
    title: "Melasma",
    description: "Brown or greyish facial patches associated with hormonal changes and sun exposure.",
    image: "/skin-concerns/melasma.jpg",
    iconImage: "/icons/ser-icon-4.png",
    icon: (
      <svg {...iconProps}>
        <path d="M13 24c0-8 5-13 11-13s11 5 11 13c0 8-5 15-11 15s-11-7-11-15Z" />
        <path d="M18.5 27.5c1-1.8 3-2 4-1-.5 1.8-2.5 2.6-4 1Z" />
        <path d="M25.5 26.5c1-1 3-.8 4 1-1.5 1.6-3.5.8-4-1Z" />
        <path d="M20 21h.01M28 21h.01" />
        <path d="M22 32.5c1.3.8 2.7.8 4 0" />
        <circle cx="40" cy="8" r="3" />
        <path d="M40 2.5v1M40 12.5v1M34.5 8h1M44.5 8h1" />
      </svg>
    ),
  },
  {
    title: "Dark Spots & Uneven Skin Tone",
    description: "Localised pigmentation, sun-induced dark spots and age spots.",
    image: "/skin-concerns/dark-spots-uneven-tone.jpg",
    iconImage: "/icons/ser-icon-5.png",
    icon: (
      <svg {...iconProps}>
        <circle cx="20" cy="26" r="13" />
        <circle cx="15" cy="22" r="1.6" />
        <circle cx="23" cy="20" r="1.1" />
        <circle cx="25" cy="29" r="2" />
        <circle cx="16" cy="31" r="1" />
        <circle cx="38" cy="11" r="4" />
        <path d="M38 3v2M38 17v2M30 11h2M44 11h2M32.5 5.5l1.4 1.4M42.1 15.1l1.4 1.4M32.5 16.5l1.4-1.4M42.1 6.9l1.4-1.4" />
      </svg>
    ),
  },
  {
    title: "Post-Acne Pigmentation",
    description: "Persistent dark marks and discolouration following acne or skin inflammation.",
    image: "/skin-concerns/post-acne-pigmentation.jpg",
    iconImage: "/icons/ser-icon-6.png",
    icon: (
      <svg {...iconProps}>
        <path d="M13 22c0-8 5-13 11-13s11 5 11 13c0 8-5 15-11 15s-11-7-11-15Z" />
        <path d="M13.5 19c3-1 6.5-3.5 8.5-7 2.5 3.5 7 6 12.5 7" />
        <path d="M18 23c1 1 2.5 1 3.5 0M26.5 23c1 1 2.5 1 3.5 0" />
        <path d="M22 31c1.3.8 2.7.8 4 0" />
        <circle cx="17.5" cy="28" r=".9" />
        <circle cx="30.5" cy="28" r=".9" />
        <circle cx="28.5" cy="16" r=".9" />
        <path d="M20 36.5v3.5c-4 .8-7 2.5-8 5M28 36.5v3.5c4 .8 7 2.5 8 5" />
        <path d="M9 7v4M7 9h4M40 30v4M38 32h4" />
      </svg>
    ),
  },
];

function Clover() {
  return (
    <svg
      viewBox="0 0 160 160"
      className="pointer-events-none absolute right-[-60px] top-[30px] h-[120px] w-[120px] text-[#D4B06A]/70 transition-opacity duration-500 group-hover:opacity-0 group-focus-within:opacity-0 sm:right-[-75px] sm:top-[38px] sm:h-[150px] sm:w-[150px]"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="80" cy="40" r="38" />
      <circle cx="40" cy="80" r="38" />
      <circle cx="80" cy="120" r="38" />
      <circle cx="120" cy="80" r="38" />
      <rect x="52" y="52" width="56" height="56" />
    </svg>
  );
}

function LeafOutline() {
  return (
    <svg
      viewBox="0 0 160 160"
      className="pointer-events-none absolute bottom-0 right-0 hidden h-[120px] w-[120px] text-[#D4B06A]/60 lg:block xl:h-[140px] xl:w-[140px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M150 160C140 120 112 92 72 82c16 34 44 62 78 78Z" />
      <path d="M150 160 84 92" />
      <path d="M150 160c-6-46 0-86 4-112-22 30-26 72-4 112Z" />
      <path d="M150 160 152 64" />
      <path d="M150 160c-30-28-66-40-110-34 30 22 70 34 110 34Z" />
      <path d="M150 160 58 132" />
    </svg>
  );
}

export default function ServiceArea() {
  return (
    <section
      id="skin-concerns"
      className="relative scroll-mt-20 overflow-hidden bg-white px-4 py-10 font-['Poppins'] text-[#1A1A1A] sm:px-6 sm:py-12 lg:px-10 lg:py-16 xl:px-16"
    >
      <div className="mx-auto max-w-[1272px] text-center">
        {/* Badge */}
        <span data-reveal="up" className="inline-flex items-center gap-2.5 rounded-full bg-[#F8F4EE] px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#012B2A] sm:text-[13px]">
          <span className="h-2 w-2 rounded-full bg-[#D4B06A]" aria-hidden="true" />
          Skin Concerns
        </span>

        {/* Heading */}
        <h2
          data-reveal="up"
          data-reveal-delay="1"
          className="mx-auto mt-4 max-w-[900px] font-['Aboreto'] text-[28px] leading-[1.15] text-[#1A1A1A] sm:text-[36px] md:text-[44px] lg:text-[52px] lg:leading-[1.12]"
        >
          Understand Your Skin Concerns Before Choosing a Treatment
        </h2>

      </div>

      {/* Cards — single auto-scrolling row */}
      <div data-reveal="right" data-reveal-delay="2" className="relative mt-8 overflow-hidden py-4 sm:mt-10 lg:mt-12 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
        <div className="flex w-max animate-[concern-marquee_45s_linear_infinite] hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:animate-none">
          {[...concerns, ...concerns].map(({ title, description, image, iconImage }, index) => {
            const isClone = index >= concerns.length;
            return (
            <article
              key={`${title}-${index}`}
              tabIndex={isClone ? -1 : 0}
              aria-hidden={isClone || undefined}
              className="group relative isolate mr-5 flex w-[280px] shrink-0 flex-col overflow-hidden rounded-[24px] border border-[#D4B06A]/25 bg-[#F8F4EE] p-7 text-left outline-none transition-shadow duration-500 hover:shadow-[0_16px_40px_rgba(1,43,42,0.18)] focus-visible:ring-2 focus-visible:ring-[#D4B06A] sm:mr-6 sm:w-[320px] sm:p-8 xl:mr-8 xl:w-[350px]"
            >
              {/* Hover image */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 scale-110 bg-[#012B2A] bg-cover bg-center opacity-0 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-within:scale-100 group-focus-within:opacity-100"
                style={{ backgroundImage: `url("${image}")` }}
              />
              {/* Overlay for text readability */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-t from-[#012B2A]/95 via-[#012B2A]/70 to-[#012B2A]/35 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
              />

              <Clover />

              {/* Icon */}
              <span className="relative inline-flex h-[68px] w-[68px] items-center justify-center rounded-full bg-[#012B2A] text-[#D4B06A] transition-all duration-500 group-hover:scale-95 group-hover:bg-[#D4B06A] group-hover:text-[#012B2A] group-focus-within:bg-[#D4B06A] group-focus-within:text-[#012B2A] sm:h-[76px] sm:w-[76px]">
                <Image
                  src={iconImage}
                  alt=""
                  width={44}
                  height={44}
                  className="h-[38px] w-[38px] object-contain sm:h-[44px] sm:w-[44px]"
                  style={{ filter: "invert(76%) sepia(32%) saturate(597%) hue-rotate(358deg) brightness(88%) contrast(87%)" }}
                />
              </span>

              {/* Title */}
              <h3
                className="relative mt-6 min-h-[2.5em] max-w-[280px] font-['Aboreto'] text-[20px] leading-[1.25] text-[#1A1A1A] transition-colors duration-500 group-hover:text-white group-focus-within:text-white sm:mt-7 sm:text-[22px] xl:text-[24px]"
              >
                {title}
              </h3>

              {/* Description */}
              <p className="mb-7 mt-3 max-w-[300px] text-[13px] font-medium leading-[1.7] text-[#1A1A1A]/65 transition-colors duration-500 group-hover:text-white/85 group-focus-within:text-white/85 sm:mb-9 sm:mt-4 sm:text-[14px]">
                {description}
              </p>

              {/* Button */}
              <a
                href="#appointment"
                tabIndex={isClone ? -1 : undefined}
                className="mt-auto flex h-[54px] items-center justify-between rounded-full bg-white pl-6 pr-2 text-[13px] font-medium tracking-[0.03em] text-[#012B2A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B06A] sm:h-[58px] sm:text-[14px]"
                aria-label={`Learn more about ${title}`}
              >
                Learn More
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#D4B06A] text-[#012B2A] transition-transform duration-300 group-hover:translate-x-0.5 sm:h-[42px] sm:w-[42px]">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 12h16M14 6l6 6-6 6" />
                  </svg>
                </span>
              </a>
            </article>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-[1272px] text-center">
        {/* CTA */}
        <div data-reveal="up" className="mt-8 flex justify-center sm:mt-10">
          <a
            href="#appointment"
            className="inline-flex items-center justify-between gap-3 rounded-full bg-[#012B2A] py-2.5 pl-6 pr-2.5 text-[13px] font-medium tracking-[0.03em] text-white shadow-sm transition-colors hover:bg-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4B06A] sm:text-sm"
          >
            Know Your Treatment Options
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#D4B06A] text-[20px] leading-none text-[#012B2A]">→</span>
          </a>
        </div>
      </div>

      <LeafOutline />
    </section>
  );
}
