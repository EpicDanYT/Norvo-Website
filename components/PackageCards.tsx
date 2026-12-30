"use client";
import Link from "next/link";
import { packageSlug } from "@/content/site";
import { useEffect, useRef, useState } from "react";

type Package = { name: string; price: string; body: string };

export default function PackageCards({ packages }: { packages: readonly Package[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [seen, setSeen] = useState(true);
  // Server renders the final state, so the prices are right even without JavaScript.
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setSeen(false);
    setProgress(0);
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      setSeen(true);
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, Math.max(0, (now - start - 250) / 1400));
        setProgress(1 - Math.pow(1 - p, 4));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.3 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return (
    <ul ref={ref} className="mt-9 grid gap-6 sm:grid-cols-2">
      {packages.map((p, i) => (
        <li
          key={p.name}
          style={{ transitionDelay: `${i * 180}ms` }}
          className={`transition-all duration-1000 ease-out ${seen ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}
        >
          <div className="group flex h-full flex-col rounded-2xl border border-line bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-accent hover:shadow-[0_24px_60px_-24px_rgba(217,162,75,0.55)] sm:p-8">
            <h3 className="text-2xl font-semibold text-white">{p.name}</h3>
            <p className="display mt-3 text-4xl tabular-nums text-accent sm:text-5xl">
              {p.price.replace(/\d+/, (n) => String(Math.round(Number(n) * progress)))}
            </p>
            <p className="mt-3 body-text">{p.body}</p>
            <div className="mt-auto pt-6">
              <Link href={`/contact/?package=${packageSlug(p.name)}`} className="btn-ghost group-hover:border-accent group-hover:bg-amber group-hover:text-night">
                Get a quote<span className="sr-only"> for {p.name.toLowerCase()}</span>
              </Link>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
