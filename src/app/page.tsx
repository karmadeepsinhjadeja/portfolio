import { About, Marquee } from "@/components/about";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { Preloader } from "@/components/preloader";
import { Services } from "@/components/services";
import { Skills } from "@/components/skills";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <>
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Skills />
        <Services />
        <Faq />
      </main>
      <Contact />
    </>
  );
}
