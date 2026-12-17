import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | The SkinTalk Clinic",
  description: "How The SkinTalk Clinic collects, uses and protects your personal information.",
};

const LAST_UPDATED = "17 December 2026";
const EMAIL = "theskintalkclinic1@gmail.com";
const PHONE_DISPLAY = "+91 86553 88917";
const PHONE_LINK = "tel:+918655388917";
const ADDRESS =
  "4th Floor, Samartha Aishwarya, 418, above Marks and Spencer, opposite Highland Park, Andheri West, Mumbai, Maharashtra 400053";

type Section = { id: string; title: string; body: React.ReactNode };

const sections: Section[] = [
  {
    id: "introduction",
    title: "Introduction",
    body: (
      <p>
        The SkinTalk Clinic (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) respects your privacy. This Privacy Policy explains what
        personal information we collect through this website, how we use it, and the choices you have. By using this website or
        submitting a consultation request, you agree to the practices described here.
      </p>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    body: (
      <>
        <p>When you request a consultation through our website form, we collect:</p>
        <ul>
          <li>Your full name</li>
          <li>Phone number</li>
          <li>Email address</li>
          <li>The skin concern you select</li>
          <li>Your preferred time for a call or appointment</li>
        </ul>
        <p>
          We also record the page address you submitted the form from and the date and time of your request. We do not ask for
          medical records, payment details or identity documents through this website.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How We Use Your Information",
    body: (
      <>
        <p>We use the information you provide only to:</p>
        <ul>
          <li>Contact you about your consultation request and confirm an appointment</li>
          <li>Understand your skin concern so the right specialist can assist you</li>
          <li>Respond to your questions and provide follow-up information you ask for</li>
          <li>Keep internal records of enquiries and improve our services</li>
        </ul>
        <p>We do not sell or rent your personal information to anyone.</p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "How Your Information Is Stored & Shared",
    body: (
      <>
        <p>
          Your enquiry details are stored securely and are accessible only to authorised clinic staff. To manage enquiries, we use
          trusted service providers, such as a customer relationship management (CRM) system and spreadsheet tools, which process
          the information on our behalf.
        </p>
        <p>
          We may disclose information if required by law, regulation or a valid legal request, or to protect the rights and safety
          of our patients, staff or others.
        </p>
      </>
    ),
  },
  {
    id: "third-party",
    title: "Third-Party Content & Cookies",
    body: (
      <>
        <p>
          This website does not use advertising or tracking cookies of its own. Some pages include content from third-party
          services — for example an embedded Google Map, Google Fonts and externally hosted images. These providers may collect
          technical information (such as your IP address or browser type) under their own privacy policies.
        </p>
        <p>You can control or block cookies through your browser settings.</p>
      </>
    ),
  },
  {
    id: "retention",
    title: "Data Retention",
    body: (
      <p>
        We keep enquiry information only for as long as needed to respond to your request, provide care you choose to receive, and
        meet our legal and record-keeping obligations. When it is no longer required, we delete or anonymise it.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your Rights",
    body: (
      <>
        <p>You can contact us at any time to:</p>
        <ul>
          <li>Ask what personal information we hold about you</li>
          <li>Request correction of inaccurate or incomplete information</li>
          <li>Request deletion of your information, where we are not required to keep it</li>
          <li>Withdraw your consent to being contacted</li>
        </ul>
        <p>We will respond to your request within a reasonable time.</p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        We take reasonable technical and organisational measures to protect your information from unauthorised access, loss or
        misuse. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute
        security.
      </p>
    ),
  },
  {
    id: "medical-disclaimer",
    title: "Medical Disclaimer",
    body: (
      <p>
        Information on this website is for general awareness only and is not a substitute for professional medical advice.
        Treatment suitability and results vary from person to person and are determined after an in-person consultation and
        assessment by a dermatologist.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    body: (
      <p>
        We may update this Privacy Policy from time to time. The latest version will always be available on this page, with the
        &quot;Last updated&quot; date shown at the top.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-[100svh] bg-[#F8F4EE] font-['Poppins'] text-[#1A1A1A]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#D4B06A]/25 bg-[#012B2A]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between gap-4 px-4 sm:h-[80px] sm:px-6 lg:px-10">
          <Link href="/" aria-label="The SkinTalk Clinic home" className="shrink-0">
            <Image
              src="/the-skin-talk-clinic-white.png"
              alt="The SkinTalk Clinic"
              width={739}
              height={616}
              priority
              className="h-auto w-[60px] sm:w-[72px]"
            />
          </Link>
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full bg-[#D4B06A] py-1.5 pl-1.5 pr-4 text-[12px] font-semibold tracking-[0.03em] text-[#012B2A] transition-colors hover:bg-white sm:gap-3 sm:py-2 sm:pl-2 sm:pr-5 sm:text-[14px]"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#012B2A] text-[#D4B06A] transition-transform duration-300 group-hover:-translate-x-0.5 sm:h-8 sm:w-8">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 12H4M10 6l-6 6 6 6" />
              </svg>
            </span>
            Back to Home
          </Link>
        </div>
      </header>

      {/* Title band */}
      <section className="relative overflow-hidden bg-[#012B2A] px-4 pb-12 pt-10 text-center text-white sm:px-6 sm:pb-14 sm:pt-12">
        <svg viewBox="0 0 160 160" className="pointer-events-none absolute -right-16 -top-16 h-[200px] w-[200px] text-[#D4B06A]/10" fill="currentColor" aria-hidden="true">
          <circle cx="80" cy="40" r="38" />
          <circle cx="40" cy="80" r="38" />
          <circle cx="80" cy="120" r="38" />
          <circle cx="120" cy="80" r="38" />
          <rect x="52" y="52" width="56" height="56" />
        </svg>
        <p className="relative text-[12px] font-semibold uppercase tracking-[0.16em] text-[#D4B06A] sm:text-[13px]">Legal</p>
        <h1 className="relative mt-2 font-['Aboreto'] text-[28px] leading-[1.15] sm:text-[36px] md:text-[44px]">Privacy Policy</h1>
        <p className="relative mt-3 text-[12px] font-medium text-white/60 sm:text-[13px]">Last updated: {LAST_UPDATED}</p>
      </section>

      {/* Content */}
      <main className="mx-auto grid max-w-[1180px] gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[240px_1fr] lg:gap-12 lg:px-10 lg:py-16">
        {/* Table of contents (desktop) */}
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-[104px] rounded-2xl border border-[#D4B06A]/30 bg-white p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#012B2A]">On this page</p>
            <ol className="mt-4 space-y-2.5">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex gap-2 text-[13px] font-medium leading-[1.4] text-[#1A1A1A]/65 transition-colors hover:text-[#012B2A]">
                    <span className="font-['Aboreto'] text-[#D4B06A]">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <article className="min-w-0 rounded-[24px] border border-[#D4B06A]/25 bg-white p-5 shadow-[0_2px_12px_rgba(1,43,42,0.05)] sm:p-8 lg:p-10">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-[96px] border-b border-[#D4B06A]/20 py-7 first:pt-0 last:border-b-0 last:pb-0">
              <h2 className="flex items-baseline gap-3 font-['Aboreto'] text-[19px] leading-[1.25] text-[#012B2A] sm:text-[22px]">
                <span className="text-[16px] text-[#D4B06A] sm:text-[18px]">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              <div className="mt-3 space-y-3 text-[13px] font-medium leading-[1.8] text-[#1A1A1A]/70 sm:text-[14px] [&_li]:relative [&_li]:pl-5 [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[0.7em] [&_li]:before:h-1.5 [&_li]:before:w-1.5 [&_li]:before:rounded-full [&_li]:before:bg-[#D4B06A] [&_ul]:space-y-1.5">
                {s.body}
              </div>
            </section>
          ))}

          {/* Contact */}
          <section id="contact" className="mt-8 rounded-2xl bg-[#012B2A] p-6 text-white sm:p-7">
            <h2 className="font-['Aboreto'] text-[19px] leading-[1.25] sm:text-[22px]">Contact Us</h2>
            <p className="mt-2 text-[13px] font-medium leading-[1.7] text-white/70 sm:text-[14px]">
              For any privacy questions or requests, please reach us at:
            </p>
            <ul className="mt-4 space-y-2.5 text-[13px] font-medium sm:text-[14px]">
              <li>
                <span className="text-[#D4B06A]">Email: </span>
                <a href={`mailto:${EMAIL}`} className="break-all text-white/90 underline-offset-4 hover:underline">{EMAIL}</a>
              </li>
              <li>
                <span className="text-[#D4B06A]">Phone: </span>
                <a href={PHONE_LINK} className="text-white/90 underline-offset-4 hover:underline">{PHONE_DISPLAY}</a>
              </li>
              <li className="leading-[1.7]">
                <span className="text-[#D4B06A]">Address: </span>
                <span className="text-white/90">{ADDRESS}</span>
              </li>
            </ul>
          </section>
        </article>
      </main>
    </div>
  );
}
