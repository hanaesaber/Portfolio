import Image from "next/image";
import { profile } from "@/content/portfolio";
import { publicFileExists } from "@/lib/publicFile";
import { Sparkle, SubHead } from "./Ornaments";

export default function About() {
  const fullName = `${profile.firstName} ${profile.lastName}`;
  const initials = `${profile.firstName[0] ?? ""}${profile.lastName[0] ?? ""}`;
  const avatar = publicFileExists(profile.avatar) ? profile.avatar : undefined;

  const card = [
    { k: "Nom", v: fullName },
    { k: "École", v: profile.education[0].school },
    { k: "Ville", v: profile.city },
    { k: "Email", v: profile.email },
  ];

  return (
    <section id="a-propos" aria-labelledby="about-title" className="px-4 py-14 md:px-8">
      <div className="paper paper-holes mx-auto max-w-[1100px] rotate-[0.4deg] px-6 pb-12 pt-20 md:px-14 md:pt-24">
        <div className="grid gap-14 md:grid-cols-[16rem_1fr]">
          {/* ID badge on a lanyard, with a torn info card underneath */}
          <div className="relative mx-auto w-60 md:mx-0">
            <span
              aria-hidden="true"
              className="absolute -top-20 left-1/2 h-24 w-8 -translate-x-1/2 rounded-b-md bg-highlight shadow-[inset_-4px_0_0_var(--color-highlight-deep)]"
            />
            <div className="relative -rotate-3 rounded-2xl bg-highlight p-3 shadow-[0_16px_30px_-12px_rgb(0_0_0/0.45)]">
              <span aria-hidden="true" className="mx-auto mb-3 block h-2 w-14 rounded-full bg-highlight-deep" />
              <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-xl bg-paper">
                {avatar ? (
                  <Image src={avatar} alt={`Portrait de ${fullName}`} fill sizes="15rem" className="object-cover" />
                ) : (
                  <span className="pixel-title text-6xl text-accent" aria-hidden="true">
                    {initials}
                  </span>
                )}
              </div>
            </div>
            <dl className="paper paper-torn relative -mt-3 ml-5 rotate-2 space-y-1.5 px-4 pb-6 pt-4 text-[0.85rem]">
              {card.map((row) => (
                <div key={row.k} className="grid grid-cols-[3.6rem_1fr] gap-2">
                  <dt className="font-extrabold text-accent">{row.k}</dt>
                  <dd className="min-w-0 [overflow-wrap:anywhere]">{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2
              id="about-title"
              className="pixel-title flex items-center gap-3 text-[clamp(2.4rem,6vw,4rem)] uppercase text-ink [text-shadow:3px_3px_0_var(--color-accent)]"
            >
              À propos
              <Sparkle className="size-7" color="var(--color-pop)" />
            </h2>
            <p className="mt-5 max-w-[62ch] text-pretty">{profile.intro}</p>

            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              <div>
                <SubHead>Qui je suis</SubHead>
                <ul className="mt-4 flex flex-wrap gap-2 text-accent">
                  {profile.facets.map((f) => (
                    <li key={f} className="pill">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <SubHead>Langues</SubHead>
                <ul className="mt-4 space-y-1">
                  {profile.languages.map((l) => (
                    <li key={l.name}>
                      <span className="font-bold">{l.name}</span> <span className="text-muted">: {l.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
