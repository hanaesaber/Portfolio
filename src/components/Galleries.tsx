import { galleries, projects, type Gallery } from "@/content/portfolio";
import MediaFrame, { gridCols } from "./MediaFrame";
import { SectionTitle, Sparkle } from "./Ornaments";

const SHEET_TILTS = ["rotate-[0.5deg]", "-rotate-[0.4deg]", "rotate-[0.3deg]", "-rotate-[0.6deg]"];

function GallerySheet({ gallery, index }: { gallery: Gallery; index: number }) {
  const headingId = `galerie-${gallery.id}`;
  // A first piece without its own aspect is shown wide, the rest in a row beneath it.
  const leadWide = gallery.slots.length >= 3 && gallery.slots[0].aspect === undefined;
  const [lead, ...others] = gallery.slots;
  const grid = leadWide ? others : gallery.slots;
  // Numbering continues after the projects, matching the sommaire.
  const number = String(projects.length + index + 1).padStart(2, "0");

  return (
    <section
      id={gallery.id}
      aria-labelledby={headingId}
      className={`paper paper-holes scroll-mt-6 px-5 pb-10 pt-14 md:px-12 md:pt-16 ${SHEET_TILTS[index % SHEET_TILTS.length]}`}
    >
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <div className="flex items-end gap-4">
          <p aria-hidden="true" className="pixel-title text-[clamp(2rem,4.4vw,3rem)] text-pink">
            {number}
          </p>
          <h3
            id={headingId}
            className="pixel-title text-[clamp(1.6rem,3.8vw,2.6rem)] uppercase text-blue [text-shadow:3px_3px_0_rgb(42_95_224/0.18)]"
          >
            {gallery.title}
          </h3>
        </div>
        <p className="flex items-center gap-2 text-[0.95rem] text-muted">
          <Sparkle className="size-3.5 shrink-0" color="var(--color-sun-deep)" />
          {gallery.description}
        </p>
      </div>

      {leadWide ? (
        <div className="mt-8">
          <MediaFrame slot={lead} aspect="wide" sizes="(min-width: 1100px) 1000px, 92vw" index={index} />
        </div>
      ) : null}
      <div className={`grid items-start gap-4 ${leadWide ? "mt-4" : "mt-8"} ${gridCols(grid.length)}`}>
        {grid.map((slot, i) => (
          <MediaFrame
            key={slot.src}
            slot={slot}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 92vw"
            index={index + i + 1}
          />
        ))}
      </div>
    </section>
  );
}

export default function Galleries() {
  return (
    <section id="galerie" aria-labelledby="gallery-title" className="px-4 py-14 md:px-8">
      <div className="mx-auto max-w-[1100px]">
        <SectionTitle id="gallery-title">GALERIE</SectionTitle>
        <div className="mt-12 space-y-16">
          {galleries.map((g, i) => (
            <GallerySheet key={g.id} gallery={g} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
