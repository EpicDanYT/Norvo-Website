"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaDumbbell, FaHammer, FaMugHot, FaScissors, FaUtensils } from "react-icons/fa6";
import { sampleTypes, IDEA_KEY } from "@/content/site";

const icons = { cafe: FaMugHot, restaurant: FaUtensils, trades: FaHammer, salon: FaScissors, fitness: FaDumbbell };
const colours = [
  { name: "Green", hex: "#10694A" },
  { name: "Blue", hex: "#1F43B5" },
  { name: "Red", hex: "#A8321F" },
  { name: "Plum", hex: "#6B2D5C" },
  { name: "Charcoal", hex: "#2B2F36" },
];
const looks = [
  { name: "Bold", font: "var(--font-fg), sans-serif", weight: 700, radius: 4, spacing: "-0.04em" },
  { name: "Classic", font: "Georgia, 'Times New Roman', serif", weight: 400, radius: 0, spacing: "-0.02em" },
  { name: "Friendly", font: "ui-rounded, 'Trebuchet MS', 'Segoe UI', sans-serif", weight: 700, radius: 22, spacing: "-0.02em" },
];

function Choices<T extends { name: string }>({ label, items, value, onPick, swatch }: {
  label: string; items: readonly T[]; value: number; onPick: (i: number) => void; swatch?: (t: T) => string;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-ink-soft">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((t, i) => (
          <label key={t.name} className="cursor-pointer">
            <input type="radio" name={label} checked={i === value} onChange={() => onPick(i)} className="peer sr-only" />
            <span className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-white/50 peer-checked:border-accent peer-checked:bg-amber peer-checked:text-night peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
              {swatch && <span aria-hidden="true" className="h-4 w-4 rounded-full ring-1 ring-white/50" style={{ background: swatch(t) }} />}
              {t.name}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

// Visitors type a business name and see a sample homepage change as they choose.
export default function SampleSite() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [type, setType] = useState(0);
  const [colour, setColour] = useState(0);
  const [look, setLook] = useState(0);

  const t = sampleTypes[type], c = colours[colour].hex, l = looks[look];
  const shown = name.trim() || t.sample;
  const Icon = icons[t.id];

  function quote() {
    // Kept in this browser tab only, so the contact form can start with these choices.
    try {
      sessionStorage.setItem(IDEA_KEY, JSON.stringify({
        business: name.trim(),
        message: `Business type: ${t.name}. I liked the ${looks[look].name.toLowerCase()} look in ${colours[colour].name.toLowerCase()}.\n\n`,
      }));
    } catch { /* storage is off: the form simply starts empty */ }
    router.push("/contact/");
  }

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
      <div className="space-y-6">
        <div>
          <label htmlFor="sample-name" className="text-sm font-medium text-ink-soft">Your business name</label>
          <input
            id="sample-name" value={name} maxLength={28} autoComplete="organization" placeholder={t.sample}
            onChange={(e) => setName(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#7F7A6E] bg-[#FBF9F4] px-4 py-3 text-xl text-white placeholder:text-ink-soft focus:border-accent"
          />
        </div>
        <Choices label="What you do" items={sampleTypes} value={type} onPick={setType} />
        <Choices label="Colour" items={colours} value={colour} onPick={setColour} swatch={(x) => x.hex} />
        <Choices label="Look" items={looks} value={look} onPick={setLook} />
        <div>
          <button type="button" onClick={quote} className="btn-amber">Get a quote for a site like this</button>
          <p className="mt-3 text-sm text-ink-soft">This is a quick sample. Your real website is designed around your business.</p>
        </div>
      </div>

      <div className="relative pb-6">
        <div className="overflow-hidden rounded-2xl bg-[#FBF9F4] shadow-[0_40px_80px_-30px_rgba(33,31,29,0.5)] ring-1 ring-white/15" role="img" aria-label={`Sample homepage for ${shown}`}>
          <div className="flex items-center gap-1.5 on-dark bg-screen px-3 py-2.5">
            {[0, 1, 2].map((d) => <span key={d} className="h-2.5 w-2.5 rounded-full bg-white/20" />)}
            <span className="ml-2 truncate rounded bg-white/10 px-2 py-1 text-xs text-white">
              {(shown.normalize("NFD").toLowerCase().replace(/[^a-z0-9]/g, "") || "yourbusiness") + ".com.au"}
            </span>
          </div>
          <div className="text-[#1A1C20]" style={{ fontFamily: l.font }}>
            <div className="flex items-center justify-between gap-4 px-5 py-3 sm:px-7">
              <span className="truncate text-base transition-colors duration-500 sm:text-lg" style={{ color: c, fontWeight: 700 }}>{shown}</span>
              <span className="shrink-0 px-3 py-1.5 text-xs font-semibold text-[#F5F3EE] transition-all duration-500" style={{ background: c, borderRadius: l.radius }}>{t.action}</span>
            </div>
            <div className="relative overflow-hidden px-5 py-10 text-[#F5F3EE] transition-colors duration-500 sm:px-7 sm:py-14" style={{ background: c }}>
              <Icon key={t.id} className="sample-in absolute -bottom-8 -right-6 h-44 w-44 text-black/20 sm:h-60 sm:w-60" />
              <p key={t.id + look} className="sample-in relative max-w-[13ch] text-4xl leading-none sm:text-5xl" style={{ fontWeight: l.weight, letterSpacing: l.spacing }}>{t.line}</p>
              <span className="relative mt-6 inline-block bg-[#F5F3EE] px-4 py-2 text-sm font-semibold transition-all duration-500" style={{ color: c, borderRadius: l.radius }}>{t.action}</span>
            </div>
            <div key={t.id} className="grid grid-cols-3 gap-3 p-5 sm:p-7">
              {t.items.map((it, i) => (
                <div key={it} className="sample-in border border-black/10 p-3 transition-all duration-500" style={{ borderRadius: l.radius, animationDelay: `${i * 90}ms` }}>
                  <span className="block h-10 transition-colors duration-500 sm:h-14" style={{ background: c, opacity: 0.85 - i * 0.25, borderRadius: l.radius / 1.6 }} />
                  <span className="mt-2 block text-xs font-semibold sm:text-sm">{it}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
