import { projects, type Project } from "@/content/portfolio";
import MediaFrame, { gridCols } from "./MediaFrame";
import { BinderClip, SectionTitle, SubHead } from "./Ornaments";

const ASPECT_ORDER = ["square", "landscape", "portrait"] as const;

// Each sheet lies a little differently on the mat.
const SHEET_TILTS = ["-rotate-[0.5deg]", "rotate-[0.6deg]", "-rotate-[0.3deg]"];

function ProjectSheet({ project, index }: { project: Project; index: number }) {
  const headingId = `${project.id}-title`;
  const [lead, ...rest] = project.media;

  return (
    <article
      id={project.id}
      aria-labelledby={headingId}
      className={`paper paper-holes scroll-mt-6 px-5 pb-12 pt-16 md:px-12 md:pt-20 ${SHEET_TILTS[index % SHEET_TILTS.length]}`}
    >
      <header className="flex flex-wrap items-end gap-x-5 gap-y-3">
        <p aria-hidden="true" className="pixel-title text-[clamp(2.6rem,6vw,4.2rem)] text-orange">
          {String(index + 1).padStart(2, "0")}
        </p>
        <div>
          <h3
            id={headingId}
            className="pixel-title text-[clamp(2rem,5vw,3.4rem)] uppercase text-ink [text-shadow:3px_3px_0_var(--color-turq)]"
          >
            {project.title}
          </h3>
          <p className="pill mt-3 text-ink">{project.kind}</p>
        </div>
      </header>

      {lead ? (
        <div className="relative mt-12">
          <BinderClip className="absolute -top-8 left-8 z-10 w-14" />
          <BinderClip className="absolute -top-8 right-8 z-10 w-14" />
          <MediaFrame slot={lead} aspect="wide" sizes="(min-width: 1100px) 1000px, 92vw" index={index} />
        </div>
      ) : null}

      {/* One row group per format, so pieces of a row share a height. Landscape pieces pair up. */}
      {ASPECT_ORDER.map((aspect) => rest.filter((s) => (s.aspect ?? "landscape") === aspect)).map((group, g) =>
        group.length > 0 ? (
          <div
            key={ASPECT_ORDER[g]}
            className={`mt-5 grid items-start gap-5 ${ASPECT_ORDER[g] === "landscape" ? "sm:grid-cols-2" : gridCols(group.length)}`}
          >
            {group.map((slot, i) => (
              <MediaFrame
                key={slot.src}
                slot={slot}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                index={index + i + 1}
              />
            ))}
          </div>
        ) : null,
      )}

      <div className={`mt-10 grid gap-10 ${project.tasks.length > 0 ? "md:grid-cols-[1.4fr_1fr]" : ""}`}>
        <div>
          <SubHead>Le projet</SubHead>
          <div className="mt-4 max-w-[62ch] space-y-3">
            {project.about.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          {project.tools.length > 0 ? (
            <ul aria-label="Outils" className="mt-5 flex flex-wrap gap-2 text-teal">
              {project.tools.map((t) => (
                <li key={t} className="pill">
                  {t}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {project.tasks.length > 0 ? (
          <div>
            <SubHead>Mes missions</SubHead>
            <ol className="mt-4 list-decimal space-y-2 pl-5 marker:font-bold marker:text-orange">
              {project.tasks.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ol>
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projets" aria-labelledby="work-title" className="px-4 py-14 md:px-8">
      <div className="mx-auto max-w-[1100px]">
        <SectionTitle id="work-title">PROJETS</SectionTitle>
        <ol className="mt-12 space-y-20">
          {projects.map((p, i) => (
            <li key={p.id}>
              <ProjectSheet project={p} index={i} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
