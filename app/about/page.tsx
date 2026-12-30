import Image from "next/image";
import Link from "next/link";
import Cta from "@/components/Cta";
import { Rise, CountText } from "@/components/Motion";
import Reveal from "@/components/Reveal";
import ShopStreet from "@/components/ShopStreet";
import StoryWords from "@/components/StoryWords";
import { about } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "/about/",
  "About Daniel Ooi, web designer in Sydney",
  "Meet Daniel Ooi, the web designer behind Voltion. The same person takes your call, builds your site and hands it over at launch."
);

export default function About() {
  return (
    <main id="main">
      <section className="glow on-tint under-nav" style={{ "--g": "#879681" } as React.CSSProperties}>
        <div className="wrap grid items-center gap-12 py-14 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-10">
          <div>
            <h1 className="display text-[15vw] sm:text-8xl"><Rise text={about.heading} /></h1>
            <div className="mt-8 max-w-xl space-y-4 text-lg leading-relaxed text-white">
              {about.intro.map((p, i) => <p key={p} className={i === 0 ? "text-xl font-semibold leading-snug sm:text-2xl" : ""}>{p}</p>)}
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact/" className="btn-amber">Get a free quote</Link>
              <Link href="/projects/" className="btn border border-white/40 text-white hover:border-white">See the work</Link>
            </div>
          </div>
          <figure className="mx-auto w-full max-w-md lg:max-w-none">
            <Image src="/daniel.webp" alt="Daniel Ooi, founder of Voltion" width={800} height={800} priority className="aspect-[4/5] max-h-[70vh] w-full rounded-[2rem] object-cover shadow-[0_50px_90px_-30px_rgba(33,31,29,0.5)]" />
            <figcaption className="mt-4 text-lg font-semibold text-white">Daniel Ooi, <span className="font-normal">founder of Voltion</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap py-20 sm:py-32">
        <StoryWords text={about.belief} className="display max-w-5xl text-4xl !leading-[1.08] sm:text-6xl lg:text-7xl" />
        <p className="body-text mt-10 max-w-2xl">{about.why}</p>
      </section>

      <section className="on-night bg-paper py-20 sm:py-32">
        <div className="wrap">
        <div className="grid items-end gap-x-12 gap-y-4 lg:grid-cols-[auto_1fr]">
          <p className="display text-8xl sm:text-[11rem]"><CountText text={about.story.figure} /></p>
          <div className="lg:pb-5">
            <h2 className="max-w-xl text-2xl font-semibold leading-snug text-white sm:text-3xl">{about.story.body}</h2>
            <p className="mt-3 text-base text-ink-soft">Each dark shop has no website. {about.story.source}</p>
          </div>
        </div>
        <div className="mt-12"><ShopStreet dark={parseInt(about.story.figure)} /></div>
        <div className="mt-20 grid items-end gap-x-12 gap-y-4 lg:grid-cols-[1fr_auto]">
          <div className="order-2 lg:order-1 lg:pb-5">
            <h2 className="max-w-2xl text-2xl font-semibold leading-snug text-white sm:text-3xl">{about.stat.body}</h2>
            <p className="mt-3 text-base text-ink-soft">{about.stat.source}</p>
          </div>
          <p className="display order-1 text-8xl sm:text-[11rem] lg:order-2"><CountText text={about.stat.figure} /></p>
        </div>
        </div>
      </section>

      <section className="wrap py-20 sm:py-32">
        <h2 className="display max-w-3xl text-4xl sm:text-6xl">How it is to work with me</h2>
        <ul className="mt-10">
          {about.points.map((p) => (
            <li key={p.title} className="border-t border-line py-8 sm:py-10">
              <Reveal className="grid gap-3 lg:grid-cols-2 lg:gap-12">
                <h3 className="text-3xl font-semibold text-white sm:text-4xl">{p.title}</h3>
                <p className="body-text">{p.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <Cta title="Tell me about your business" body="The first call takes about 15 minutes. It is free and you are under no obligation." />
    </main>
  );
}
