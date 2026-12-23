import Hero from "../components/Hero";
import InternshipBannerSection from "../components/InternshipBannerSection";
import HomeCommunitySection, { HomeStatsBar } from "../components/HomeCommunitySection";
import TechStrip from "../components/TechStrip";
import EcosystemSection from "../components/EcosystemSection";
import Services from "../components/Services";
import Reasons from "../components/Reasons";
import Work from "../components/Work";
import AiShowcaseSection from "../components/AiShowcaseSection";
import FounderSection from "../components/FounderSection";
import ReviewsSection from "../components/ReviewsSection";
import BuildTogetherSection from "../components/BuildTogetherSection";
import Cta from "../components/Cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeStatsBar />
      <InternshipBannerSection />
      <HomeCommunitySection />
      <TechStrip />
      <EcosystemSection />
      <Services />
      <Reasons />
      <Work showToggle={false} />
      <AiShowcaseSection />
      <FounderSection />
      <ReviewsSection />
      <BuildTogetherSection />
      <Cta />
    </>
  );
}

