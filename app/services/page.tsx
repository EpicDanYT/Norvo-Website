import Cta from "@/components/Cta";
import Faq from "@/components/Faq";
import Included from "@/components/Included";
import { Rise } from "@/components/Motion";
import PackageStage from "@/components/PackageStage";
import ProcessStage from "@/components/ProcessStage";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "/services/",
  "Website packages from A$500",
  "One-page websites from A$500 and sites of up to five pages from A$900. See what is included, how the process works and how long it takes."
);

export default function Services() {
  return (
    <main id="main">
      <section className="glow on-tint under-nav" style={{ "--g": "#BC984E" } as React.CSSProperties}>
        <div className="wrap py-12 sm:pb-24 sm:pt-14">
          <h1 className="display max-w-4xl text-5xl sm:text-7xl"><Rise text="One page, or up to five" /></h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-white">Choose a package to see what you get. You agree a fixed price on the free call.</p>
          <PackageStage />
        </div>
      </section>

      <section className="wrap py-16 sm:py-24">
        <h2 className="display max-w-3xl text-4xl sm:text-6xl">Every website includes</h2>
        <Included />
      </section>

      <section className="wrap py-16 sm:py-24">
        <h2 className="display max-w-3xl text-4xl sm:text-6xl">From first message to launch</h2>
        <ProcessStage />
      </section>

      <section className="wrap grid gap-10 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <div className="lg:sticky lg:top-32">
            <h2 className="display text-4xl sm:text-6xl">Common questions</h2>
            <p className="body-text mt-5 max-w-sm">These answers cover price, timing and ownership. You can ask anything else on the free call.</p>
          </div>
        </div>
        <Faq />
      </section>

      <Cta title="Get your fixed price" body="The first call takes about 15 minutes. It is free and you are under no obligation." />
    </main>
  );
}
