import { profile } from "@/content/portfolio";
import { BinderClip, Cursor, SectionTitle, Sparkle } from "./Ornaments";

export default function Contact() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="px-4 pb-8 pt-14 md:px-8">
      <div className="mx-auto max-w-[1100px]">
        <SectionTitle id="contact-title">CONTACT</SectionTitle>

        <div className="paper paper-torn relative mt-12 rotate-[0.5deg] px-6 pb-16 pt-12 md:px-12">
          <BinderClip className="absolute -top-1 right-10 w-14" />
          <p className="pixel-title flex items-center gap-3 text-[clamp(2rem,5vw,3.6rem)] text-ink [text-shadow:3px_3px_0_var(--color-accent)]">
            Un projet en tête ?
            <Sparkle className="size-6 shrink-0" color="var(--color-pop)" />
          </p>
          <p className="mt-4 max-w-[50ch] text-muted">
            Écris-moi pour parler d&apos;une commande, d&apos;une collaboration ou d&apos;un poste.
          </p>
          <div className="relative mt-8 inline-block">
            <a
              href={`mailto:${profile.email}`}
              className="pixel-title inline-block break-all rounded-lg bg-highlight px-5 py-3 text-[clamp(1.1rem,3vw,1.8rem)] text-paper shadow-[4px_4px_0_var(--color-ink)] transition-transform hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-ink)]"
            >
              {profile.email}
            </a>
            <Cursor className="pointer-events-none absolute -bottom-6 -right-5 w-8" />
          </div>

          {profile.socials.length > 0 ? (
            <ul className="mt-8 flex flex-wrap gap-2 text-accent">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a className="pill hover:bg-accent hover:text-paper" href={s.href} target="_blank" rel="noreferrer">
                    {s.label} {s.handle}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {/* Bottom info bar, as on the reference cover */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-mat-deep/70 px-4 py-3 text-paper md:rounded-full md:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="pixel-title mr-1 text-lg">
              {profile.firstName} {profile.lastName}
            </span>
            <span className="pill">{profile.city}</span>
            <span className="pill">© {profile.year}</span>
          </div>
          <a href="#top" className="pill transition-colors hover:bg-paper hover:text-accent">
            Retour en haut
          </a>
        </div>
      </div>
    </footer>
  );
}
