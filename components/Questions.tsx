"use client";
import { useState } from "react";
import { FaLocationDot } from "react-icons/fa6";
import { questions } from "@/content/site";

const row = "flex items-baseline justify-between gap-3 border-b border-[#1A1C20]/10 py-2.5";

// What the example phone shows for each question, in the same order as `questions`.
const screens = [
  <div key="hours">
    <p className="text-2xl font-semibold">Opening hours</p>
    <p className="mt-2 inline-block rounded-full bg-[#23645C] px-3 py-1 text-sm font-semibold text-[#F6F2E9]">Open now until 9pm</p>
    <div className="mt-3 text-[15px]">
      {[["Mon", "Closed"], ["Tue to Thu", "5pm to 9pm"], ["Fri", "5pm to 10pm"], ["Sat", "12pm to 10pm"], ["Sun", "12pm to 9pm"]].map(([d, h]) => (
        <p key={d} className={`${row} ${d === "Sun" ? "font-semibold" : ""}`}><span>{d}</span><span>{h}</span></p>
      ))}
    </div>
  </div>,
  <div key="menu">
    <p className="text-2xl font-semibold">Dinner menu</p>
    <div className="mt-3 text-[15px]">
      {[["Garlic bread", "$9"], ["Pumpkin ravioli", "$26"], ["Roast chicken", "$29"], ["Grilled fish", "$32"], ["Lemon tart", "$14"]].map(([d, p]) => (
        <p key={d} className={row}><span>{d}</span><span className="font-semibold">{p}</span></p>
      ))}
    </div>
    <p className="mt-3 text-sm">Vegetarian and gluten free options</p>
  </div>,
  <div key="map">
    <p className="text-2xl font-semibold">Find us</p>
    <div className="relative mt-3 h-40 overflow-hidden rounded-xl bg-[#DDE3D8]">
      <svg viewBox="0 0 240 160" className="h-full w-full" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#FBF9F4" strokeWidth="9"><path d="M-10 50 250 20M-10 125 250 100M60-10 85 170M175-10 190 170" /><path d="M-10 90 250 62" strokeWidth="16" /></svg>
      <FaLocationDot className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-full text-[#A8321F]" />
    </div>
    <p className="mt-3 text-[15px] font-semibold">12 Example Street</p>
    <p className="text-sm">Two minutes from the station</p>
    <p className="mt-3 rounded-full bg-[#23645C] py-2.5 text-center text-sm font-semibold text-[#F6F2E9]">Get directions</p>
  </div>,
];

// Pick a customer question and the phone shows how a website answers it.
export default function Questions() {
  const [pick, setPick] = useState(0);
  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:gap-16">
      <ul className="border-t border-line">
        {questions.map((q, i) => (
          <li key={q.ask} className="border-b border-line">
            <button type="button" aria-pressed={i === pick} onClick={() => setPick(i)} className="group block w-full py-4 text-left sm:py-6">
              <span className={`display block text-2xl transition-[transform,color] duration-500 sm:text-4xl lg:text-5xl ${i === pick ? "translate-x-2 !text-accent" : "group-hover:translate-x-1"}`}>{q.ask}</span>
              <span className={`grid transition-[grid-template-rows] duration-500 ${i === pick ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <span className="overflow-hidden"><span className="block max-w-lg translate-x-2 pr-3 pt-3 text-lg leading-relaxed text-ink-soft">{q.answer}</span></span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="mx-auto w-full max-w-[19rem]">
        <div role="img" aria-label={`Example restaurant website on a phone. ${questions[pick].answer}`} className="overflow-hidden rounded-[2.25rem] border-[10px] border-[#33312E] bg-[#FBF9F4] text-[#1A1C20] shadow-[0_40px_70px_-25px_rgba(33,31,29,0.5)]">
          <div className="flex items-center justify-between bg-[#BC984E] px-5 py-3 font-semibold text-[#211F1D]"><span>Family Kitchen</span><span className="space-y-1">{[0, 1, 2].map((n) => <span key={n} className="block h-0.5 w-5 bg-[#211F1D]" />)}</span></div>
          <div key={pick} className="sample-in h-[23rem] px-5 py-5">{screens[pick]}</div>
        </div>
        <p className="mt-4 text-center text-sm text-ink-soft">Example website for a made-up restaurant</p>
      </div>
    </div>
  );
}
