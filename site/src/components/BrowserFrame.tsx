import Image from "next/image";
import type { Shot } from "@/content/projects";

/** A desktop screenshot inside a minimal browser window. */
export default function BrowserFrame({
  shot,
  className = "",
  priority = false,
  sizes = "(min-width: 1024px) 900px, 95vw",
}: {
  shot: Shot;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-line-strong bg-elev shadow-[0_30px_60px_-25px_rgb(0_0_0/0.45)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
      </div>
      <div className="relative aspect-video">
        <Image src={shot.src} alt={shot.alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}
