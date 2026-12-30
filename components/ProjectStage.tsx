"use client";
import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import type { work } from "@/content/site";
import Browser from "@/components/Browser";

// One project per screen. It stays put while the visitor scrolls, and the website inside the frame scrolls instead.
// The script only sets --p (0 to 1).
export default function ProjectStage({ w, badge, flip = false }: { w: (typeof work)[number]; badge: string; flip?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const pinned = window.matchMedia("(min-width: 1024px) and (min-height: 600px)").matches;
        const p = pinned ? -r.top / (r.height - innerHeight) : (innerHeight * 0.45 - r.top) / r.height;
        el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
      });
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);

  return (
    <article ref={ref} className="stage on-tint" style={{ "--g": w.glow, "--gx": flip ? "28%" : "72%" } as CSSProperties}>
      <div className="stage-pin glow">
        <div className={`wrap grid items-center gap-10 py-16 lg:gap-14 lg:py-0 ${flip ? "lg:grid-cols-[1.35fr_0.65fr]" : "lg:grid-cols-[0.65fr_1.35fr]"}`}>
          <div className={flip ? "lg:order-2" : ""}>
            <h3 className="display text-5xl sm:text-6xl">{w.name}</h3>
            <p className="mt-3 text-lg text-white">{w.kind}</p>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white">{w.body}</p>
            <ul className="mt-6 flex max-w-md flex-wrap gap-x-5 gap-y-2">
              {w.tags.map((t) => <li key={t} className="text-base font-medium text-accent">{t}</li>)}
            </ul>
            <a href={w.href} target="_blank" rel="noreferrer" className="btn-amber mt-8">
              Open the website<span className="sr-only"> for {w.name}</span>
            </a>
          </div>
          <div className="stage-frame relative">
            <Browser url={w.href.replace(/https:\/\/(www\.)?/, "")} badge={badge}>
              <div className="relative aspect-[1400/924] overflow-hidden">
                <Image src={w.full} alt={`${w.name} website`} width={900} height={2560} className="stage-shot absolute left-0 w-full" />
                <span aria-hidden="true" className="stage-thumb" />
              </div>
            </Browser>
            <div className={`absolute -bottom-8 w-[19%] overflow-hidden rounded-xl shadow-[0_18px_40px_-12px_rgba(33,31,29,0.5)] ring-2 ring-screen ${flip ? "right-4 sm:-right-6" : "left-4 sm:-left-6"}`}>
              <Image src={w.mobile} alt="" width={520} height={988} className="w-full" />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
