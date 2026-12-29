import Link from "next/link";
import { FaInstagram } from "react-icons/fa6";
import { site, nav } from "@/content/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="display text-2xl">voltion<span className="text-amber">.</span></span>
          <p className="mt-2 text-sm text-ink-soft">Voltion designs websites in {site.location}, NSW. Get in touch for a free quote.</p>
          <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <a href={`tel:${site.phoneE164}`} className="font-semibold text-amber hover:underline">{site.phoneDisplay}</a>
            <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Voltion on Instagram" className="inline-flex h-10 w-10 items-center justify-center text-amber hover:text-white">
              <FaInstagram aria-hidden="true" className="h-6 w-6" />
            </a>
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
          {nav.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-white">{l.label}</Link>
          ))}
        </nav>
        <p className="text-sm text-ink-soft">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
