// Web-optimised copy of /public/doctor-1.png
const MAIN_IMAGE = "/expert-care/doctor-1.jpg";

// Icons are transparent PNGs, recoloured to the section green via CSS mask.
type Feature = { step: string; title: string; description: string; image: string };

const leftFeatures: Feature[] = [
  {
    step: "Step 1",
    title: "Dermatologist Consultation",
    description: "Understand your skin concerns, medical history and treatment expectations.",
    image: "/icons/one-icon-1.png",
  },
  {
    step: "Step 2",
    title: "Detailed Skin Assessment",
    description: "Evaluate skin type, pigmentation patterns and visible signs of ageing.",
    image: "/icons/one-icon-2.png",
  },
];

const rightFeatures: Feature[] = [
  {
    step: "Step 3",
    title: "Personalised Treatment Plan",
    description: "Recommend suitable treatments based on individual skin requirements.",
    image: "/icons/one-icon-3.png",
  },
  {
    step: "Step 4",
    title: "Treatment & Follow-Up",
    description: "Provide treatment, aftercare guidance and monitor skin response.",
    image: "/icons/one-icon-4.png",
  },
];

function FeatureItem({ feature, align }: { feature: Feature; align: "left" | "right" }) {
  const isLeft = align === "left";
  return (
    <div
      className={`flex items-start gap-4 sm:gap-5 ${
        isLeft ? "lg:flex-row-reverse lg:text-right" : "lg:text-left"
      }`}
    >
      <span className="group/icon inline-flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white shadow-[0_2px_10px_rgba(29,74,64,0.06)] ring-1 ring-[#1D4A40]/5 transition-colors duration-300 hover:bg-[#1D4A40] sm:h-[60px] sm:w-[60px]">
        <span
          aria-hidden="true"
          className="h-[28px] w-[28px] bg-[#1D4A40] transition-colors duration-300 group-hover/icon:bg-white sm:h-[32px] sm:w-[32px]"
          style={{
            WebkitMaskImage: `url("${feature.image}")`,
            maskImage: `url("${feature.image}")`,
            WebkitMaskSize: "contain",
            maskSize: "contain",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskPosition: "center",
          }}
        />
      </span>
      <div className="min-w-0 flex-1">
        <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1D4A40]/70 sm:text-[11px]">
          {feature.step}
        </span>
        <h3 className="font-['Aboreto'] text-[16px] leading-[1.25] text-[#1A3A33] sm:text-[17px] xl:text-[19px]">
          {feature.title}
        </h3>
        <p
          className={`mt-1.5 max-w-[300px] text-[12px] font-medium leading-[1.65] text-[#7D757A] sm:text-[13px] ${
            isLeft ? "lg:ml-auto" : ""
          }`}
        >
          {feature.description}
        </p>
      </div>
    </div>
  );
}

function FeatureColumn({ features, align }: { features: Feature[]; align: "left" | "right" }) {
  return (
    <div className="flex flex-col">
      <FeatureItem feature={features[0]} align={align} />
      <hr className="my-5 border-0 border-t border-[#E3D8DC] sm:my-6 xl:my-7" />
      <FeatureItem feature={features[1]} align={align} />
    </div>
  );
}

function TulipImage() {
  return (
    <div className="relative mx-auto w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[330px]">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="expert-care-tulip" clipPathUnits="objectBoundingBox">
            <path d="M0.06,0 L0.94,0 C0.973,0 1,0.026 1,0.058 L1,0.52 C1,0.785 0.776,1 0.5,1 C0.224,1 0,0.785 0,0.52 L0,0.058 C0,0.026 0.027,0 0.06,0 Z" />
          </clipPath>
        </defs>
      </svg>

      <div
        role="img"
        aria-label="Dr. Pooja Chopra performing a personalised skin treatment"
        className="aspect-[512/535] w-full bg-[#D9CFC9] bg-no-repeat"
        style={{
          backgroundImage: `url("${MAIN_IMAGE}")`,
          backgroundSize: "cover",
          backgroundPosition: "50% 22%",
          clipPath: "url(#expert-care-tulip)",
        }}
      />
    </div>
  );
}

function CornerDecoration() {
  return (
    <svg
      viewBox="0 0 60 140"
      className="pointer-events-none absolute right-0 top-[60px] hidden h-[110px] w-[48px] text-[#CFC4C8] xl:block"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <path d="M60 10C44 8 30 16 30 30s14 22 30 20" />
      <path d="M60 50C46 50 36 58 36 70s10 20 24 20" />
      <path d="M60 90c-12 0-20 8-20 18s8 18 20 18" />
    </svg>
  );
}

export default function ExpertCare() {
  return (
    <section
      id="expert-care"
      className={`relative scroll-mt-20 font-['Poppins'] overflow-hidden bg-[#F6EFF1] px-4 py-8 sm:px-6 sm:py-9 lg:px-10 lg:py-8`}
    >
      <CornerDecoration />

      <div className="mx-auto max-w-[1100px]">
        {/* Header */}
        <div data-reveal="up" className="text-center">
          <span className="inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A1A1A] sm:text-[12px]">
            <span className="h-2 w-2 rounded-full bg-[#1A1A1A]" aria-hidden="true" />
            Personalised Treatment Journey
          </span>
          <h2
            className="mx-auto mt-3 max-w-[860px] font-['Aboreto'] text-[24px] leading-[1.18] text-[#1D4A40] sm:text-[30px] md:text-[34px] lg:text-[38px] xl:text-[42px]"
          >
            Our 4-Step Approach to Dermat-Led Skin Treatments
          </h2>
        </div>

        {/* Body */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 sm:mt-10 md:grid-cols-2 md:gap-x-8 lg:mt-9 lg:grid-cols-[1fr_minmax(0,290px)_1fr] lg:gap-x-8 xl:grid-cols-[1fr_minmax(0,330px)_1fr] xl:gap-x-10">
          {/* Image: top on mobile/tablet, centre on desktop */}
          <div data-reveal="zoom" className="md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
            <TulipImage />
          </div>

          <div data-reveal="left" data-reveal-delay="1" className="lg:col-start-1 lg:row-start-1">
            <FeatureColumn features={leftFeatures} align="left" />
          </div>

          <div data-reveal="right" data-reveal-delay="1" className="lg:col-start-3 lg:row-start-1">
            <FeatureColumn features={rightFeatures} align="right" />
          </div>
        </div>

        {/* CTA */}
        <div data-reveal="up" className="mt-8 flex justify-center sm:mt-9">
          <a
            href="#appointment"
            className="inline-flex items-center justify-between gap-3 rounded-full bg-[#1D4A40] py-2 pl-6 pr-2 text-[13px] font-medium tracking-[0.03em] text-white shadow-sm transition-colors hover:bg-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4A40] sm:text-sm"
          >
            Know More About Our Treatment Process
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[20px] leading-none text-[#1D4A40]">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
