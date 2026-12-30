
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import ProgramsSection from "../components/ProgramsSection";
import BenefitsSection from "../components/BenefitsSection";
import Footer from "../components/Footer";
import ScheduleSection from "../components/ScheduleSection";
import ServicesSection from "../components/ServicesSection";
import PricingSection from "../components/PricingSection";
import FAQSection from "../components/FAQSection";
import ContactSection from "../components/ContactSection";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <AboutSection />
        <ProgramsSection />
        <BenefitsSection />
        <ServicesSection />
        <ScheduleSection />
        <PricingSection />
        <FAQSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}

export default Home;
