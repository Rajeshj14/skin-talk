// Where the "Connect With Our Team" button goes — replace with the clinic's phone
// (e.g. "tel:+91XXXXXXXXXX") or WhatsApp link (e.g. "https://wa.me/91XXXXXXXXXX").
const CONTACT_HREF = "#appointment";

function Clover({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} fill="currentColor" aria-hidden="true">
      <circle cx="80" cy="40" r="38" />
      <circle cx="40" cy="80" r="38" />
      <circle cx="80" cy="120" r="38" />
      <circle cx="120" cy="80" r="38" />
      <rect x="52" y="52" width="56" height="56" />
    </svg>
  );
}

export default function FinalCta() {
  return (
    <section
      id="appointment"
      className="scroll-mt-20 bg-[#F8F4EE] px-4 py-10 font-['Poppins'] sm:px-6 sm:py-12 lg:px-10 lg:py-16"
    >
      <div data-reveal="zoom" className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[24px] bg-[#012B2A] px-5 py-12 text-center sm:rounded-[32px] sm:px-10 sm:py-14 lg:px-16 lg:py-[72px]">
        {/* Decorations */}
        <Clover className="pointer-events-none absolute -left-16 -top-16 h-[160px] w-[160px] text-[#D4B06A]/10 sm:h-[200px] sm:w-[200px]" />
        <Clover className="pointer-events-none absolute -bottom-20 -right-16 h-[180px] w-[180px] text-[#D4B06A]/10 sm:h-[240px] sm:w-[240px]" />
        <span aria-hidden="true" className="pointer-events-none absolute right-[8%] top-8 hidden h-20 w-20 rounded-full border-[14px] border-[#D4B06A]/25 md:block" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-10 left-[7%] hidden h-14 w-14 rotate-45 rounded-[14px] border border-[#D4B06A]/40 md:block" />

        <div className="relative mx-auto max-w-[780px]">
          {/* Ornament */}
          <div className="mb-5 flex items-center justify-center gap-3 sm:mb-6" aria-hidden="true">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#D4B06A] sm:w-14" />
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#D4B06A]" fill="currentColor">
              <path d="M12 2c.6 4.6 2.8 7.4 7.5 8-4.7.6-6.9 3.4-7.5 8-.6-4.6-2.8-7.4-7.5-8C9.2 9.4 11.4 6.6 12 2Z" />
            </svg>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#D4B06A] sm:w-14" />
          </div>

          <h2 data-reveal="left" data-reveal-delay="1" className="font-['Aboreto'] text-[26px] leading-[1.18] text-white sm:text-[34px] md:text-[40px] lg:text-[46px] lg:leading-[1.12]">
            Take a More Informed Approach to Skin Care
          </h2>

          <p data-reveal="right" data-reveal-delay="2" className="mx-auto mt-4 max-w-[620px] text-[13px] font-medium leading-[1.75] text-white/70 sm:mt-5 sm:text-[15px]">
            Explore personalised anti-ageing and pigmentation treatment options with{" "}
            <span className="text-[#D4B06A]">Dr. Pooja Chopra</span> at The SkinTalk Clinic, Andheri West.
          </p>

          <div data-reveal="up" data-reveal-delay="3" className="mt-8 flex justify-center sm:mt-10">
            <a
              href={CONTACT_HREF}
              className="group inline-flex items-center justify-between gap-3 rounded-full bg-[#D4B06A] py-2.5 pl-6 pr-2.5 text-[13px] font-semibold tracking-[0.03em] text-[#012B2A] shadow-[0_8px_24px_rgba(212,176,106,0.25)] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4B06A] sm:text-sm"
            >
              Connect With Our Team
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#012B2A] text-[20px] leading-none text-[#D4B06A] transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
