import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TrustSection from "@/components/TrustSection";
import SolutionSection from "@/components/SolutionSection";
import CurriculumSection from "@/components/CurriculumSection";
import GatedContentSection from "@/components/GatedContentSection";
import ProcessSection from "@/components/ProcessSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <TrustSection />
        <SolutionSection />
        <CurriculumSection />
        <GatedContentSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
