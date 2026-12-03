import About from "@/components/About";
import Contact from "@/components/Contact";
import Contents from "@/components/Contents";
import Galleries from "@/components/Galleries";
import Hero from "@/components/Hero";
import Parcours from "@/components/Parcours";
import Projects from "@/components/Projects";
import { profile } from "@/content/portfolio";
import { publicFileExists } from "@/lib/publicFile";

export default function Home() {
  // Show the cover illustration only once its file is actually in /public.
  const heroSrc = publicFileExists(profile.heroImage) ? profile.heroImage : undefined;

  return (
    <>
      <a
        href="#contenu"
        className="sr-only z-50 bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Aller au contenu
      </a>
      <Hero heroSrc={heroSrc} />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <About />
        <Contents />
        <Projects />
        <Galleries />
        <Parcours />
      </main>
      <Contact />
    </>
  );
}
