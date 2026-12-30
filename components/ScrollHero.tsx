"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { packages, site, clientWork, work } from "@/content/site";
import { Blocks, WIRE, COLOUR } from "@/components/Blocks";
import { Rise } from "@/components/Motion";

// The hero steps through these. `glow` is the light each one throws on the page.
const sites = [...clientWork, ...work].slice(0, 4).map((w, i) => ({ ...w, client: i < clientWork.length }));

// --l is how far layer i has been revealed. Layer 0 follows the opening build, the rest follow the scroll.
const layer = (i: number) =>
  ({ "--l": i === 0 ? "var(--real)" : `clamp(0, (var(--s) - ${i - 1} - .3) * 2.5, 1)` }) as CSSProperties;
const flood = (i: number) =>
  ({ ...layer(i), ...(i === 0 ? { "--l": "var(--live)" } : {}), "--g": sites[i].glow }) as CSSProperties;

// Opening: a wireframe builds itself into a real website (CSS animation, see globals.css).
// Scrolling: the hero stays pinned and moves through more sites. The script only sets --s (0 to 3).
export default function ScrollHero() {
  const track = useRef<HTMLElement>(null);
  const run = useRef<HTMLDivElement>(null);
  const side = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const last = sites.length - 1;

  // Where the pinned stretch starts on the page, and how long it is. Length is 0 when nothing is pinned.
  function range() {
    const wide = window.matchMedia("(min-width: 1024px) and (min-height: 600px)").matches;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return { start: 0, length: 0 };
    if (wide) return { start: 0, length: track.current!.offsetHeight + track.current!.offsetTop - innerHeight };
    const stick = parseFloat(getComputedStyle(side.current!).top) || 0;
    const start = run.current!.getBoundingClientRect().top + scrollY - stick;
    return { start, length: run.current!.offsetHeight - side.current!.offsetHeight };
  }

  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!track.current) return;
        const { start, length } = range();
        if (length < 50) return;
        const s = Math.min(last, Math.max(0, ((scrollY - start) / length) * (last + 0.35)));
        track.current.style.setProperty("--s", s.toFixed(3));
        setActive(Math.round(s));
      });
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, [last]);

  function show(i: number) {
    const { start, length } = range();
    if (length < 50) {
      track.current!.style.setProperty("--s", String(i));
      setActive(i);
    } else {
      scrollTo({ top: start + (i / (last + 0.35)) * length, behavior: "smooth" });
    }
  }

  // The browser leans towards the mouse.
  function lean(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || !tilt.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    tilt.current.style.transform = `rotateY(${(x * 9).toFixed(2)}deg) rotateX(${(-y * 7).toFixed(2)}deg)`;
  }

  const now = sites[active];

  return (
    <section ref={track} className="hero-track on-tint" onPointerMove={lean} onPointerLeave={() => { if (tilt.current) tilt.current.style.transform = ""; }}>
      <div className="hero-pin">
        <div className="hero-sky absolute inset-x-0 -top-16 bottom-0 -z-10 overflow-clip sm:-top-20" aria-hidden="true">
          <div className="sticky top-0 h-screen lg:static lg:h-full">
            {sites.map((s, i) => <div key={s.name} className="hero-flood glow" style={flood(i)} />)}
          </div>
        </div>

        <div className="wrap grid items-center gap-12 pb-14 pt-10 sm:pt-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:py-6">
          <div>
            <h1 className="display text-[12vw] sm:text-6xl xl:text-7xl"><Rise text={site.headline} /></h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-white sm:text-2xl lg:text-xl">{site.subhead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/contact/" className="btn-amber">Get a free quote</Link>
              <a href="#try-it" className="btn border border-white/40 text-white hover:border-white">Try a sample site</a>
            </div>
            <a href="#prices" className="mt-6 inline-block text-lg font-semibold text-white underline decoration-2 underline-offset-8">Websites {packages[0].price.replace("From", "from")}. See prices</a>
          </div>

          <div ref={run} className="hero-run">
            <div ref={side} className="hero-side">
              <div className="relative [perspective:1200px]">
                <div ref={tilt} className="relative transition-transform duration-300 ease-out">
                  <div className="overflow-hidden rounded-2xl on-dark bg-screen shadow-[0_40px_80px_-30px_rgba(33,31,29,0.5)] ring-1 ring-white/15">
                    <div className="flex items-center gap-1.5 px-3 py-2.5">
                      {[0, 1, 2].map((d) => <span key={d} aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-white/20" />)}
                      <span className="ml-2 truncate rounded bg-white/10 px-2 py-1 text-xs text-white">{now.href.replace(/https:\/\/(www\.)?/, "")}</span>
                      <span className="hero-live ml-auto shrink-0 rounded-full bg-amber px-2.5 py-0.5 text-xs font-semibold text-night">{now.client ? "Live client site" : "Demo site"}</span>
                    </div>
                    <div className="relative aspect-[1400/924] overflow-hidden">
                      <div className="absolute inset-0"><Blocks c={WIRE} /></div>
                      <div className="hero-colour absolute inset-0"><Blocks c={COLOUR} /></div>
                      {sites.map((s, i) => (
                        <div key={s.name} className="absolute inset-0" style={layer(i)} aria-hidden={i !== active}>
                          <Image src={s.desktop} alt={`${s.name} website homepage`} width={1400} height={924} loading="eager" fetchPriority={i ? "low" : "auto"} className="hero-shot h-full w-full" />
                          <span className="hero-scan" />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="hero-phone absolute -bottom-6 right-4 aspect-[520/988] w-[21%] overflow-hidden rounded-xl on-dark bg-screen shadow-[0_18px_40px_-12px_rgba(33,31,29,0.5)] ring-2 ring-screen sm:right-6">
                    {sites.map((s, i) => (
                      <div key={s.name} className="hero-shot absolute inset-0" style={i ? layer(i) : undefined}>
                        <Image src={s.mobile} alt="" width={520} height={988} loading="eager" fetchPriority="low" className="w-full" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <ul className="mt-10 flex flex-wrap gap-2" aria-label="Choose a website to show">
                {sites.map((s, i) => (
                  <li key={s.name}>
                    <button
                      type="button"
                      onClick={() => show(i)}
                      aria-pressed={i === active}
                      className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${i === active ? "border-white bg-white text-paper" : "border-white/40 text-white hover:border-white"}`}
                    >
                      {s.name.replace(" Landscaping", "").replace(" Studio", "")}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
