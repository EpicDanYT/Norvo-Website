import Link from "next/link";
import { FaInstagram, FaWhatsapp } from "react-icons/fa6";
import { site, nav } from "@/content/site";

export default function Footer() {
  const whatsapp = `https://wa.me/${site.phoneE164.replace("+", "")}?text=${encodeURIComponent("Hi Daniel, I would like to ask about a website.")}`;
  const icon = "inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-amber hover:border-amber";

  return (
    <footer className="border-t border-line bg-white/[0.02]">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-[1.6fr_1fr_1.2fr]">
        <div>
          <span className="display text-3xl">voltion<span className="text-amber">.</span></span>
          <p className="mt-3 max-w-xs text-sm text-ink-soft">Voltion designs websites for local businesses in {site.location}, NSW.</p>
          <div className="mt-5 flex gap-3">
            <a href={whatsapp} target="_blank" rel="noreferrer" aria-label="Message Voltion on WhatsApp" className={icon}>
              <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
            </a>
            <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Voltion on Instagram" className={icon}>
              <FaInstagram aria-hidden="true" className="h-5 w-5" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold text-amber">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm text-ink-soft">
            {nav.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-amber">Get in touch</h2>
          <ul className="mt-4 space-y-2 text-sm text-ink-soft">
            <li><a href={`tel:${site.phoneE164}`} className="font-semibold text-white hover:underline">{site.phoneDisplay}</a></li>
            <li><a href={`mailto:${site.email}`} className="break-all hover:text-white">{site.email}</a></li>
          </ul>
          <Link href="/contact/" className="btn-amber mt-5 inline-flex">Get a free quote</Link>
        </div>
      </div>
      <div className="wrap border-t border-line py-5">
        <p className="text-sm text-ink-soft">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
