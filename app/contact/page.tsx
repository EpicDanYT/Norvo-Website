import { FaPhone, FaWhatsapp } from "react-icons/fa6";
import { Rise } from "@/components/Motion";
import type { Metadata } from "next";
import { site } from "@/content/site";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact" };

const next = [
  { title: "Send your enquiry", body: "Voltion aims to reply within one business day." },
  { title: "Join a free 15 minute call", body: "We talk through your goals, pages and design." },
  { title: "Get your quote", body: "You agree a fixed price before any work starts." },
];

export default function Contact() {
  return (
    <main id="main">
      <section className="wrap py-12 sm:py-16">
        <p className="eyebrow">Contact</p>
        <h1 className="display mt-4 max-w-3xl text-4xl sm:text-6xl"><Rise text="Tell Voltion about your business" /></h1>
        <p className="lede mt-6 max-w-xl">
          Share what you need from your website. Voltion will get in touch to discuss the price and timing.
        </p>

        <div className="mt-10 grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="order-2 space-y-6 lg:order-1">
            <div className="rounded-2xl border border-line bg-white/[0.02] p-6 sm:p-8">
              <h2 className="text-2xl font-semibold text-white">What happens next</h2>
              <ol className="mt-6 space-y-5">
                {next.map((n, i) => (
                  <li key={n.title} className="flex gap-4">
                    <span className="display text-3xl text-amber">{i + 1}</span>
                    <div>
                      <h3 className="font-semibold text-white">{n.title}</h3>
                      <p className="mt-1 text-sm text-ink-soft">{n.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-line bg-white/[0.02] p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-white">Prefer to talk?</h2>
              <p className="mt-1 text-sm text-ink-soft">Call or send a WhatsApp message for a free quote.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={`tel:${site.phoneE164}`} className="btn-ghost inline-flex items-center gap-2">
                  <FaPhone aria-hidden="true" className="h-4 w-4 text-amber" />
                  Call {site.phoneDisplay}
                </a>
                <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn-ghost inline-flex items-center gap-2">
                  <FaWhatsapp aria-hidden="true" className="h-5 w-5 text-amber" />
                  WhatsApp
                </a>
              </div>
              <p className="mt-4 text-sm text-ink-soft">
                Or email{" "}
                <a href={`mailto:${site.email}`} className="break-all text-white underline underline-offset-4">
                  {site.email}
                </a>
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
