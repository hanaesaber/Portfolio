import { profile } from "@/content/portfolio";
import { SectionTitle, SubHead } from "./Ornaments";

export default function Parcours() {
  return (
    <section id="parcours" aria-labelledby="parcours-title" className="scroll-mt-6 px-4 py-14 md:px-8">
      <div className="mx-auto max-w-[1100px]">
        <SectionTitle id="parcours-title">PARCOURS</SectionTitle>

        <div className="paper paper-holes mt-12 -rotate-[0.4deg] px-5 pb-12 pt-16 md:px-12 md:pt-20">
          <div className="grid gap-12 md:grid-cols-2 md:gap-x-14">
            <div>
              <SubHead>Formation</SubHead>
              <ol className="mt-5 space-y-5 border-l-2 border-dashed border-accent/40 pl-5">
                {profile.education.map((e, i) => (
                  <li key={i} className="relative">
                    <span aria-hidden="true" className="absolute -left-[1.6rem] top-1.5 size-2.5 bg-pop" />
                    <p className="text-[0.85rem] font-bold text-accent">{e.years}</p>
                    <p className="font-extrabold leading-snug">{e.degree}</p>
                    <p className="text-muted">{e.school}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <SubHead>Stages et expérience</SubHead>
              <ol className="mt-5 space-y-5 border-l-2 border-dashed border-accent/40 pl-5">
                {profile.experience.map((x, i) => (
                  <li key={i} className="relative">
                    <span aria-hidden="true" className="absolute -left-[1.6rem] top-1.5 size-2.5 bg-highlight-deep" />
                    {x.years ? <p className="text-[0.85rem] font-bold text-accent">{x.years}</p> : null}
                    <p className="font-extrabold leading-snug">{x.role}</p>
                    <p className="text-muted">{x.org}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <SubHead>Compétences</SubHead>
              <ul className="mt-5 flex flex-wrap gap-2 text-accent">
                {profile.skills.map((s) => (
                  <li key={s} className="pill">
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-10">
              <div>
                <SubHead>Langues</SubHead>
                <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1.5">
                  {profile.languages.map((l) => (
                    <li key={l.name}>
                      <span className="font-bold">{l.name}</span> <span className="text-muted">: {l.level}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {profile.software.length > 0 ? (
                <div>
                  <SubHead>Logiciels</SubHead>
                  <ul className="mt-5 flex flex-wrap gap-2.5">
                    {profile.software.map((s) => (
                      <li key={s.abbr}>
                        <span
                          title={s.name}
                          className="pixel-title grid size-12 place-items-center rounded-lg bg-accent text-lg text-paper"
                        >
                          <span aria-hidden="true">{s.abbr}</span>
                          <span className="sr-only">{s.name}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
