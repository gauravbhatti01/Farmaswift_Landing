"use client";
import CompanyInfoFooter from "@/components/layouts/CompanyInfoFooter";
import CoreCapabilities from "@/app/home/CoreCapabilities";
import Hero from "@/app/home/Hero";
import IntegratedSolutions from "@/app/home/IntegratedSolutions";
import LaunchingFaramaswift from "@/app/home/LaunchingFarmaswift";
import PharmacyFocused from "@/app/home/PharmacyFocused";
import SystemAnalysis from "@/app/home/SystemAnalysis";
import TapeaBanner from "@/components/tape_banner";
import Faq from "./home/Faq";

export default function Home() {
  return (
    <>
      <div className="relative">
        {/* Grid Start */}
        <div className="grid-container">
          {/* Left Column */}
          <div></div>

          {/* Center Column */}
          <div className="relative z-10 grid-main-content-container">
            <Hero />
            <SystemAnalysis />
            <IntegratedSolutions />
            <CoreCapabilities />
            <PharmacyFocused />
            <LaunchingFaramaswift />
            <Faq />
            <CompanyInfoFooter />
          </div>

          {/* Right Column */}
          <div></div>
        </div>
        {/* Grid End */}
      </div>
      <TapeaBanner />
    </>
  );
}
