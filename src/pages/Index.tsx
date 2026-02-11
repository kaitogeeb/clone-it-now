import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsRow from "@/components/StatsRow";
import TolySection from "@/components/TolySection";
import LoreSection from "@/components/LoreSection";
import GallerySection from "@/components/GallerySection";
import MemeGenerator from "@/components/MemeGenerator";
import CommunitySection from "@/components/CommunitySection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <StatsRow />
      <TolySection />
      <LoreSection />
      <GallerySection />
      <MemeGenerator />
      <CommunitySection />
    </div>
  );
};

export default Index;
