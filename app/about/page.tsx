import { Rise, CountText } from "@/components/Motion";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { about, site } from "@/content/site";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <main id="main">
      <section className="wrap py-12 sm:py-16">
        <p className="eyebrow">About</p>
        <h1 className="display mt-4 max-w-3xl text-4xl sm:text-6xl"><Rise text={about.heading} /></h1>
        <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-10">
          <figure className="w-56 shrink-0 sm:w-72">
          <Image
            src="/daniel.jpg"
            alt="Daniel, founder of Voltion"
            width={800}
            height={800}
            priority
            className="w-full rounded-2xl border border-line"
          />
            <figcaption className="mt-3 text-lg font-semibold text-white">
              Daniel Ooi
              <span className="block text-sm font-normal text-ink-soft">Founder of Voltion</span>
            </figcaption>
          </figure>
          <p className="max-w-2xl whitespace-pre-line text-lg leading-relaxed text-ink-soft">{about.intro}</p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {[about.story, about.stat].map((item) => (
            <li key={item.figure} className="rounded-3xl border border-line bg-white/[0.02] p-8 sm:p-10">
              <span className="display text-6xl text-amber sm:text-7xl"><CountText text={item.figure} /></span>
              <p className="mt-4 text-lg leading-relaxed text-white">{item.body}</p>
              <p className="mt-3 text-sm text-ink-soft">{item.source}</p>
            </li>
          ))}
        </ul>

        <ul className="mt-6 grid gap-6 sm:grid-cols-3">
          {about.points.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <li className="h-full rounded-3xl border border-line bg-white/[0.02] p-8">
                <h3 className="text-2xl font-semibold text-white">{p.title}</h3>
                <p className="mt-2 body-text">{p.body}</p>
              </li>
            </Reveal>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/contact/" className="btn-amber">Get a free quote</Link>
          <Link href="/projects/" className="btn-ghost">See the work</Link>
        </div>
      </section>
    </main>
  );
}
