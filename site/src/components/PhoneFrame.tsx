import Image from "next/image";
import type { Shot } from "@/content/projects";

export default function PhoneFrame({
  shot,
  className = "",
  priority = false,
  sizes = "(min-width: 1024px) 260px, 45vw",
}: {
  shot: Shot;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={`relative aspect-[9/20] overflow-hidden rounded-[1.6rem] border-[5px] border-[#1b1c19] bg-[#1b1c19] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)] ${className}`}
    >
      <Image
        src={shot.src}
        alt={shot.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="rounded-[1.25rem] object-cover object-top"
      />
    </div>
  );
}
