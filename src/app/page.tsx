"use client";

import Navbar from "../components/sections/Navbar";
import HeroSection from "../components/sections/HeroSection";
import GamesShowcaseSection from "../components/sections/GamesShowcaseSection";
import ChallengesSection from "../components/sections/ChallengesSection";
import FeaturesSection from "../components/sections/FeaturesSection";
import StatsSection from "../components/sections/StatsSection";
import HowToUseSection from "../components/sections/HowToUseSection";
import FaqSection from "../components/sections/FaqSection";
import FooterCta from "../components/sections/FooterCta";
import Footer from "../components/sections/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ChallengesSection />
      <FeaturesSection />
      <StatsSection />
      <HowToUseSection />
      <FaqSection />
      <FooterCta />
      <Footer />
    </main>
  );
}
