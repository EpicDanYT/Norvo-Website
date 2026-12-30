import Image from "next/image";
import Cta from "@/components/Cta";
import { Rise } from "@/components/Motion";
import ProjectStage from "@/components/ProjectStage";
import { clientWork, work } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "/projects/",
  "Website projects and demos",
  "See the website Voltion built for Itek Itek, plus demo sites for a landscaper, a Pilates studio and a hair salon."
);

const all = [...clientWork, ...work];

export default function Projects() {
  return (
    <main id="main">
      <section className="under-nav relative isolate overflow-hidden">
        <div className="wall absolute -inset-x-4 bottom-0 top-[56%] -z-10 lg:-right-[8%] lg:left-[49%] lg:top-0" aria-hidden="true">
          <div className="wall-tilt grid grid-cols-4 gap-3 sm:gap-5">
            {all.map((w) => (
              <div key={w.name} className="wall-col">
                {[0, 1].map((n) => <Image key={n} src={w.full} alt="" width={900} height={2560} loading="eager" className="mb-3 w-full rounded-lg sm:mb-5 sm:rounded-xl" />)}
              </div>
            ))}
          </div>
        </div>
        <div className="wrap flex min-h-[88vh] flex-col pt-14 lg:min-h-[calc(100vh-5rem)] lg:justify-center lg:pt-0">
          <h1 className="display max-w-xl text-6xl sm:text-8xl"><Rise text="Websites you can open and try" /></h1>
          <p className="mt-7 max-w-sm text-xl leading-relaxed text-white">One live client website and three working demos. Keep scrolling to move through each one.</p>
        </div>
      </section>

      <h2 className="sr-only">Client work</h2>
      {clientWork.map((w) => <ProjectStage key={w.name} w={w} badge="Live client site" />)}

      <section className="wrap py-20 text-center sm:py-28">
        <h2 className="display text-5xl sm:text-7xl">Demo websites</h2>
        <p className="body-text mx-auto mt-5 max-w-lg">These businesses are made up, but the websites work. They show what yours could do.</p>
      </section>
      {work.map((w, i) => <ProjectStage key={w.name} w={w} badge="Demo site" flip={i % 2 === 0} />)}

      <Cta title="Your website could be next" body="Voltion will add more projects as they launch. Tell us about yours on a free 15 minute call." />
    </main>
  );
}
