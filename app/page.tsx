import { Unmask, CountText } from "@/components/Motion";
import Image from "next/image";
import Link from "next/link";
import { promises, work, advantages } from "@/content/site";
import Cta from "@/components/Cta";
import Reveal from "@/components/Reveal";
import ProjectShowcase from "@/components/ProjectShowcase";
import SampleSite from "@/components/SampleSite";
import ScrollHero from "@/components/ScrollHero";
import Questions from "@/components/Questions";
import Thread from "@/components/Thread";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "/",
  "Voltion: Websites for local businesses in Australia",
  "Voltion designs and builds websites for local businesses across Australia, from A$500. Book a free 15 minute call and get a fixed quote."
);

export default function Home() {
  return (
    <main id="main">
      <ScrollHero />

      <div className="relative">
      <Thread />
      <ProjectShowcase />

      {/* What customers ask, and how a website answers */}
      <section className="wrap py-16 sm:py-28">
        <h2 className="display max-w-3xl text-4xl sm:text-6xl">What customers want to know before they visit</h2>
        <p className="body-text mt-4 max-w-2xl">If they can't find the answer online, they may choose somewhere else. Tap a question to see how a website answers it.</p>
        <Questions />
        <Link href="/about/" className="mt-12 inline-flex items-center gap-4 text-lg font-semibold text-white underline decoration-amber decoration-2 underline-offset-8 hover:text-accent">
          <Image src="/daniel.webp" alt="" width={800} height={800} className="h-14 w-14 rounded-full object-cover" />
          Meet Daniel Ooi, who builds your site
        </Link>
      </section>

      {/* Why bother with a website at all */}
      <section className="wrap pb-14 sm:pb-20">
        <h2 className="display max-w-2xl text-3xl sm:text-4xl">Why your business needs a website</h2>
        <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-3">
          {advantages.map((a, i) => (
            <Reveal key={a.title} delay={i * 80}>
              <li>
                <h3 className="text-xl font-semibold text-white">{a.title}</h3>
                <p className="mt-2 body-text"><CountText text={a.body} /></p>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Try a sample site */}
      <section id="try-it" className="on-tint scroll-mt-20 bg-[#C3C6BF] py-14 sm:py-24">
        <div className="wrap">
          <h2 className="display max-w-3xl text-4xl sm:text-6xl">See your business as a website</h2>
          <p className="body-text mt-4 max-w-2xl">Type your name, then choose your business, a colour and a look. The sample changes as you go.</p>
          <SampleSite />
        </div>
      </section>


      {/* Promises — NORVO, condensed */}
      <section className="py-14 sm:py-20">
        <div className="wrap">
          <h2 className="display max-w-3xl text-4xl sm:text-5xl">What your website includes</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <li>
                  <div className="flex items-baseline gap-3">
                    <span className="display text-4xl text-accent transition-transform hover:-translate-y-0.5">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="text-2xl font-semibold text-white">{p.title}</h3>
                  </div>
                  <p className="mt-3 body-text">{p.body}</p>
                </li>
              </Reveal>
            ))}
          </ul>
          <Link href="/services/" className="mt-10 inline-block text-sm font-semibold text-accent hover:underline">
            See the full process →
          </Link>
        </div>
      </section>

      {/* Recent work — browser-mockup showcase */}
      <section className="wrap pb-14 sm:pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="display max-w-xl text-4xl sm:text-6xl">Demo websites</h2>
            <p className="mt-2 text-sm text-ink-soft">These businesses are made up, but the websites work. Open one and try it.</p>
          </div>
          <Link href="/projects/" className="text-sm font-semibold text-accent hover:underline">
            See all projects →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {work.map((w, i) => (
            <Reveal key={w.name} delay={i * 80}>
              <a
                href={w.href}
                target="_blank"
                rel="noreferrer"
                className="group block overflow-hidden rounded-2xl border border-line bg-white/[0.02] transition-colors hover:border-accent/50"
              >
                <div className="flex items-center gap-1.5 border-b border-line bg-white/[0.03] px-3 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="ml-2 truncate rounded bg-white/5 px-2 py-1 text-[11px] text-ink-soft">
                    {w.href.replace("https://", "")}
                  </span>
                </div>
                <div className="overflow-hidden">
                  <Unmask><Image
                    src={w.desktop}
                    alt={`${w.name} website homepage`}
                    width={1400}
                    height={924}
                    className="w-full transition-transform duration-300 group-hover:scale-[1.03]"
                  /></Unmask>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-white">{w.name}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{w.kind}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      </div>

      <Cta title="Tell Voltion what you do" body="The first call takes about 15 minutes. It is free and you are under no obligation." />
    </main>
  );
}
