import Image from "next/image";
import Link from "next/link";

const PHONE_DISPLAY = "+91 86553 88917";
const PHONE_LINK = "tel:+918655388917";
const EMAIL = "theskintalkclinic1@gmail.com";
const ADDRESS_LINES = [
  "4th Floor, Samartha Aishwarya, 418,",
  "Above Marks and Spencer, Opposite Highland Park,",
  "Andheri West, Mumbai, Maharashtra 400053",
];
const ADDRESS_QUERY = encodeURIComponent(
  "The SkinTalk Clinic, 4th Floor, Samartha Aishwarya, 418, above Marks and Spencer, opposite Highland Park, Andheri West, Mumbai, Maharashtra 400053",
);
const MAP_EMBED = `https://www.google.com/maps?q=${ADDRESS_QUERY}&output=embed`;
const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${ADDRESS_QUERY}`;

const quickLinks = [
  { label: "Why Choose Us", href: "#why-choose-us" },
  { label: "Skin Concerns", href: "#skin-concerns" },
  { label: "Treatments", href: "#treatments" },
  { label: "Technology", href: "#advanced-technology" },
  { label: "About the Clinic", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

function IconCircle({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D4B06A]/15 text-[#D4B06A] ring-1 ring-[#D4B06A]/30">
      {children}
    </span>
  );
}

const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: "h-[18px] w-[18px]",
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#012B2A] font-['Poppins'] text-white">
      {/* Decorations */}
      <svg viewBox="0 0 160 160" className="pointer-events-none absolute -right-20 -top-20 h-[260px] w-[260px] text-[#D4B06A]/[0.06]" fill="currentColor" aria-hidden="true">
        <circle cx="80" cy="40" r="38" />
        <circle cx="40" cy="80" r="38" />
        <circle cx="80" cy="120" r="38" />
        <circle cx="120" cy="80" r="38" />
        <rect x="52" y="52" width="56" height="56" />
      </svg>
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full border-[30px] border-[#D4B06A]/[0.07]" />

      <div className="relative mx-auto max-w-[1272px] px-4 pb-8 pt-12 sm:px-6 sm:pt-14 lg:px-10 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.1fr_0.8fr_1.2fr_1.5fr] lg:gap-10">
          {/* Brand */}
          <div data-reveal="left">
            <a href="#home" aria-label="The SkinTalk Clinic home" className="inline-block">
              <Image
                src="/the-skin-talk-clinic-white.png"
                alt="The SkinTalk Clinic"
                width={739}
                height={616}
                className="h-auto w-[120px] sm:w-[130px]"
              />
            </a>
            <p className="mt-5 max-w-[300px] text-[13px] font-medium leading-[1.75] text-white/65 sm:text-[14px]">
              Medical and aesthetic dermatology care in Andheri West, Mumbai led by Dr. Pooja Chopra, MBBS, MD (Dermatology &amp; Venereology).
            </p>
            <a
              href="#appointment"
              className="mt-6 inline-flex items-center justify-between gap-3 rounded-full bg-[#D4B06A] py-2 pl-5 pr-2 text-[13px] font-semibold tracking-[0.03em] text-[#012B2A] transition-colors hover:bg-white sm:text-sm"
            >
              Book Your Consultation
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#012B2A] text-[18px] leading-none text-[#D4B06A]">→</span>
            </a>
          </div>

          {/* Quick links */}
          <nav data-reveal="left" data-reveal-delay="1" aria-label="Footer navigation">
            <h3 className="font-['Aboreto'] text-[17px] text-white sm:text-[18px]">Quick Links</h3>
            <span aria-hidden="true" className="mt-3 block h-px w-10 bg-[#D4B06A]" />
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-[13px] font-medium text-white/70 transition-colors hover:text-[#D4B06A] sm:text-[14px]"
                  >
                    <span aria-hidden="true" className="h-px w-0 bg-[#D4B06A] transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div data-reveal="right" data-reveal-delay="1">
            <h3 className="font-['Aboreto'] text-[17px] text-white sm:text-[18px]">Contact Us</h3>
            <span aria-hidden="true" className="mt-3 block h-px w-10 bg-[#D4B06A]" />
            <ul className="mt-5 space-y-5">
              <li className="flex items-start gap-3">
                <IconCircle>
                  <svg {...svgProps}>
                    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
                    <circle cx="12" cy="9.5" r="2.5" />
                  </svg>
                </IconCircle>
                <address className="not-italic text-[13px] font-medium leading-[1.7] text-white/70 sm:text-[14px]">
                  {ADDRESS_LINES.map((line) => (
                    <span key={line} className="block">{line}</span>
                  ))}
                </address>
              </li>
              <li className="flex items-center gap-3">
                <IconCircle>
                  <svg {...svgProps}>
                    <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1Z" />
                  </svg>
                </IconCircle>
                <a href={PHONE_LINK} className="text-[13px] font-medium text-white/80 transition-colors hover:text-[#D4B06A] sm:text-[14px]">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <IconCircle>
                  <svg {...svgProps}>
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
                  </svg>
                </IconCircle>
                <a href={`mailto:${EMAIL}`} className="break-all text-[13px] font-medium text-white/80 transition-colors hover:text-[#D4B06A] sm:text-[14px]">
                  {EMAIL}
                </a>
              </li>
            </ul>
          </div>

          {/* Map */}
          <div data-reveal="right" data-reveal-delay="2" className="md:col-span-2 lg:col-span-1">
            <h3 className="font-['Aboreto'] text-[17px] text-white sm:text-[18px]">Find Us</h3>
            <span aria-hidden="true" className="mt-3 block h-px w-10 bg-[#D4B06A]" />
            <div className="mt-5 overflow-hidden rounded-[20px] border border-[#D4B06A]/30 bg-[#F8F4EE]/5 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
              <iframe
                src={MAP_EMBED}
                title="The SkinTalk Clinic location on Google Maps"
                className="block h-[220px] w-full border-0 sm:h-[240px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a
              href={MAP_DIRECTIONS}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.03em] text-[#D4B06A] transition-colors hover:text-white sm:text-[14px]"
            >
              Get Directions
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-[12px] font-medium text-white/50 sm:text-[13px]">
            © The SkinTalk Clinic. All rights reserved.
            <span aria-hidden="true" className="mx-2 text-white/25">  |  </span>
            <Link href="/privacy-policy" className="text-white/70 underline-offset-4 transition-colors hover:text-[#D4B06A] hover:underline">
              Privacy Policy
            </Link>
          </p>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D4B06A]/80 sm:text-[12px]">
            Skin · Hair · Lasers · Anti-Aging
          </p>
        </div>
      </div>
    </footer>
  );
}
