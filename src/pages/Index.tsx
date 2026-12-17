import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FormatStrip from "@/components/FormatStrip";
import PortfolioSection from "@/components/PortfolioSection";
import ReelModal from "@/components/ReelModal";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import PricingSection from "@/components/PricingSection";
import AgencySection from "@/components/AgencySection";
import AboutSection from "@/components/AboutSection";
import FaqSection from "@/components/FaqSection";
import FinalCtaSection from "@/components/FinalCtaSection";
import Footer from "@/components/Footer";
import FloatingButton from "@/components/FloatingButton";
import { ReelItem } from "@/data/reelsData";

const Index = () => {
  const { t, i18n } = useTranslation();
  const [selectedReel, setSelectedReel] = useState<ReelItem | null>(null);

  useEffect(() => {
    const isPt = i18n.language?.startsWith("pt");
    document.documentElement.lang = isPt ? "pt-BR" : "en";
    document.title = t("seo.title");
  }, [i18n.language, t]);

  return (
    <div className="min-h-screen bg-[#060608] text-[#FAFAFA] flex flex-col overflow-x-clip">
      <Navbar />
      <main id="main-content" className="flex-1 w-full">
        <HeroSection onSelectReel={setSelectedReel} isModalOpen={!!selectedReel} />
        <FormatStrip />
        <PortfolioSection onSelectReel={setSelectedReel} />
        <ServicesSection />
        <ProcessSection />
        <PricingSection />
        <AgencySection />
        <AboutSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingButton />
      <ReelModal reel={selectedReel} onClose={() => setSelectedReel(null)} />
    </div>
  );
};

export default Index;
