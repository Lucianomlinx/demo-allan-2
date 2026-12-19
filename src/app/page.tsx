import { AboutSection } from "@/components/home/AboutSection";
import { ContactSection } from "@/components/home/ContactSection";
import { HomeExperience } from "@/components/home/HomeExperience";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { WhyUsSection } from "@/components/home/WhyUsSection";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { getActiveProperties } from "@/lib/properties";

export default async function HomePage() {
  const properties = await getActiveProperties();

  return (
    <>
      <HomeExperience properties={properties} />
      <AboutSection />
      <ServicesSection />
      <WhyUsSection />
      <TestimonialsSection />
      <ContactSection />
      {/* Botão flutuante só na home; no anúncio, o contato já fica fixo no resumo. */}
      <WhatsAppFloat />
    </>
  );
}
