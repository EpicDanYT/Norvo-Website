import { Unmask } from "@/components/Motion";
import Image from "next/image";
import Link from "next/link";
import { clientWork } from "@/content/site";

export default function ProjectShowcase() {
  const client = clientWork[0];

  return (
    <section className="wrap py-14 sm:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Client work</p>
          <h2 className="display mt-3 text-3xl sm:text-4xl">{client.name}</h2>
          <p className="mt-2 text-sm text-ink-soft">{client.kind}</p>
        </div>
        <Link
          href="/projects/"
          className="text-sm font-semibold text-amber underline decoration-2 underline-offset-4"
        >
          See all projects →
        </Link>
      </div>

      <a
        href={client.href}
        target="_blank"
        rel="noreferrer"
        className="mx-auto mt-10 block max-w-3xl overflow-hidden rounded-xl border border-line bg-white/[0.02] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)] transition-colors hover:border-amber/50"
      >
        <Unmask><Image src={client.desktop} alt={`Desktop view of the ${client.name} website`} width={1400} height={924} className="w-full" /></Unmask>
      </a>

      <div className="mx-auto mt-8 max-w-3xl">
        <p className="eyebrow">Client feedback</p>
        <p className="mt-3 text-xl text-white">{client.feedback}</p>
        <a href={client.href} target="_blank" rel="noreferrer" className="btn-ghost mt-6 inline-flex">
          Visit the live site
        </a>
      </div>
    </section>
  );
}
