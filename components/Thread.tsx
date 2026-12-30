"use client";
import { useEffect, useRef } from "react";

// A thin amber line that draws itself down the left margin on wide screens.
export default function Thread() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const left = 100 - Math.min(100, Math.max(0, ((innerHeight * 0.6 - r.top) / r.height) * 100));
        el.style.clipPath = `inset(0 0 ${left.toFixed(2)}% 0)`;
      });
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-[calc((100vw-1100px)/2)] min-[1280px]:block">
      <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="h-full w-full" fill="none">
        <path d="M50 0C50 60 20 80 20 140S75 220 75 290 25 370 25 440 70 520 70 590 20 670 20 740 65 820 65 880 40 950 40 1000" stroke="#BC984E" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
