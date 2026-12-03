import { galleries, projects, type Gallery } from "@/content/portfolio";
import MediaFrame from "./MediaFrame";
import { SectionTitle, Sparkle } from "./Ornaments";

const SHEET_TILTS = ["rotate-[0.5deg]", "-rotate-[0.4deg]", "rotate-[0.3deg]", "-rotate-[0.6deg]"];

// Column count follows the number of pieces so each category fills its rows.
function gridCols(count: number) {
  if (count >= 4) return "sm:grid-cols-2 lg:grid-cols-4";
  if (count === 3) return "sm:grid-cols-3";
  if (count === 2) return "sm:grid-cols-2";
  return "";
}

function GallerySheet({ gallery, index }: { gallery: Gallery; index: number }) {
  const headingId = `galerie-${gallery.id}`;
  const count = gallery.slots.length;
  // A 4-piece set that mixes formats keeps its first (landscape) piece wide on large screens.
  const leadWide = count === 4 && gallery.slots[0].aspect === undefined;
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

      <div className={`mt-8 grid items-start gap-4 ${leadWide ? "sm:grid-cols-2 lg:grid-cols-3" : gridCols(count)}`}>
        {gallery.slots.map((slot, i) => (
          <div key={slot.src} className={leadWide && i === 0 ? "sm:col-span-2 lg:col-span-3" : undefined}>
            <MediaFrame
              slot={slot}
              aspect={leadWide && i === 0 ? "wide" : undefined}
              sizes={leadWide && i === 0 ? "(min-width: 1100px) 1000px, 92vw" : "(min-width: 640px) 33vw, 92vw"}
              index={index + i}
            />
          </div>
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
