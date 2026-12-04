import { galleries, projects, type MediaSlot } from "@/content/portfolio";
import MediaFrame from "./MediaFrame";
import { BinderClip, SectionTitle } from "./Ornaments";

type Entry = { id: string; title: string; subtitle: string; thumb?: MediaSlot };

// Cards sit slightly askew on the mat and straighten when pointed at.
const TILTS = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "rotate-[-1.5deg]", "rotate-[1.5deg]"];

export default function Contents() {
  const entries: Entry[] = [
    ...projects.map((p) => ({ id: p.id, title: p.title, subtitle: p.kind, thumb: p.media[0] })),
    ...galleries.map((g) => ({ id: g.id, title: g.title, subtitle: g.description, thumb: g.slots[0] })),
    { id: "parcours", title: "Parcours", subtitle: "Formation, stages et compétences." },
  ];

  return (
    <section id="sommaire" aria-labelledby="sommaire-title" className="px-4 py-14 md:px-8">
      <div className="mx-auto max-w-[1180px]">
        <SectionTitle id="sommaire-title">SOMMAIRE</SectionTitle>
        <ol className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map((e, i) => (
            <li key={e.id}>
              <a href={`#${e.id}`} className="group block rounded-sm">
                <div
                  className={`paper paper-holes px-4 pb-5 pt-11 transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:rotate-0 group-focus-visible:rotate-0 ${TILTS[i % TILTS.length]}`}
                >
                  <BinderClip className="absolute -top-7 left-1/2 w-14 -translate-x-1/2" />
                  {e.thumb ? (
                    <MediaFrame slot={e.thumb} aspect="landscape" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" index={i} compact />
                  ) : (
                    <div className="grid aspect-[4/3] place-items-center rounded-md bg-highlight">
                      <span className="pixel-title text-3xl text-paper">CV</span>
                    </div>
                  )}
                  <p className="pixel-title mt-4 text-2xl text-pop">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-1 text-xl font-extrabold leading-tight first-letter:uppercase group-hover:text-accent">{e.title}</p>
                  <p className="mt-1 text-[0.9rem] text-muted">{e.subtitle}</p>
                </div>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
