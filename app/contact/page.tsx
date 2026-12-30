import { FaEnvelope, FaPhone, FaWhatsapp } from "react-icons/fa6";
import ContactStage from "@/components/ContactStage";
import { Rise } from "@/components/Motion";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "/contact/",
  "Get a free website quote",
  "Tell Voltion about your business by form, phone or WhatsApp. The first call takes about 15 minutes and is free."
);

const ways = [
  { href: `tel:${site.phoneE164}`, Icon: FaPhone, label: "Call", value: site.phoneDisplay },
  { href: site.whatsapp, Icon: FaWhatsapp, label: "WhatsApp", value: "Send a message" },
  { href: `mailto:${site.email}`, Icon: FaEnvelope, label: "Email", value: site.email },
];

export default function Contact() {
  return (
    <main id="main">
      <section className="glow on-tint under-nav" style={{ "--g": "#C3C6BF" } as React.CSSProperties}>
        <div className="wrap py-12 sm:pb-24 sm:pt-14">
          <h1 className="display max-w-4xl text-5xl sm:text-7xl"><Rise text="Tell Voltion about your business" /></h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-white">Share what you need from your website. Voltion will get in touch to discuss the price and timing.</p>
          <ContactStage />
        </div>
      </section>

      <section className="wrap py-20 sm:py-28">
        <h2 className="display text-4xl sm:text-6xl">Prefer to talk?</h2>
        <ul className="mt-8">
          {ways.map(({ href, Icon, label, value }) => (
            <li key={label} className="border-t border-line last:border-b">
              <a href={href} {...(href.startsWith("https") ? { target: "_blank", rel: "noreferrer" } : {})} className="group flex flex-wrap items-center gap-x-6 gap-y-1 py-7 transition-colors hover:text-accent">
                <Icon aria-hidden="true" className="h-7 w-7 text-accent" />
                <span className="text-2xl font-semibold sm:text-4xl">{label}</span>
                <span className="w-full break-all text-lg text-ink-soft group-hover:text-accent sm:ml-auto sm:w-auto sm:text-xl">{value}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
