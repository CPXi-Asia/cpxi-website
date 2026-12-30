import { Hero } from "./_components/hero";
import { ClientWall, LogoStrip } from "./_components/client-logos";
import { Partners } from "./_components/partners";
import { Services } from "./_components/services";
import { Contact } from "./_components/contact";
import { ContactBar } from "./_components/contact-bar";
import { MotionGate } from "./_components/motion-gate";
import { SiteFooter } from "./_components/site-footer";
import { SiteNav } from "./_components/site-nav";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <LogoStrip />
        <Services />
        <ClientWall />
        <Partners />
        <Contact />
      </main>
      <SiteFooter />
      <ContactBar />
      <MotionGate />
    </>
  );
}
