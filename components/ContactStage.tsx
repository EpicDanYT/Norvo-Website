"use client";
import { useEffect, useRef, useState } from "react";
import ContactForm from "@/components/ContactForm";

const replies = [
  "Voltion aims to reply within one business day.",
  "Next is a free 15 minute call about your goals, pages and design.",
  "You agree a fixed price before any work starts.",
];

// The form on one side. On the other, the visitor's own message builds up as they type.
export default function ContactStage() {
  const box = useRef<HTMLDivElement>(null);
  const [v, setV] = useState<Record<string, string>>({});
  const read = () => {
    const form = box.current?.querySelector("form");
    if (form) setV(Object.fromEntries(new FormData(form)) as Record<string, string>);
  };
  useEffect(read, []);

  const name = v.name?.trim(), business = v.business?.trim(), message = v.message?.trim();
  const started = name || business || message || v.package;
  const intro = [name && `I'm ${name}`, business && `${name ? "" : "I'm "}from ${business}`].filter(Boolean).join(" ");

  return (
    <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">
      <div ref={box} onInput={read} className="rounded-[2rem] bg-ink p-6 sm:p-10">
        <ContactForm />
      </div>
      <div className="lg:sticky lg:top-28">
        <h2 className="text-2xl font-semibold text-white">What happens next</h2>
        <div className="mt-6 flex flex-col gap-3" >
          <div aria-hidden="true" className={`max-w-[88%] self-end whitespace-pre-line break-words rounded-3xl rounded-br-md px-6 py-4 text-lg leading-snug transition-colors duration-500 ${started ? "bg-amber text-night" : "border border-dashed border-white/40 text-white"}`}>
            {started ? (
              <>
                <span className="font-semibold">Hi Voltion{intro && `, ${intro}`}.</span>
                {v.package && <span className="block">I&apos;m interested in {v.package.toLowerCase()}.</span>}
                {message && <span className="mt-1 line-clamp-6">{message}</span>}
              </>
            ) : "Your message appears here as you type."}
          </div>
          <ol className="contents">
            {replies.map((r, i) => (
              <li key={r} className="chat-in max-w-[88%] self-start rounded-3xl rounded-bl-md bg-[#F5F3EE] px-6 py-4 text-lg leading-snug text-[#1A1C20]" style={{ animationDelay: `${500 + i * 450}ms` }}>{r}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
