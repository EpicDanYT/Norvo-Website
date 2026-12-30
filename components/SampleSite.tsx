"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  FaBagShopping, FaBreadSlice, FaBroom, FaCalculator, FaCamera, FaCar, FaDumbbell, FaGraduationCap,
  FaHammer, FaLeaf, FaMugHot, FaPaw, FaScissors, FaShuffle, FaSpa, FaStethoscope, FaUtensils,
} from "react-icons/fa6";
import { sampleTypes, IDEA_KEY } from "@/content/site";

const icons = {
  cafe: FaMugHot, restaurant: FaUtensils, bakery: FaBreadSlice, trades: FaHammer, garden: FaLeaf, cleaning: FaBroom,
  mechanic: FaCar, salon: FaScissors, beauty: FaSpa, fitness: FaDumbbell, clinic: FaStethoscope, pets: FaPaw,
  shop: FaBagShopping, tutor: FaGraduationCap, photo: FaCamera, accounts: FaCalculator,
};
// All dark enough for light text on top.
const colours = [
  { name: "Green", hex: "#10694A" }, { name: "Teal", hex: "#0F5C66" }, { name: "Blue", hex: "#1F43B5" }, { name: "Navy", hex: "#1C2B55" },
  { name: "Purple", hex: "#5B3A9B" }, { name: "Plum", hex: "#6B2D5C" }, { name: "Pink", hex: "#B0305F" }, { name: "Red", hex: "#A8321F" },
  { name: "Orange", hex: "#9C420A" }, { name: "Gold", hex: "#80600F" }, { name: "Brown", hex: "#5E3B22" }, { name: "Charcoal", hex: "#2B2F36" },
];
// Each look has its own lettering, corners and layout.
const sans = "var(--font-fg), sans-serif";
const looks = [
  { name: "Bold", hero: "solid", centre: false, font: sans, weight: 700, radius: 4, spacing: "-0.04em" },
  { name: "Classic", hero: "solid", centre: true, font: "Georgia, 'Times New Roman', serif", weight: 400, radius: 0, spacing: "-0.02em" },
  { name: "Friendly", hero: "tint", centre: false, font: "ui-rounded, 'Trebuchet MS', 'Segoe UI', sans-serif", weight: 700, radius: 22, spacing: "-0.02em" },
  { name: "Minimal", hero: "plain", centre: false, font: sans, weight: 500, radius: 0, spacing: "-0.03em" },
  { name: "Elegant", hero: "tint", centre: true, font: "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif", weight: 400, radius: 99, spacing: "-0.01em" },
  { name: "Dark", hero: "dark", centre: false, font: sans, weight: 600, radius: 12, spacing: "-0.04em" },
];
const LIGHT = "#FBF9F4", INK = "#1A1C20", NIGHT = "#17181B";

// One line that scrolls sideways on phones, wrapped rows on larger screens.
function Choices<T extends { name: string }>({ label, items, value, onPick, swatch }: {
  label: string; items: readonly T[]; value: number; onPick: (i: number) => void; swatch?: (t: T) => string;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="text-sm font-medium text-ink-soft">{label}: <span className="font-semibold">{items[value].name}</span></legend>
      <div className="-mx-6 mt-1 flex gap-2 overflow-x-auto px-6 py-1.5 [scrollbar-width:none] sm:-mx-10 sm:px-10 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
        {items.map((t, i) => (
          <label key={t.name} className="relative shrink-0 cursor-pointer" title={swatch ? t.name : undefined}>
            <input type="radio" name={label} checked={i === value} onChange={() => onPick(i)} className="peer sr-only" />
            {swatch ? (
              <span className="block h-10 w-10 rounded-full border-[3px] border-[#C3C6BF] ring-1 ring-white/30 transition-shadow peer-checked:ring-[3px] peer-checked:ring-white peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent" style={{ background: swatch(t) }}><span className="sr-only">{t.name}</span></span>
            ) : (
              <span className="block whitespace-nowrap rounded-full border border-white/40 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-white peer-checked:border-accent peer-checked:bg-amber peer-checked:text-night peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">{t.name}</span>
            )}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const other = (length: number, now: number) => (now + 1 + Math.floor(Math.random() * (length - 1))) % length;

// Visitors describe their business and see a sample homepage change as they choose.
export default function SampleSite() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [type, setType] = useState(0);
  const [colour, setColour] = useState(0);
  const [look, setLook] = useState(0);

  const t = sampleTypes[type], c = colours[colour].hex, l = looks[look];
  const shown = name.trim() || t.sample;
  const Icon = icons[t.id];

  const dark = l.hero === "dark";
  const page = dark ? NIGHT : LIGHT, text = dark ? LIGHT : INK;
  const accent = dark ? `color-mix(in srgb, ${c} 45%, white)` : c;
  const onAccent = dark ? NIGHT : LIGHT;
  const heroBg = l.hero === "solid" ? c : l.hero === "tint" ? `color-mix(in srgb, ${c} 14%, ${LIGHT})` : page;
  const heroText = l.hero === "solid" ? LIGHT : l.hero === "tint" ? c : text;
  const button = l.hero === "solid" ? { background: LIGHT, color: c } : { background: accent, color: onAccent };

  function quote() {
    // Kept in this browser tab only, so the contact form can start with the business name.
    try {
      sessionStorage.setItem(IDEA_KEY, JSON.stringify({ business: name.trim() }));
    } catch { /* storage is off: the form simply starts empty */ }
    router.push("/contact/");
  }

  return (
    <div className="mt-10 grid gap-x-12 gap-y-7 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <div className="min-w-0 space-y-5">
        <div>
          <label htmlFor="sample-name" className="text-sm font-medium text-ink-soft">Your business name</label>
          <input
            id="sample-name" value={name} maxLength={28} autoComplete="organization" placeholder={t.sample}
            onChange={(e) => setName(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#7F7A6E] bg-[#FBF9F4] px-4 py-3 text-xl text-white placeholder:text-ink-soft focus:border-accent"
          />
        </div>
        <Choices label="Business" items={sampleTypes} value={type} onPick={setType} />
        <Choices label="Colour" items={colours} value={colour} onPick={setColour} swatch={(x) => x.hex} />
        <Choices label="Look" items={looks} value={look} onPick={setLook} />
        <button type="button" onClick={() => { setColour(other(colours.length, colour)); setLook(other(looks.length, look)); }} className="inline-flex items-center gap-2.5 text-base font-semibold text-white underline decoration-2 underline-offset-8">
          <FaShuffle aria-hidden="true" className="h-4 w-4" />Surprise me with a style
        </button>
      </div>

      <div className="min-w-0 lg:row-span-2">
        <div className="overflow-hidden rounded-2xl shadow-[0_40px_80px_-30px_rgba(33,31,29,0.5)] lg:sticky lg:top-24" role="img" aria-label={`Sample homepage for ${shown}, ${l.name.toLowerCase()} look in ${colours[colour].name.toLowerCase()}`}>
          <div className="on-dark flex items-center gap-1.5 bg-screen px-3 py-2.5">
            {[0, 1, 2].map((d) => <span key={d} className="h-2.5 w-2.5 rounded-full bg-white/20" />)}
            <span className="ml-2 truncate rounded bg-white/10 px-2 py-1 text-xs text-white">
              {(shown.normalize("NFD").toLowerCase().replace(/[^a-z0-9]/g, "") || "yourbusiness") + ".com.au"}
            </span>
          </div>
          <div className="transition-colors duration-500" style={{ fontFamily: l.font, background: page, color: text }}>
            <div className="flex items-center justify-between gap-4 px-5 py-3 sm:px-7">
              <span className="truncate text-base transition-colors duration-500 sm:text-lg" style={{ color: accent, fontWeight: 700 }}>{shown}</span>
              <span className="hidden gap-4 text-xs sm:flex">{["About", "Contact"].map((n) => <span key={n}>{n}</span>)}</span>
            </div>
            <div className={`relative flex min-h-[17rem] flex-col justify-center overflow-hidden px-5 py-8 transition-colors duration-500 sm:min-h-[21rem] sm:px-7 ${l.centre ? "items-center text-center" : "items-start"}`} style={{ background: heroBg, color: heroText }}>
              {l.centre
                ? <Icon key={t.id + l.name} className="sample-in mb-5 h-10 w-10 sm:h-12 sm:w-12" />
                : l.hero === "solid"
                  ? <Icon key={t.id + l.name} className="sample-in absolute -bottom-8 -right-6 h-44 w-44 opacity-20 sm:h-60 sm:w-60" />
                  : <span key={t.id + l.name} className="sample-in absolute right-5 top-1/2 hidden h-44 w-44 -translate-y-1/2 place-items-center sm:right-8 sm:grid" style={{ background: accent, color: onAccent, borderRadius: l.hero === "tint" ? 999 : l.radius }}><Icon className="h-20 w-20" /></span>}
              <p key={t.id + look} className={`sample-in relative text-4xl leading-none sm:text-5xl ${l.centre ? "max-w-[16ch]" : "max-w-[11ch]"}`} style={{ fontWeight: l.weight, letterSpacing: l.spacing }}>{t.line}</p>
              <span className="relative mt-6 inline-block px-5 py-2.5 text-sm font-semibold transition-all duration-500" style={{ ...button, borderRadius: l.radius }}>{t.action}</span>
            </div>
            <div key={t.id} className="grid grid-cols-3 gap-3 p-5 sm:p-7">
              {t.items.map((it, i) => (
                <div key={it} className="sample-in transition-all duration-500" style={{ animationDelay: `${i * 90}ms`, textAlign: l.centre ? "center" : "left" }}>
                  <span className="block h-10 transition-all duration-500 sm:h-14" style={{ background: accent, opacity: 0.9 - i * 0.25, borderRadius: Math.min(l.radius, 16) }} />
                  <span className="mt-2 block text-xs font-semibold sm:text-sm">{it}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div>
        <button type="button" onClick={quote} className="btn-amber">Get a free quote</button>
        <p className="mt-3 max-w-md text-base text-ink-soft">This is a quick sample. Your real website is designed around your business.</p>
      </div>
    </div>
  );
}
