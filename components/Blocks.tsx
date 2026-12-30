export type Palette = { page: string; bar: string; ink: string; soft: string; accent: string; photo: string; nav: string };
export const WIRE: Palette = { page: "#F6F2E9", bar: "#ECE6D9", ink: "#C3C6BF", soft: "#DAD7CB", accent: "#C3C6BF", photo: "#E3DED0", nav: "#C3C6BF" };
export const COLOUR: Palette = { page: "#10774F", bar: "#FFFFFF", ink: "#FFFFFF", soft: "#8FC4AE", accent: "#FBAE17", photo: "#0B4D3A", nav: "#5B6660" };
export const SALON: Palette = { page: "#F7F4EF", bar: "#FFFFFF", ink: "#2A2320", soft: "#D8C9BF", accent: "#C5806A", photo: "#E5D3C8", nav: "#B9A79C" };

// The first client homepage as simple blocks, lined up with its screenshot (1400 x 924).
export function Blocks({ c }: { c: Palette }) {
  return (
    <svg viewBox="0 0 1400 924" className="block h-full w-full" aria-hidden="true">
      <rect width="1400" height="924" fill={c.page} />
      <rect width="1400" height="66" fill={c.bar} />
      <rect x="150" y="14" width="98" height="38" rx="8" fill={c.nav} />
      {[520, 609, 707, 770, 836, 914].map((x) => <rect key={x} x={x} y="27" width="56" height="12" rx="6" fill={c.nav} />)}
      <rect x="1125" y="14" width="126" height="36" rx="18" fill={c.accent} />
      <circle cx="199" cy="195" r="48" fill={c.ink} />
      {[[167, 142], [191, 144], [214, 177]].map(([y, w]) => <rect key={y} x="260" y={y} width={w} height="11" rx="5" fill={c.soft} />)}
      {[[274, 378], [371, 282], [468, 296]].map(([y, w]) => <rect key={y} x="150" y={y} width={w} height="74" rx="8" fill={c.ink} />)}
      {[[590, 490], [619, 486], [647, 330]].map(([y, w]) => <rect key={y} x="150" y={y} width={w} height="14" rx="7" fill={c.soft} />)}
      <rect x="150" y="701" width="139" height="47" rx="23" fill={c.accent} />
      <rect x="721" y="204" width="530" height="530" rx="24" fill={c.photo} />
      <path d="M760 690 930 480 1030 600 1110 520 1212 690Z" fill={c.soft} />
      <circle cx="1120" cy="330" r="42" fill={c.soft} />
    </svg>
  );
}
