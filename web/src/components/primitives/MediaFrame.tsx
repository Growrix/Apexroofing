import Image from "next/image";
import { cn } from "@/lib/utils";

interface MediaFrameProps {
  src: string;
  alt: string;
  aspect?: "hero" | "feature" | "portrait" | "worksite" | "thumbnail" | string;
  className?: string;
  priority?: boolean;
  objectPosition?: string;
  sizes?: string;
}

const aspectMap: Record<string, string> = {
  hero: "aspect-[21/9]",
  feature: "aspect-[4/3]",
  portrait: "aspect-square",
  worksite: "aspect-[3/2]",
  thumbnail: "aspect-video",
};

/** MediaFrame — constrained image container with defined aspect ratio */
export function MediaFrame({
  src,
  alt,
  aspect = "feature",
  className,
  priority = false,
  objectPosition = "center",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
}: MediaFrameProps) {
  const aspectClass = aspectMap[aspect] ?? "";

  return (
    <div className={cn("relative overflow-hidden", aspectClass, className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition }}
      />
    </div>
  );
}
