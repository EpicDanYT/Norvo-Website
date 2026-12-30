import Image from "next/image";
import Link from "next/link";
import { FaCheck } from "react-icons/fa6";
import { clientWork } from "@/content/site";
import Browser from "@/components/Browser";
import { Unmask } from "@/components/Motion";

// The real client project. Honey sets off the green of the client's own site.
export default function ProjectShowcase() {
  const c = clientWork[0];
  return (
    <section className="py-14 sm:py-20" id="client-work">
      <div className="mx-auto w-full max-w-[1320px] px-3 sm:px-6">
        <div className="grid gap-10 overflow-hidden glow-panel on-tint rounded-[2rem] p-6 sm:p-12 lg:grid-cols-[5fr_6fr] lg:items-center lg:p-16" style={{ "--g": "#BC984E" } as React.CSSProperties}>
          <div>
            <h2 className="display text-4xl sm:text-6xl">{c.headline}</h2>
            <p className="mt-6 max-w-lg text-xl leading-relaxed text-white">{c.summary}</p>
            <ul className="mt-7 space-y-3 text-lg text-white">
              {c.points.map((p) => (
                <li key={p} className="flex gap-3"><FaCheck aria-hidden="true" className="mt-1.5 h-4 w-4 shrink-0 text-accent" />{p}</li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={c.href} target="_blank" rel="noreferrer" className="btn-amber">Visit the live site</a>
              <Link href="/projects/" className="btn border border-white/50 text-white hover:border-white">See all projects</Link>
            </div>
          </div>
          <div className="relative pb-10">
            <Browser url={c.href.replace(/https:\/\/(www\.)?/, "").replace(/\/$/, "")} badge="Live client site">
              <Unmask><Image src={c.desktop} alt={`Desktop view of the ${c.name} website`} width={1400} height={924} className="w-full" /></Unmask>
            </Browser>
            <div className="absolute bottom-0 right-3 w-[22%] overflow-hidden rounded-xl sm:-right-4 shadow-[0_20px_40px_-10px_rgba(33,31,29,0.5)] ring-4 ring-screen">
              <Image src={c.mobile} alt={`Phone view of the ${c.name} website`} width={520} height={988} className="w-full" />
            </div>
          </div>
        </div>
        <figure className="mx-auto mt-10 max-w-3xl px-3 text-center">
          <p className="text-2xl leading-snug text-white">{c.feedback}</p>
          <figcaption className="mt-3 text-ink-soft">Feedback from {c.name}, Kuala Lumpur</figcaption>
        </figure>
      </div>
    </section>
  );
}
