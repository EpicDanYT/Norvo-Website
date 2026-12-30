"use client";
import { useEffect, useRef } from "react";

// Words light up one by one as the paragraph moves up the screen.
export default function StoryWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = [...el.children] as HTMLElement[];
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const p = (innerHeight * 0.85 - r.top) / (innerHeight * 0.4 + r.height * 0.6);
        words.forEach((w, i) => { w.style.opacity = String(Math.min(1, Math.max(0.2, p * words.length - i))); });
      });
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);
  return <p ref={ref} className={className}>{text.split(" ").map((w, i) => <span key={i}>{w} </span>)}</p>;
}
