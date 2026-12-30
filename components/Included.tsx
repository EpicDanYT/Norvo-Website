import Image from "next/image";
import { FaEnvelope, FaKey, FaMagnifyingGlass } from "react-icons/fa6";
import { promises, work } from "@/content/site";
import Reveal from "@/components/Reveal";

const [, ironbark, salon] = work;

// A small picture for each promise, in the same order as `promises` in content/site.ts.
const pictures = [
  <div key="fit" className="relative mx-auto w-full max-w-lg pb-6 pr-10">
    <Image src={ironbark.desktop} alt="" width={1400} height={924} className="w-full rounded-xl ring-1 ring-white/20" />
    <Image src={ironbark.mobile} alt="" width={520} height={988} className="absolute bottom-0 right-0 w-[24%] rounded-lg ring-2 ring-ink" />
  </div>,
  <div key="search" className="w-full max-w-md">
    <div className="flex items-center gap-3 rounded-full bg-[#F5F3EE] px-5 py-3.5 text-[#1A1C20]"><FaMagnifyingGlass aria-hidden="true" className="h-4 w-4 opacity-60" />hair salon newtown</div>
    <div className="mt-3 rounded-2xl bg-[#F5F3EE] p-5 text-[#1A1C20]">
      <p className="text-sm opacity-70">{salon.href.replace("https://", "")}</p>
      <p className="mt-1 text-xl font-semibold text-[#23645C]">Salon Mara, hair salon in Newtown</p>
      <p className="mt-1 text-base opacity-80">Cuts, colour and prices. Book your appointment online.</p>
    </div>
  </div>,
  <div key="mail" className="w-full max-w-sm">
    <div className="rounded-2xl bg-[#F5F3EE] p-5 text-[#1A1C20] shadow-[0_24px_50px_-18px_rgba(33,31,29,0.5)]">
      <p className="flex items-center gap-3 font-semibold"><span className="grid h-10 w-10 place-items-center rounded-full bg-amber"><FaEnvelope aria-hidden="true" className="h-4 w-4" /></span>New message from your website</p>
      <p className="mt-3 text-lg">Hi, are you open this Saturday? I would like to book for four people.</p>
    </div>
  </div>,
  <div key="own" className="flex w-full max-w-lg items-center gap-4 rounded-full bg-[#F5F3EE] p-3 pl-7 text-[#1A1C20]">
    <span className="min-w-0 flex-1 truncate text-xl font-semibold sm:text-2xl">yourbusiness.com.au</span>
    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-amber"><FaKey aria-hidden="true" className="h-5 w-5" /></span>
  </div>,
];
const panels = [["#23645C", "on-dark"], ["#BC984E", "on-tint"], ["#879681", "on-tint"], ["#C3C6BF", "on-tint"]];

export default function Included() {
  return (
    <ul className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-5">
      {promises.map((p, i) => (
        <li key={p.title} className={i === 0 || i === 3 ? "lg:col-span-3" : "lg:col-span-2"}>
          <Reveal className="h-full">
            <div className={`glow-panel ${panels[i][1]} flex h-full flex-col rounded-[2rem] p-7 sm:p-10`} style={{ "--g": panels[i][0] } as React.CSSProperties}>
              <div className="grid min-h-[15rem] flex-1 place-items-center" aria-hidden="true">{pictures[i]}</div>
              <h3 className="mt-9 text-3xl font-semibold text-white">{p.title}</h3>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-white">{p.body}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
