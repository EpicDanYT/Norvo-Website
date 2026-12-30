import Link from "next/link";
import { packages, packageSlug } from "@/content/site";

// The two packages with their starting prices. Each button opens the contact form with that package chosen.
export default function PackageCards() {
  return (
    <ul className="mt-7 grid gap-4 sm:gap-5 sm:grid-cols-2">
      {packages.map((p) => (
        <li key={p.name} className="on-tint flex flex-col rounded-3xl bg-[#ECE6D9] p-6 sm:p-8">
          <h3 className="text-2xl font-semibold text-white">{p.name}</h3>
          <p className="display mt-2 text-4xl sm:text-5xl lg:text-6xl">{p.price}</p>
          <p className="mt-3 text-lg leading-relaxed text-ink-soft">{p.body}</p>
          <div className="mt-auto pt-5">
            <Link href={`/contact/?package=${packageSlug(p.name)}`} className="btn-amber">
              Get a quote<span className="sr-only"> for {p.name.toLowerCase()}</span>
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
