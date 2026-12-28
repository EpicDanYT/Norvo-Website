import { Unmask } from "@/components/Motion";
import Image from "next/image";
import Link from "next/link";
import { clientWork } from "@/content/site";

export default function ProjectShowcase() {
  const client = clientWork[0];

  return (
    <>
    <section className="wrap py-14 sm:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="display text-4xl sm:text-6xl">Client work</h2>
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

      <div className="mx-auto mt-6 max-w-3xl">
        <h3 className="text-2xl font-semibold text-white">{client.name}</h3>
        <p className="mt-1 text-sm text-ink-soft">{client.kind}</p>
        <a href={client.href} target="_blank" rel="noreferrer" className="btn-ghost mt-5 inline-flex">
          Visit the live site
        </a>
      </div>
    </section>

    <section className="wrap pb-14 sm:pb-20">
      <h2 className="display text-4xl sm:text-6xl">Testimonials</h2>
      <figure className="mt-8 max-w-3xl rounded-2xl border border-line p-6 sm:p-8">
        <p className="text-xl text-white">{client.feedback}</p>
        <figcaption className="mt-4 text-sm font-semibold text-amber">{client.name}, Kuala Lumpur</figcaption>
      </figure>
    </section>
    </>
  );
}
