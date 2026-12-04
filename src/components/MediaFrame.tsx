import Image from "next/image";
import type { MediaSlot } from "@/content/portfolio";
import { publicFileExists } from "@/lib/publicFile";
import { Cursor, Sparkle } from "./Ornaments";

const ASPECT = {
  landscape: "aspect-[4/3]",
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  wide: "aspect-[16/9]",
} as const;

// Placeholder panels rotate through the stationery palette.
const PLACEHOLDER_THEMES = [
  { bg: "bg-accent", text: "text-paper", sparkle: "var(--color-highlight)" },
  { bg: "bg-highlight", text: "text-paper", sparkle: "var(--color-pop)" },
  { bg: "bg-mat-deep", text: "text-paper", sparkle: "var(--color-highlight)" },
];

/** Column classes so a row of `count` pieces fills its width without orphans. */
export function gridCols(count: number) {
  if (count >= 6) return "sm:grid-cols-2 lg:grid-cols-3";
  if (count === 5) return "sm:grid-cols-3 lg:grid-cols-5";
  if (count === 4) return "sm:grid-cols-2 lg:grid-cols-4";
  if (count === 3) return "sm:grid-cols-3";
  if (count === 2) return "sm:grid-cols-2";
  return "";
}

type Props = {
  slot: MediaSlot;
  /** Overrides the slot's own aspect */
  aspect?: keyof typeof ASPECT;
  sizes: string;
  index?: number;
  priority?: boolean;
  /** Smaller placeholder text for thumbnails */
  compact?: boolean;
};

export default function MediaFrame({ slot, aspect, sizes, index = 0, priority, compact }: Props) {
  const ratio = ASPECT[aspect ?? slot.aspect ?? "landscape"];
  const alt = slot.alt ?? slot.label;
  const frame = `relative w-full overflow-hidden rounded-md ${ratio}`;

  if (publicFileExists(slot.src)) {
    if (slot.kind === "video") {
      return (
        <figure className={`${frame} bg-ink`}>
          {/* No autoplay: the visitor starts it, which also respects reduced-motion preferences. */}
          <video
            src={slot.src}
            controls
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={alt}
            className="h-full w-full object-cover"
          />
        </figure>
      );
    }
    return (
      <figure className={`${frame} ${slot.fit === "contain" ? "bg-white" : "bg-paper-line"}`}>
        <Image
          src={slot.src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={slot.fit === "contain" ? "object-contain" : "object-cover"}
        />
      </figure>
    );
  }

  const theme = PLACEHOLDER_THEMES[index % PLACEHOLDER_THEMES.length];
  return (
    <figure className={`${frame} grid place-items-center ${theme.bg} ${theme.text}`}>
      <Sparkle className="absolute left-[7%] top-[9%] size-7" color={theme.sparkle} />
      <Sparkle className="absolute bottom-[12%] right-[9%] size-4" color={theme.sparkle} />
      {!compact ? <Cursor className="absolute bottom-[10%] left-[12%] w-7" /> : null}
      <figcaption className="relative px-5 text-center">
        <span className={`pixel-title block ${compact ? "text-lg" : "text-[clamp(1.2rem,2.2vw,1.7rem)]"}`}>
          {slot.label}
        </span>
        {!compact ? (
          <span className="mt-2 block text-[0.8rem] font-semibold opacity-85">
            {slot.kind === "video" ? "Vidéo à ajouter" : "Image à ajouter"} : <code>public{slot.src}</code>
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
