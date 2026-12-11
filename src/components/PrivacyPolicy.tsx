// Ruta: src/components/PrivacyPolicy.tsx
// NOTE (internal): needs formal legal review before production launch.
import SimplePage from "./SimplePage";
import { usePageMeta } from "../hooks/usePageMeta";
import { SITE_URL } from "../config";

const sections = [
  {
    title: "Information we collect",
    body: [
      "Discovery Workbook: when you submit the workbook, we receive the answers you choose to provide, including your name, email address, company name, and information about your business operations, goals, finances, marketing and customers. Only your name, email address and company name are required; all other fields are voluntary.",
      "Contact form: when you send a note through our website, we receive your name, email address and the message you submit.",
      "Technical data: our hosting and form-processing provider may also collect technical information such as your IP address, browser type and referring URL as part of delivering the site and protecting it from spam. We do not use this data to identify or profile you.",
    ],
  },
  {
    title: "Workbook data stored on your device",
    body: [
      "While you complete the Discovery Workbook, your answers are saved in your browser's local storage so you can return and continue later. This data stays on your device and is not transmitted to us until you choose to send the completed workbook.",
      "You can delete your saved answers at any time by selecting Start over on the workbook page or by clearing your browser's site data for this domain. You may also download a copy of your answers as a plain-text file before or instead of submitting.",
    ],
  },
  {
    title: "How we use your information",
    body: [
      "We use the information you send us to respond to your inquiry, to review and prepare for a potential advisory engagement, and to discuss how we may work together.",
      "We do not use your information for marketing, advertising or any purpose unrelated to the inquiry you have made.",
    ],
  },
  {
    title: "Sharing and disclosure",
    body: [
      "We do not sell, rent or trade your personal information. It is shared only with the service providers that host this website and process form submissions on our behalf, and only to the extent necessary to operate these services.",
      "We may disclose information when required by law or to protect the rights and safety of our firm or others.",
    ],
  },
  {
    title: "Retention",
    body: [
      "We retain the information you provide for as long as necessary to respond to your inquiry and to manage any resulting client relationship, or as required by applicable law.",
      "You may request deletion of your information at any time (see Your rights below).",
    ],
  },
  {
    title: "Security",
    body: [
      "We take reasonable technical and organizational measures to protect the information you share with us against unauthorized access, alteration, disclosure or loss. All data is transmitted over HTTPS.",
      "No method of transmission over the internet is completely secure. If you have concerns about the security of information you have provided, please contact us using the form on our home page.",
    ],
  },
  {
    title: "Cookies, session storage and third-party services",
    body: [
      "This site does not use advertising cookies or behavioral tracking. We do not use Google Analytics or similar analytics services.",
      "We use session storage in your browser for a one-time introductory animation. This data is cleared automatically when you close your browser tab and is never transmitted to us.",
      "Fonts are loaded from Google Fonts. When your browser requests these fonts, Google may receive your IP address and browser information according to Google's own privacy policy. Photographs are served directly from our hosting provider.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "Depending on your location, you may have the right to access, correct, delete or restrict the use of personal information we hold about you, or to receive a copy of it in a portable format.",
      "To exercise any of these rights, please use the contact form on our home page. We will respond within a reasonable time and no later than required by applicable law. We may need to verify your identity before processing your request.",
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "We may update this policy from time to time to reflect changes in our practices or applicable law. The most recent version is always published on this page, with the effective date noted above.",
    ],
  },
  {
    title: "Contact",
    body: [
      "For questions about this policy or to submit a privacy request, please use the contact form available on our home page. We publish no email address or telephone number on this site to protect client confidentiality.",
    ],
  },
];

export default function PrivacyPolicy() {
  usePageMeta("Privacy Policy | Emerge Strategic Advisors", {
    canonical: `${SITE_URL}/privacy`,
  });

  return (
    <SimplePage>
      <article className="mx-auto max-w-3xl px-5 py-16 sm:px-6 sm:py-24">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
          Legal
        </span>
        <h1 className="mt-3 text-balance font-display text-4xl font-normal text-white sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-silver-300">
          This policy explains how Emerge Strategic Advisors handles the
          information you provide through this website.
        </p>
        <p className="mt-3 text-sm text-silver-500">
          Effective date: December 2024
        </p>

        <div className="mt-12 space-y-10">
          {sections.map(({ title, body }) => (
            <section key={title}>
              <h2 className="font-display text-2xl text-white">{title}</h2>
              {body.map((p) => (
                <p key={p} className="mt-3 leading-relaxed text-silver-300">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </article>
    </SimplePage>
  );
}
