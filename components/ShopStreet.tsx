"use client";
import { useEffect, useRef, useState } from "react";

const TOTAL = 100;

// 100 shops. The ones without a website go dark when the street scrolls into view.
export default function ShopStreet({ dark }: { dark: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [off, setOff] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOff(false);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOff(true); io.disconnect(); } }, { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} role="img" aria-label={`${TOTAL} shops. ${dark} of them have no website and are dark.`} className="grid grid-cols-10 gap-x-1.5 gap-y-3 sm:gap-x-3 sm:gap-y-5 lg:grid-cols-[repeat(20,minmax(0,1fr))]">
      {Array.from({ length: TOTAL }, (_, i) => {
        const order = (i * 37 + 11) % TOTAL; // spreads the dark shops along the street
        const isDark = order < dark && off;
        return (
          <svg key={i} viewBox="0 0 40 44" className="shop w-full" data-dark={isDark} style={{ transitionDelay: `${order * 28}ms` }}>
            <path d="M4 14h32v28H4z" className="shop-wall" />
            <path d="M2 14 6 3h28l4 11a4.5 4.5 0 0 1-9 0 4.5 4.5 0 0 1-9 0 4.5 4.5 0 0 1-9 0 4.5 4.5 0 0 1-9 0Z" className="shop-roof" />
            <path d="M8 23h13v12H8zM25 23h8v19h-8z" className="shop-light" />
          </svg>
        );
      })}
    </div>
  );
}
