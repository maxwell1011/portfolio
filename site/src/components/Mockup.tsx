import type { Mockup as Kind } from "@/content/projects";

/**
 * Drawn interface illustrations for projects that don't have
 * screenshots with sample data yet. All data shown is invented.
 * Replace with real screenshots by adding a `gallery` to the project.
 */
export default function Mockup({ kind, tint }: { kind: Kind; tint: string }) {
  if (kind === "campus") return <Campus tint={tint} />;
  return <Browser kind={kind} tint={tint} />;
}

const Bar = ({ w, o = 0.14 }: { w: string; o?: number }) => (
  <div className="h-2 rounded-full bg-current" style={{ width: w, opacity: o }} />
);

function Browser({ kind, tint }: { kind: Kind; tint: string }) {
  const title = kind === "lab" ? "Lab · Samples" : "Sales · Today";
  return (
    <div className="w-full overflow-hidden rounded-xl border border-line-strong bg-elev text-ink shadow-[0_30px_60px_-25px_rgb(0_0_0/0.4)]">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
        <span className="ml-3 h-4 flex-1 rounded bg-sunk" />
      </div>
      <div className="grid grid-cols-[64px_1fr] sm:grid-cols-[88px_1fr]">
        <aside className="space-y-2.5 border-r border-line p-3">
          <div className="mb-4 size-6 rounded-md" style={{ background: tint }} />
          {[70, 55, 80, 60, 50].map((w, i) => (
            <Bar key={i} w={`${w}%`} o={i === 1 ? 0.5 : 0.14} />
          ))}
        </aside>
        <div className="space-y-3 p-3 sm:p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium">{title}</span>
            <span className="rounded-full px-2 py-0.5 text-[9px] font-medium text-black" style={{ background: tint }}>
              {kind === "lab" ? "+ New sample" : "+ New sale"}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(kind === "lab"
              ? [["Pending", "12"], ["In lab", "28"], ["Reported", "64"]]
              : [["Sales", "GHS 4,820"], ["Items", "136"], ["Low stock", "7"]]
            ).map(([k, v]) => (
              <div key={k} className="rounded-lg border border-line p-2">
                <div className="text-[8px] text-ink-3">{k}</div>
                <div className="text-[11px] font-semibold sm:text-xs">{v}</div>
              </div>
            ))}
          </div>
          {kind === "pos" ? (
            <div className="flex h-20 items-end gap-1.5 rounded-lg border border-line p-2">
              {[40, 62, 35, 78, 55, 90, 68, 84, 50, 72].map((h, i) => (
                <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: tint, opacity: i === 5 ? 1 : 0.45 }} />
              ))}
            </div>
          ) : null}
          <div className="space-y-1.5 rounded-lg border border-line p-2">
            {(kind === "lab"
              ? [["S-0142", "Full blood count", "In lab"], ["S-0141", "Malaria RDT", "Reported"], ["S-0140", "Lipid profile", "Pending"]]
              : [["#2041", "3 items", "GHS 86.00"], ["#2040", "1 item", "GHS 12.50"], ["#2039", "5 items", "GHS 214.00"]]
            ).map(([a, b, c]) => (
              <div key={a} className="grid grid-cols-3 items-center gap-2 text-[9px] sm:text-[10px]">
                <span className="font-mono text-ink-3">{a}</span>
                <span className="text-ink-2">{b}</span>
                <span className="justify-self-end font-medium">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Campus({ tint }: { tint: string }) {
  return (
    <div className="mx-auto aspect-[9/19] w-[200px] overflow-hidden rounded-[1.6rem] border-[5px] border-[#1b1c19] bg-elev p-3 text-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)]">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[10px] font-semibold">Hi, Ama</span>
        <span className="size-5 rounded-full bg-sunk" />
      </div>
      <div className="mb-3 rounded-xl p-3 text-black" style={{ background: tint }}>
        <div className="text-[8px] opacity-70">Lunch near Science</div>
        <div className="text-xs font-semibold">Jollof + chicken</div>
        <div className="mt-2 inline-block rounded-full bg-black/85 px-2 py-0.5 text-[8px] text-white">Order · GHS 35</div>
      </div>
      <div className="mb-2 grid grid-cols-3 gap-1.5">
        {["Food", "Shop", "Services"].map((t) => (
          <div key={t} className="rounded-lg border border-line py-2 text-center text-[8px] text-ink-2">
            {t}
          </div>
        ))}
      </div>
      <div className="space-y-1.5">
        {["Hair braiding · Oguaa Hall", "Laptop repair · Casford", "Printing · SRC block"].map((t) => (
          <div key={t} className="flex items-center gap-2 rounded-lg border border-line p-1.5">
            <span className="size-5 shrink-0 rounded-md bg-sunk" />
            <span className="truncate text-[8px] text-ink-2">{t}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-full border border-line py-1.5 text-center text-[8px] text-ink-3">Pay with Paystack</div>
    </div>
  );
}
