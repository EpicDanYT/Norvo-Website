"use client";
import { useEffect, useRef, useState } from "react";

type Step = { title: string; body: string };

const clamp = (n: number) => Math.min(1, Math.max(0, n));

// An amber line fills as the visitor scrolls: across the top on desktop, down the side on mobile.
export default function FlowChart({ steps }: { steps: readonly Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const wide = window.matchMedia("(min-width: 1024px)").matches;
        setProgress(wide
          ? clamp((innerHeight * 0.85 - r.top) / (innerHeight * 0.6))
          : clamp((innerHeight * 0.75 - r.top) / (r.height * 0.85)));
      });
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); cancelAnimationFrame(frame); };
  }, []);

  return (
    <ol ref={ref} className="grid gap-6 lg:grid-cols-5">
      {steps.map((s, i) => {
        const at = progress * (steps.length - 1);
        const lit = progress > 0 && at >= i - 0.02;
        const fill = clamp(at - i);
        return (
          <li key={s.title} className="relative pl-10 lg:pl-0 lg:pt-12">
            <span aria-hidden className={`absolute left-0 top-8 z-10 h-4 w-4 rounded-full border-2 border-accent transition-all duration-300 lg:left-1/2 lg:top-0 lg:-translate-x-1/2 ${lit ? "scale-125 bg-amber shadow-[0_0_18px_rgba(217,162,75,0.8)]" : "bg-ink"}`} />
            {i < steps.length - 1 && (
              <>
                <span aria-hidden className="absolute left-[7px] top-10 h-[calc(100%+0.5rem)] w-0.5 bg-white/10 lg:hidden">
                  <span className="block h-full w-full origin-top bg-amber" style={{ transform: `scaleY(${fill})` }} />
                </span>
                <span aria-hidden className="absolute left-1/2 top-[7px] hidden h-0.5 w-[calc(100%+1.5rem)] bg-white/10 lg:block">
                  <span className="block h-full w-full origin-left bg-amber" style={{ transform: `scaleX(${fill})` }} />
                </span>
              </>
            )}
            <div className={`flex h-full flex-col rounded-3xl border p-7 transition-all duration-500 ${lit ? "border-accent/50 bg-white/[0.05] opacity-100" : "border-line bg-white/[0.02] opacity-40"}`}>
              <span className="display text-3xl text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-xl font-semibold text-white sm:text-2xl">{s.title}</h3>
              <p className="mt-3 body-text text-base sm:text-lg">{s.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
