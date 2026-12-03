import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { BackgroundScene } from "@/components/ui/BackgroundScene";
import { I18nProvider } from "@/i18n/provider";
import { Bouquets } from "@/sections/Bouquets";
import { Contact } from "@/sections/Contact";
import { Delivery } from "@/sections/Delivery";
import { Faq } from "@/sections/Faq";
import { Hero } from "@/sections/Hero";
import { Occasions } from "@/sections/Occasions";
import { Process } from "@/sections/Process";
import { Subscription } from "@/sections/Subscription";
import { Workshop } from "@/sections/Workshop";

export default function App() {
  return (
    <I18nProvider>
      <BackgroundScene />
      <SkipLink />
      <Header />
      <main id="contenido" tabIndex={-1} className="relative z-10">
        <Hero />
        <Occasions />
        <Bouquets />
        <Process />
        <Subscription />
        <Workshop />
        <Delivery />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </I18nProvider>
  );
}
