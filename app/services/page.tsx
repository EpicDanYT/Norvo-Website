import { Rise } from "@/components/Motion";
import type { Metadata } from "next";
import Link from "next/link";
import { packages, promises, steps, site } from "@/content/site";
import FlowChart from "@/components/FlowChart";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";

export const metadata: Metadata = { title: "Services" };

export default function Services() {
  return (
    <main id="main">
      <section className="wrap py-12 sm:py-16">
        <p className="eyebrow">Services</p>
        <h1 className="display mt-4 max-w-3xl text-4xl sm:text-6xl">
          <Rise text="Website design, build and launch" />
        </h1>
        <p className="lede mt-6 max-w-2xl">
          I design your site around your business and help you publish it. You own it once I hand it over.
        </p>
      </section>

      <section className="wrap pb-14 sm:pb-20">
        <h2 className="display text-3xl sm:text-4xl">Fixed prices, one-off fee</h2>
        <ul className="mt-9 grid gap-6 sm:grid-cols-2">
          {packages.map((p) => (
            <li key={p.name} className="rounded-2xl border border-line p-6">
              <h3 className="text-2xl font-semibold text-white">{p.name}</h3>
              <p className="display mt-3 text-4xl text-amber">{p.price}</p>
              <p className="mt-3 body-text">{p.body}</p>
            </li>
          ))}
        </ul>
        <p className="body-text mt-6">I confirm your exact price on the free call. You can decide whether to go ahead before I start any work.</p>
      </section>

      <section className="border-y border-line bg-white/[0.02] py-14 sm:py-20">
        <div className="wrap">
          <h2 className="display text-3xl sm:text-4xl">What's included</h2>
          <ul className="mt-9 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <li className="group rounded-2xl border border-transparent p-1 transition-colors hover:border-line">
                  <div className="flex items-baseline gap-3">
                    <span className="display text-4xl text-amber transition-transform group-hover:-translate-y-0.5">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="text-2xl font-semibold text-white">{p.title}</h3>
                  </div>
                  <p className="mt-3 body-text">{p.body}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-14 sm:py-20">
        <h2 className="display text-3xl sm:text-4xl">How it works</h2>
        <p className="body-text mt-3 max-w-xl">The process has five steps. It starts with your enquiry and ends when I hand over your site.</p>
        <div className="mt-10">
          <FlowChart steps={steps} />
        </div>
      </section>

      <section className="border-t border-line bg-white/[0.02] py-14 sm:py-20">
        <div className="wrap">
          <h2 className="display text-3xl sm:text-4xl">Common questions</h2>
          <p className="body-text mt-3 max-w-xl">
            These answers cover price, timing and ownership. You can ask me anything else on the free call.
          </p>
          <div className="mt-10">
            <Reveal>
              <Faq />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="wrap py-14 sm:py-20">
        <div className="mt-2">
          <Link href="/contact/" className="btn-amber">Get a free quote</Link>
        </div>
      </section>
    </main>
  );
}
