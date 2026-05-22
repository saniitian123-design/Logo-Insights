import React from "react";
import HeroSection from "../sections/hero";
import CollectionsOverview from "../sections/collections";
import SareeCollections from "../sections/sarees";
import JewellerySection from "../sections/jewellery";
import AiStudio from "../sections/ai-studio";
import SkincareSection from "../sections/skincare";
import Handicrafts from "../sections/handicrafts";
import BrandStory from "../sections/story";
import Lookbook from "../sections/lookbook";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh] w-full">
      <HeroSection />
      <BrandStory />
      <CollectionsOverview />
      <SareeCollections />
      <JewellerySection />
      <AiStudio />
      <SkincareSection />
      <Handicrafts />
      <Lookbook />
    </div>
  );
}