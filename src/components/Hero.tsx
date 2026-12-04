"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { profile } from "@/content/portfolio";
import { BinderClip, Sparkle } from "./Ornaments";

gsap.registerPlugin(useGSAP);

const DeskScene = dynamic(() => import("./DeskScene"), { ssr: false });

const TITLE_LINES = ["Port", "folio"];
// Small, uneven tilts so the pixel letters feel hand-placed.
const TILTS = [-4, 3, -2, 5, -3, 4, -5, 2, -3];

const navLinks = [
  { href: "#sommaire", label: "Sommaire" },
  { href: "#projets", label: "Projets" },
  { href: "#galerie", label: "Galerie" },
  { href: "#contact", label: "Contact" },
];

/** Corner handles of a design-tool selection box around the title. */
function SelectionHandles() {
  const pos = ["-left-[6px] -top-[6px]", "-right-[6px] -top-[6px]", "-bottom-[6px] -left-[6px]", "-bottom-[6px] -right-[6px]"];
  return (
    <>
      {pos.map((p) => (
        <span key={p} aria-hidden="true" className={`absolute size-[11px] border-[1.5px] border-accent bg-paper ${p}`} />
      ))}
    </>
  );
}

export default function Hero({ heroSrc }: { heroSrc?: string }) {
  const root = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const fullName = `${profile.firstName} ${profile.lastName}`;

  // One orchestrated entrance: the sheet drops onto the mat, letters pop, the photo is clipped on.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".js-sheet", { y: 40, autoAlpha: 0, rotate: -3, duration: 0.8 })
          .from(".js-letter", { y: -30, scale: 0.5, autoAlpha: 0, duration: 0.5, ease: "back.out(2.4)", stagger: 0.05 }, "-=0.3")
          .from(".js-year", { scale: 0, rotate: -40, duration: 0.5, ease: "back.out(2)" }, "-=0.2")
          .from(".js-photo", { y: -30, rotate: 8, autoAlpha: 0, duration: 0.6, ease: "back.out(1.6)" }, "-=0.4")
          .from(".js-meta", { autoAlpha: 0, y: 10, duration: 0.5, stagger: 0.06 }, "-=0.3");
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <header ref={root} id="top" className="relative overflow-hidden px-4 pb-8 pt-5 md:px-8 md:pt-7">
      {/* Stacking: sheet (z-0) < 3D desk objects (z-[5]) < nav and info bar (z-10). */}
      <DeskScene anchor={sheet} />

      <nav
        aria-label="Navigation principale"
        className="relative z-10 mx-auto flex max-w-[1180px] flex-wrap justify-end gap-2 text-paper"
      >
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} className="pill bg-mat-deep/40 transition-colors hover:bg-paper hover:text-accent">
            {l.label}
          </a>
        ))}
      </nav>

      <div
        ref={sheet}
        className="js-sheet paper paper-holes relative z-0 mx-auto mt-8 max-w-[1100px] -rotate-[0.6deg] px-6 pb-12 pt-16 md:mt-10 md:px-14 md:pt-20"
      >
        <div className="grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-10">
          <div className="relative">
            <div className="relative inline-block border-[1.5px] border-accent px-4 pb-3 pt-4 md:px-6">
              <SelectionHandles />
              <h1 className="pixel-title text-[clamp(3.6rem,11vw,8.5rem)] uppercase text-ink [text-shadow:5px_5px_0_var(--color-accent)]">
                <span className="sr-only">Portfolio {profile.year} de {fullName}</span>
                {TITLE_LINES.map((line, li) => (
                  <span key={line} className="block whitespace-nowrap" aria-hidden="true">
                    {line.split("").map((ch, ci) => (
                      <span
                        key={ci}
                        className="js-letter inline-block"
                        style={{ rotate: `${TILTS[(li * 4 + ci) % TILTS.length]}deg` }}
                      >
                        {ch}
                      </span>
                    ))}
                  </span>
                ))}
              </h1>
              <p
                aria-hidden="true"
                className="js-year pixel-title absolute -bottom-7 -left-5 -rotate-12 text-[clamp(1.6rem,3.6vw,2.6rem)] text-pop [text-shadow:2px_2px_0_var(--color-paper)]"
              >
                {profile.year}
              </p>
              <Sparkle className="absolute -right-6 -top-6 size-7" color="var(--color-pop)" />
            </div>

            <p className="js-meta pixel-title mt-12 text-[clamp(1.5rem,3vw,2.2rem)] text-pop">{fullName}</p>
            <ul aria-label="Métiers" className="js-meta mt-4 grid max-w-md grid-cols-2 gap-x-6 gap-y-1.5 text-[0.95rem] font-bold text-accent">
              {profile.roles.map((r) => (
                <li key={r} className="flex items-center gap-2">
                  <span aria-hidden="true" className="size-2 shrink-0 bg-accent" />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          <figure className="js-photo relative mx-auto w-full max-w-[22rem] rotate-[2deg] rounded-sm bg-white p-2.5 shadow-[0_16px_30px_-12px_rgb(0_0_0/0.55)]">
            <BinderClip className="absolute -top-9 left-1/2 z-10 w-16 -translate-x-1/2" />
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px]">
              {heroSrc ? (
                <Image src={heroSrc} alt={profile.heroImageAlt} fill priority quality={90} sizes="(min-width: 768px) 22rem, 92vw" className="object-cover" />
              ) : (
                <div className="grid h-full w-full place-items-center bg-accent p-6 text-center text-paper">
                  <p className="max-w-[26ch] text-[0.95rem] font-bold">
                    Ajoute ton illustration : <code>public{profile.heroImage}</code>
                  </p>
                </div>
              )}
            </div>
          </figure>
        </div>
      </div>

      {/* Info strip along the bottom of the desk, as on the reference cover */}
      <div className="js-meta relative z-10 mx-auto mt-10 flex max-w-[1180px] flex-wrap items-center gap-x-3 gap-y-2 rounded-3xl bg-mat-deep/70 px-4 py-3 text-paper md:rounded-full md:px-6">
        <p className="pixel-title mr-2 text-lg">{profile.roles[2]} &amp; 3D</p>
        <span className="pill">{profile.city}</span>
        <span className="pill">{profile.education[0].school}</span>
        <a href={`mailto:${profile.email}`} className="pill transition-colors hover:bg-paper hover:text-accent">
          {profile.email}
        </a>
      </div>
    </header>
  );
}
