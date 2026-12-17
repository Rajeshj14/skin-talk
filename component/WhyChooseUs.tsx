import type { ReactNode } from "react";

type Feature = { value?: string; title: string; icon?: ReactNode; image?: string };

const features: Feature[] = [
  {
    value: "4.9 ★",
    title: "Google Ratings",
    icon: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />,
  },
  {
    value: "19+",
    title: "Years of Clinical Experience",
    image: "/icons/skin-icons-1.png",
  },
  {
    title: "Dermatologist-Led Care",
    image: "/icons/skin-icons-2.png",
  },
  {
    title: "Detailed Skin Assessment",
    image: "/icons/skin-icons-3.png",
  },
  {
    title: "Advanced Laser Technologies",
    image: "/icons/skin-icons-4.png",
  },
  {
    title: "Personalised Treatment Plans",
    image: "/icons/skin-icons-5.png",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="scroll-mt-20 bg-[#F8F4EE] px-4 py-10 text-[#1A1A1A] sm:px-6 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-[1272px] text-center">
        <p data-reveal="up" className="mb-2 font-['Poppins'] text-[12px] font-semibold tracking-[0.16em] text-[#012B2A] sm:text-[13px]">WHY CHOOSE US</p>
        <h2 data-reveal="up" data-reveal-delay="1" className="mx-auto mb-8 max-w-[760px] font-['Aboreto'] text-[28px] leading-[1.15] text-[#1A1A1A] sm:mb-10 sm:text-[36px] md:text-[44px] lg:mb-12 lg:text-[52px] lg:leading-[1.12]">
          Why Choose The SkinTalk Clinic?
        </h2>

        <div className="mx-auto flex max-w-[1100px] flex-wrap items-start justify-center gap-x-8 gap-y-8 sm:gap-x-6">
          {features.map(({ value, title, icon, image }, i) => (
            <div
              key={title}
              data-reveal={i % 2 === 0 ? "left" : "right"}
              data-reveal-delay={String((i % 3) + 1)}
              className="flex w-full items-center gap-4 sm:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-1.5rem)]">
              {image ? (
                <span
                  aria-hidden="true"
                  className="h-10 w-10 shrink-0 bg-[#D4B06A] sm:h-11 sm:w-11"
                  style={{
                    WebkitMaskImage: `url("${image}")`,
                    maskImage: `url("${image}")`,
                    WebkitMaskSize: "contain",
                    maskSize: "contain",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    maskPosition: "center",
                  }}
                />
              ) : (
                <svg viewBox="0 0 24 24" className="h-10 w-10 shrink-0 text-[#D4B06A] sm:h-11 sm:w-11" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {icon}
                </svg>
              )}
              <div className="text-left">
                {value && <span className="block font-['Aboreto'] text-[29px] leading-none text-[#1A1A1A] sm:text-[35px]">{value}</span>}
                <p className={`${value ? "mt-1.5" : ""} font-['Poppins'] text-[13px] font-medium leading-[1.45] text-[#1A1A1A]/65 sm:text-[14px]`}>{title}</p>
              </div>
            </div>
          ))}
        </div>

        <div data-reveal="up" className="mt-10 flex justify-center sm:mt-12">
          <a href="#appointment" className="inline-flex items-center justify-between gap-3 rounded-full bg-[#012B2A] py-2.5 pl-6 pr-2.5 font-['Poppins'] text-[13px] font-medium tracking-[0.03em] text-white shadow-sm transition-colors hover:bg-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4B06A] sm:w-auto sm:text-sm">
            Learn More About SkinTalk
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#D4B06A] text-[20px] leading-none text-[#012B2A]">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
