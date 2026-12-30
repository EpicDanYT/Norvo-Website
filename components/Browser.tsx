// The browser window used around every website picture.
export default function Browser({ url, badge, children, className = "" }: {
  url: string; badge?: string; children: React.ReactNode; className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-2xl on-dark bg-screen shadow-[0_40px_80px_-30px_rgba(33,31,29,0.5)] ring-1 ring-white/15 ${className}`}>
      <div className="flex items-center gap-1.5 px-3 py-2.5">
        {[0, 1, 2].map((d) => <span key={d} aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-white/20" />)}
        <span className="ml-2 truncate rounded bg-white/10 px-2 py-1 text-xs text-white">{url}</span>
        {badge && <span className="ml-auto shrink-0 rounded-full bg-amber px-2.5 py-0.5 text-xs font-semibold text-night">{badge}</span>}
      </div>
      {children}
    </div>
  );
}
