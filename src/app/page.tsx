import { About, Marquee } from "@/components/about";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { Preloader } from "@/components/preloader";
import { Spider, WebShots } from "@/components/spider";
import { Services } from "@/components/services";
import { Skills } from "@/components/skills";
import { Symbiote } from "@/components/symbiote";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <>
      <Preloader />
      <Nav />
      <Spider />
      <WebShots />
      <Symbiote />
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
