"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site, nav } from "@/content/site";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const pathname = usePathname();

  // See-through at the top of a page and over the pinned home hero, dark once content passes underneath.
  useEffect(() => {
    const update = () => {
      const hero = document.querySelector<HTMLElement>(".hero-track");
      const pinned = hero && window.matchMedia("(min-width: 1024px) and (min-height: 600px)").matches;
      setSolid(scrollY > Math.max(16, pinned ? hero.offsetHeight - innerHeight : 0));
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40">
      <div className={`mx-auto max-w-[1240px] px-1.5 pt-1.5 sm:px-4 sm:pt-2`}>
      <div className={`transition-[background-color,box-shadow] duration-300 ${open ? "rounded-3xl" : "rounded-full"} ${solid || open ? "bg-paper shadow-[0_10px_30px_-12px_rgba(33,31,29,0.45)]" : ""}`}>
      <div className="flex h-[3.25rem] items-center justify-between px-[1.125rem] sm:h-16 sm:px-6">
        <Link href="/" className="display text-2xl" onClick={() => setOpen(false)}>
          voltion<span className="text-accent">.</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {nav.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`text-sm font-medium transition-colors ${active ? "text-night underline decoration-2 underline-offset-8" : "text-night hover:underline hover:underline-offset-8"}`}
              >
                {l.label}
              </Link>
            );
          })}
          <Link href="/contact/" className="btn-amber !px-5 !py-2.5 text-sm">
            Get a free quote
          </Link>
        </nav>

        <button
          className="rounded p-2 text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line md:hidden">
          <div className="flex flex-col px-[1.125rem] py-2">
            {nav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-lg font-medium text-white"
              >
                {l.label}
              </Link>
            ))}
            <a href={`tel:${site.phoneE164}`} className="btn-amber my-3 self-start">
              Call {site.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
      </div>
      </div>
    </header>
  );
}
