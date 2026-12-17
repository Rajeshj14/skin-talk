// Web-optimised copy of /public/IMG_1015.png (original is 9.4 MB)
const DOCTOR_IMAGE = "/about/dr-pooja-chopra.jpg";

export default function DoctorSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 overflow-hidden bg-white px-4 pb-10 pt-10 font-['Poppins'] text-[#1A1A1A] sm:px-6 sm:py-12 lg:px-10 lg:py-16"
    >
      {/* Decorative shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-40 h-[31rem] w-[31rem] rounded-full border-[36px] border-[#D4B06A]/20" />
      <div aria-hidden="true" className="pointer-events-none absolute left-[9%] top-20 h-24 w-24 rotate-45 rounded-[24px] border border-[#012B2A]/15" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-32 hidden h-[32rem] w-[32rem] rounded-full bg-[#012B2A] md:block" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-14 right-[10%] hidden h-32 w-32 rounded-full border-[22px] border-[#D4B06A]/50 md:block" />

      <div className="relative mx-auto grid max-w-[1180px] grid-cols-[minmax(0,1fr)] items-center gap-y-7 lg:grid-cols-[0.82fr_1.18fr] lg:gap-x-16 lg:gap-y-0">
        {/* Image — arch */}
        <div data-reveal="left" className="group relative order-3 mx-auto mt-2 h-[400px] w-full max-w-[400px] sm:h-[480px] lg:order-none lg:mt-0 lg:h-[540px] lg:max-w-none">
          <div className="absolute inset-x-[3%] bottom-0 top-[3%] rounded-t-[999px] border-2 border-[#D4B06A] transition-all duration-500 group-hover:inset-x-[1%] group-hover:top-[1%]" />
          <div className="absolute inset-x-[8%] bottom-0 top-[8%] overflow-hidden rounded-t-[999px] bg-[#F8F4EE]">
            <div className="relative h-full w-full origin-bottom transition-transform duration-700 ease-out group-hover:scale-105">
              {/* soft blurred fill behind the arch top */}
              <div
                aria-hidden="true"
                className="absolute inset-0 scale-110 bg-cover bg-top blur-md"
                style={{ backgroundImage: `url("${DOCTOR_IMAGE}")` }}
              />
              {/* photo, moved down so the doctor's head sits clear of the round arch top */}
              <div
                role="img"
                aria-label="Dr. Pooja Chopra, Dermatologist at The SkinTalk Clinic"
                className="absolute inset-x-0 bottom-0 top-[12%] bg-no-repeat"
                style={{
                  backgroundImage: `url("${DOCTOR_IMAGE}")`,
                  backgroundSize: "100% auto",
                  backgroundPosition: "center top",
                  WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 14px)",
                  maskImage: "linear-gradient(to bottom, transparent 0, #000 14px)",
                }}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#012B2A]/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-6 flex translate-y-3 justify-center opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <span className="rounded-full bg-white/95 px-4 py-2 text-center text-[12px] font-semibold text-[#012B2A] shadow-sm sm:text-[13px]">
                Dr. Pooja Chopra
                <span className="block text-[11px] font-medium text-[#1A1A1A]/60">MBBS, MD – Dermatology &amp; Venereology</span>
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="min-w-0 max-lg:contents lg:flex lg:flex-col lg:items-start">
          <div data-reveal="right" className="order-1 inline-flex w-fit items-center gap-2 justify-self-start rounded-full border border-[#D4B06A]/60 bg-white py-1.5 pl-1.5 pr-4 text-[11px] font-semibold uppercase leading-none tracking-[0.14em] text-[#012B2A] sm:text-[12px] lg:order-none">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[#012B2A] text-[#D4B06A]">
              <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden="true"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3Z" /></svg>
            </span>
            About the Clinic &amp; Dermat
          </div>

          <h2 data-reveal="right" data-reveal-delay="1" className="order-2 mt-0 max-w-[680px] break-words font-['Aboreto'] text-[22px] min-[400px]:text-[26px] leading-[1.18] text-[#1A1A1A] sm:text-[32px] lg:order-none lg:mt-5 lg:text-[38px] xl:text-[42px]">
            The SkinTalk Clinic – Expertise in Personalised Dermatology
          </h2>

          <div data-reveal="right" data-reveal-delay="2" className="group/card order-4 mt-0 w-full max-w-[680px] rounded-[22px] border border-[#D4B06A]/40 bg-[#F8F4EE] p-4 transition-all min-[400px]:p-5 duration-500 hover:border-[#D4B06A] hover:shadow-[0_14px_36px_rgba(1,43,42,0.1)] sm:p-7 lg:order-none lg:mt-7">
            <div className="space-y-4 text-[13px] font-medium leading-[1.8] text-[#1A1A1A]/65 sm:text-[14px]">
              <p>
                Established in <strong className="font-semibold text-[#012B2A]">2012</strong>, The SkinTalk Clinic in{" "}
                <strong className="font-semibold text-[#012B2A]">Andheri West, Mumbai</strong>, provides medical and aesthetic dermatology care, focusing on individual skin concerns through detailed assessments and personalised treatment plans.
              </p>
              <p>
                Led by <strong className="font-semibold text-[#012B2A]">Dr. Pooja Chopra</strong>{" "}
                <span className="text-[#1A1A1A]/80 sm:whitespace-nowrap">[MBBS, MD – Dermatology &amp; Venereology]</span>, who brings over{" "}
                <strong className="font-semibold text-[#012B2A]">19 years of clinical experience</strong>, the clinic specialises in pigmentation management, anti-ageing treatments, advanced laser procedures and non-surgical facial rejuvenation.
              </p>
              <p>
                The clinic&apos;s approach prioritises understanding each patient&apos;s skin condition, identifying contributing factors and recommending medically appropriate treatments based on individual requirements.
              </p>
            </div>

            <a
              href="#appointment"
              className="mt-7 inline-flex max-w-full items-center justify-between gap-3 rounded-full bg-[#012B2A] py-2.5 pl-5 pr-2.5 text-left text-[13px] sm:pl-6 font-medium tracking-[0.03em] text-white shadow-sm transition-colors hover:bg-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4B06A] sm:mt-8 sm:text-sm"
            >
              Know More About The SkinTalk Clinic
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D4B06A] text-[20px] leading-none text-[#012B2A] transition-transform duration-300 group-hover/card:translate-x-0.5">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
