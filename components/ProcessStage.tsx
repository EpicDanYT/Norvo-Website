"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaPhone } from "react-icons/fa6";
import { steps, work } from "@/content/site";
import { Blocks, WIRE, SALON } from "@/components/Blocks";
import Browser from "@/components/Browser";

const salon = work[2];
const urls = ["New enquiry", "Free call, 15 minutes", "Building", "Your review", "yourbusiness.com.au"];

// The steps scroll past while one browser window shows what happens in each.
export default function ProcessStage() {
  const list = useRef<HTMLOListElement>(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const line = innerHeight * (innerWidth < 1024 ? 0.72 : 0.55);
        const items = [...(list.current?.children ?? [])];
        setNow(Math.max(0, items.filter((li) => li.getBoundingClientRect().top < line).length - 1));
      });
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);

  const scene = (show: boolean) => `absolute inset-0 transition-opacity duration-500 ${show ? "opacity-100" : "opacity-0"}`;

  return (
    <div className="mt-8 grid lg:grid-cols-2 lg:gap-16">
      <div className="sticky top-16 z-10 -mx-6 self-start bg-paper px-6 pb-5 pt-4 sm:top-20 sm:mx-0 sm:px-0 lg:top-[calc(50vh-11rem)] lg:order-2 lg:bg-transparent lg:p-0" aria-hidden="true">
        <Browser url={urls[now]} badge={now === 4 ? "Live" : `Step ${now + 1} of ${steps.length}`}>
          <div className="relative aspect-[1400/924] overflow-hidden on-dark bg-screen">
            <div className={`${scene(now === 0)} grid place-items-center p-[8%]`}>
              <p className="max-w-[20ch] rounded-3xl rounded-br-md bg-amber px-6 py-5 text-lg font-semibold leading-snug text-night sm:text-2xl">We run a café and we don&apos;t have a website yet.</p>
            </div>
            <div className={`${scene(now === 1)} flex flex-col items-center justify-center gap-5 sm:gap-8`}>
              <span className="call-ring grid h-16 w-16 place-items-center rounded-full bg-amber text-night sm:h-24 sm:w-24"><FaPhone className="h-6 w-6 sm:h-9 sm:w-9" /></span>
              <span className="flex flex-wrap justify-center gap-2">{["Goals", "Pages", "Design", "Quote"].map((t) => <span key={t} className="rounded-full border border-white/30 px-3 py-1 text-sm text-white sm:px-4 sm:py-2 sm:text-lg">{t}</span>)}</span>
            </div>
            <div className={scene(now >= 2)}>
              <Blocks c={WIRE} />
              <div className={`absolute inset-0 transition-[clip-path] delay-300 duration-[1400ms] ease-out ${now >= 2 ? "[clip-path:inset(0)]" : "[clip-path:inset(0_100%_0_0)]"}`}><Blocks c={SALON} /></div>
            </div>
            <div className={scene(now >= 3)}>
              <Image src={salon.desktop} alt="" width={1400} height={924} className="h-full w-full" />
            </div>
            <div className={scene(now === 3)}>
              {[["Make this photo bigger", "right-[6%] top-[30%]"], ["Add our Sunday hours", "bottom-[8%] left-[6%]"]].map(([t, at], i) => (
                <span key={t} className={`absolute ${at} flex items-center gap-2 rounded-full bg-ink py-1.5 pl-1.5 pr-4 text-xs font-semibold text-white shadow-xl sm:text-base`}>
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-amber text-night sm:h-8 sm:w-8">{i + 1}</span>{t}
                </span>
              ))}
            </div>
          </div>
        </Browser>
      </div>
      <ol ref={list} className="lg:order-1 lg:pb-[18vh]">
        {steps.map((s, i) => (
          <li key={s.title} className={`flex min-h-[46vh] flex-col justify-center transition-opacity duration-500 lg:min-h-[58vh] ${i === now ? "opacity-100" : "opacity-45"}`}>
            <span className="display text-6xl text-accent sm:text-8xl">{i + 1}</span>
            <h3 className="display mt-4 text-3xl sm:text-5xl">{s.title}</h3>
            <p className="body-text mt-4 max-w-md">{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
