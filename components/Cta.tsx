import Link from "next/link";

// Closing section on every page: an amber light rising from below.
export default function Cta({ title, body }: { title: string; body: string }) {
  return (
    <section className="cta-glow on-dark">
      <div className="wrap flex flex-col items-center py-24 text-center sm:py-36">
        <h2 className="display max-w-4xl text-5xl sm:text-7xl lg:text-8xl">{title}</h2>
        <p className="mt-6 max-w-lg text-xl leading-relaxed text-white">{body}</p>
        <Link href="/contact/" className="btn-amber mt-9 !px-9 !py-5 text-lg">Get a free quote</Link>
      </div>
    </section>
  );
}
