import { LanguageProvider } from "@/lib/i18n";
import { Footer, Navbar } from "@/components/layout";
import {
  About,
  Benefits,
  Contact,
  Hero,
  Process,
  Projects,
  TechStack,
} from "@/components/sections";

export default function Home() {
  return (
    <LanguageProvider>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Benefits />
        <Process />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
