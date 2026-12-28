"use client";
import { useEffect, useRef, useState } from "react";

const EASE = "cubic-bezier(.16,1,.3,1)";
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

// Headline words rise from behind a hidden edge when the page opens (CSS only).
export function Rise({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span className="rise-mask"><span className="rise-word" style={{ animationDelay: `${i * 70}ms` }}>{w}</span></span>{" "}
        </span>
      ))}
    </>
  );
}

// Screenshot opens from a mask, zooms out, then drifts slightly with scroll.
export function Unmask({ children }: { children: React.ReactNode }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.2);
  const inner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (still()) return;
    let frame = 0;
    const move = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = ref.current, child = inner.current;
        if (!el || !child) return;
        const r = el.getBoundingClientRect();
        const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight));
        child.style.translate = `0 ${p * -10}px`;
      });
    };
    move();
    addEventListener("scroll", move, { passive: true });
    return () => { removeEventListener("scroll", move); cancelAnimationFrame(frame); };
  }, [ref]);
  return (
    <div ref={ref} className="overflow-hidden">
      <div style={{ clipPath: seen ? "inset(0 0 0 0)" : "inset(18% 10% 18% 10%)", transition: `clip-path 1.2s ${EASE}` }}>
        <div ref={inner}>
          <div style={{ scale: seen ? "1.04" : "1.18", transition: `scale 1.8s ${EASE}` }}>{children}</div>
        </div>
      </div>
    </div>
  );
}

// Counts percentages inside a sentence up from zero. The server renders the final figure.
function Count({ to }: { to: number }) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.9);
  const [n, setN] = useState(to);
  useEffect(() => { if (!still()) setN(0); }, []);
  useEffect(() => {
    if (!seen || still()) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1400);
      setN(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, to]);
  return <span ref={ref} className="tabular-nums font-semibold text-amber">{n}%</span>;
}

export function CountText({ text }: { text: string }) {
  return <>{text.split(/(\d+%)/).map((part, i) => /^\d+%$/.test(part) ? <Count key={i} to={parseInt(part)} /> : part)}</>;
}
