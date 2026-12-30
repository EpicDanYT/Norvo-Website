"use client";
import Link from "next/link";
import { useState } from "react";
import { packages, packageSlug } from "@/content/site";

const pages = ["Home", "About", "Services", "Gallery", "Contact"];
// Where each page sits when all five are fanned out: x (%), y (%), turn (deg)
const fan = [[0, 0, 0], [-50, 6, -8], [50, 6, 8], [-90, 20, -16], [90, 20, 16]];

function Page({ i }: { i: number }) {
  const bar = "rounded-full bg-[#1A1C20]/15";
  return (
    <div className="flex h-full flex-col gap-[6%] p-[9%]" aria-hidden="true">
      <span className="text-sm font-semibold text-[#1A1C20] sm:text-base">{pages[i]}</span>
      {i === 0 && <><span className="h-[38%] rounded-lg bg-[#23645C]" /><span className={`h-2 w-4/5 ${bar}`} /><span className={`h-2 w-3/5 ${bar}`} /><span className="h-[9%] w-1/2 rounded-full bg-[#23645C]" /></>}
      {i === 1 && <><span className="mx-auto aspect-square w-1/2 rounded-full bg-[#BC984E]" />{[90, 100, 70].map((n) => <span key={n} className={`h-2 ${bar}`} style={{ width: `${n}%` }} />)}</>}
      {i === 2 && [0, 1, 2].map((n) => <span key={n} className="flex items-center gap-[6%]"><span className="aspect-square w-[24%] rounded-md bg-[#879681]" /><span className={`h-2 flex-1 ${bar}`} /></span>)}
      {i === 3 && <span className="grid flex-1 grid-cols-2 gap-[6%]">{["#C3C6BF", "#879681", "#BC984E", "#23645C"].map((c) => <span key={c} className="rounded-md" style={{ background: c }} />)}</span>}
      {i === 4 && <>{[0, 1, 2].map((n) => <span key={n} className="h-[13%] rounded-md border-2 border-[#1A1C20]/15" />)}<span className="h-[11%] rounded-full bg-[#23645C]" /></>}
    </div>
  );
}

// Choosing a package folds the pages into one, or fans out all five.
export default function PackageStage() {
  const [pick, setPick] = useState(1);
  const count = pick ? pages.length : 1;
  return (
    <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
      <fieldset className="order-2 space-y-4 lg:order-1">
        <legend className="sr-only">Compare packages</legend>
        {packages.map((p, i) => (
          <div key={p.name} className={`rounded-3xl border p-6 transition-colors duration-500 sm:p-8 ${i === pick ? "border-accent bg-ink" : "border-white/15 bg-ink/20 hover:border-white/40"}`}>
            <label className="block cursor-pointer">
              <input type="radio" name="package-view" checked={i === pick} onChange={() => setPick(i)} className="peer sr-only" />
              <span className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 rounded peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent">
                <span className="text-2xl font-semibold text-white">{p.name}</span>
                <span className="display text-4xl text-accent sm:text-5xl">{p.price}</span>
              </span>
              <span className="mt-4 block text-lg leading-relaxed text-white">{p.body}</span>
            </label>
            <Link href={`/contact/?package=${packageSlug(p.name)}`} className={`mt-6 ${i === pick ? "btn-amber" : "btn border border-white/30 text-white hover:border-white"}`}>
              Get a quote<span className="sr-only"> for {p.name.toLowerCase()}</span>
            </Link>
          </div>
        ))}
      </fieldset>
      <div className="relative order-1 mx-auto h-[56vw] max-h-[30rem] w-full sm:h-[26rem] lg:order-2 lg:h-[30rem]" role="img" aria-label={pick ? "Five website pages: home, about, services, gallery and contact" : "One website page"}>
        {pages.map((p, i) => {
          const [x, y, r] = i < count ? fan[i] : [0, 0, 0];
          const size = count === 1 ? 1.12 : 0.92;
          return (
            <div
              key={p}
              className="absolute left-1/2 top-[6%] aspect-[3/4] w-[31%] overflow-hidden rounded-xl bg-[#F5F3EE] shadow-[0_24px_50px_-18px_rgba(33,31,29,0.5)] transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] sm:w-[36%]"
              style={{ transform: `translate(calc(-50% + ${x}%), ${y}%) rotate(${r}deg) scale(${size})`, zIndex: 5 - i, transitionDelay: `${i * 45}ms` }}
            >
              <Page i={i} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
