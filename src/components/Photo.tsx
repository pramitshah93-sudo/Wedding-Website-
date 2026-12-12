import Image from "next/image";
import { photoById } from "@/content/photos";

type Props = {
  id: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  preload?: boolean;
  fill?: boolean;
};

/** Renders a registered photograph with its alt text and focal point. Returns null if unpublished. */
export function Photo({ id, sizes, className = "", imgClassName = "", preload = false }: Props) {
  const p = photoById(id);
  if (!p) return null;
  return (
    <div className={className || "relative h-full w-full"}>
      <Image
        src={p.src}
        alt={p.alt}
        fill
        sizes={sizes}
        quality={80}
        preload={preload}
        loading={preload ? "eager" : "lazy"}
        fetchPriority={preload ? "high" : undefined}
        className={`object-cover ${imgClassName}`}
        style={{ objectPosition: p.focal }}
      />
    </div>
  );
}
