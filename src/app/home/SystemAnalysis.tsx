"use client";

import Image from "next/image";
import SectionBadge from "../../components/section_badge";
import SystemAnalysisCard from "./SystemAnalysisCard";
import style from "../../styles/home.module.css";

export default function SystemAnalysis() {
  // ------------------ CARD DATA ------------------
  // Centralized array → easy to add/remove/edit items without touching JSX
  type Priority = "critical" | "high" | "medium" | "default";

  interface CardData {
    icon: string;
    title: string;
    description: string;
    priority: string; // for display only
    impact: string;
    type: Priority; // strict typing here
  }
  const systemAnalysisCardData: CardData[] = [
    {
      icon: "/distributor-fragmentation-icon.svg",
      title: "Distributor Fragmentation",
      description: "Managing 10+ suppliers with inconsistent delivery windows",
      priority: "Critical Priority",
      impact: "87% Impact",
      type: "critical",
    },
    {
      icon: "/inventory-blind-spots-icon.svg",
      title: "Inventory Blind Spots",
      description:
        "No real-time visibility into stock levels and demand patterns",
      priority: "High Priority",
      impact: "73% Impact",
      type: "high",
    },
    {
      icon: "/margin-erosion-icon.svg",
      title: "Margin Erosion",
      description: "Pricing opacity and manual processes eating into profits",
      priority: "High Priority",
      impact: "65% Impact",
      type: "high",
    },
    {
      icon: "/legacy-operations.svg",
      title: "Legacy Operations",
      description: "Paper-based workflows hindering digital transformation",
      priority: "Medium Priority",
      impact: "56% Impact",
      type: "medium",
    },
  ];

  return (
    <section className="home-page-section system-analysis">
      {/* ------------------ SECTION HEADER ------------------ */}
      <SectionBadge title="System Analysis" id="systemAnalysis" />
      <h1 className="section-title">
        Traditional pharmacy operations are broken
      </h1>
      <p className="section-description mb-[2rem] md:mb-[60px]">
        Legacy supply chain models create inefficiencies that compound daily,
        resulting in lost revenue and
        <span className="hidden md:inline">
          <br />
        </span>{" "}
        operational stress.
      </p>

      {/* ------------------ GRID LAYOUT ------------------ */}
      <div className="grid grid-cols-1 md:grid-cols-[370px_auto] lg:grid-cols-[520px_auto] gap-10 items-center">
        {/* Left Column → Dynamic Cards */}
        <div>
          {systemAnalysisCardData.map(
            ({ icon, title, description, priority, impact, type }, index) => (
              <SystemAnalysisCard
                key={title}
                icon={icon}
                title={title}
                description={description}
                priority={priority}
                impact={impact}
                type={type}
              />
            )
          )}
        </div>

        {/* Right Column → Supporting Image */}
        <div className="">
          <Image
            src="/system-analysis-image.svg"
            alt="Illustration showing system analysis for pharmacy operations"
            width={538}
            height={465}
            priority
            className={`${style.systemAnalysisImage}`}
          />
        </div>
      </div>
    </section>
  );
}
