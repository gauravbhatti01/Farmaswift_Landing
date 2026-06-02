"use client";

import CompanyInfoFooter from "@/components/layouts/CompanyInfoFooter";
import SectionBadge from "@/components/section_badge";
import Image from "next/image";
import styles from "../../styles/home.module.css";
import { useModal } from "@/components/modal_context";

export default function About() {
  // -------------------------------
  // Static Insights Data
  // -------------------------------
  const insightData = [
    { title: "SKUs Available", value: "50K+" },
    { title: "Markets Served", value: "Tier 2-6" },
    { title: "Delivery Promise", value: "Same Day" },
    { title: "GST Compliant", value: "100%" },
  ];

  const { openModal } = useModal();

  return (
    <div className="grid-container">
      {/* Left Column (for spacing/alignment in large screens) */}
      <div />

      {/* -------------------------------
          Center Column (Main Content)
      ------------------------------- */}
      <div className="relative z-10 about-page grid-main-content-container">
        {/* -------------------------------
            Introduction Section
        ------------------------------- */}
        <SectionBadge title="About" id="about" />
        <h1 className="section-title">
          Farmaswift is Building the Future of <br /> Pharmacy Commerce
        </h1>
        <p className="section-description mb-[2rem] md:mb-[60px]">
          Pharma companies today face frequent stockout in underserved markets.
          When medicines aren’t available on the shelf, <br />
          retailers switch to whichever competitor product is in stock — leading
          to lost sales and eroded market share. <br />
          Farmaswift fixes this with a single, tech-driven platform that
          benefits both retailers and pharma brands.
        </p>

        {/* CTA Buttons */}
        <div className="flex gap-8 justify-center ">
          <button
            className="primary-button flex items-center gap-2"
            onClick={() => openModal("joinUs")}
          >
            Work with us
            <Image
              src="/assets/icons/arrow-external-right-white.svg"
              alt="Work With Us"
              width={16}
              height={16}
            />
          </button>

          <button
            className="flex items-center gap-2"
            onClick={() => openModal("joinUs")}
          >
            Learn more
            <Image
              src="/assets/icons/arrow-external-right-blue.svg"
              alt="Learn More"
              width={16}
              height={16}
            />
          </button>
        </div>

        {/* Hero Image */}
        <Image
          src="/assets/images/about-hero-image.svg"
          alt="About Farmaswift Hero"
          width={1071}
          height={265}
          className="mt-[4rem] mb-[4rem] "
          priority
        />

        {/* -------------------------------
            Main Section
        ------------------------------- */}
        <SectionBadge
          title="Farmaswift fixes this with a single platform"
          id="singlePlatform"
        />
        <h1 className="section-title">Creating Win-Win Outcomes</h1>

        {/* Retailers Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 md:mt-[2.5rem] about-white-card gap-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-[28px_auto] gap-4 items-start">
            <Image
              src="/assets/icons/for-retailers-icon.svg"
              alt="For Retailers"
              width={48}
              height={48}
            />
            <div className="text-left">
              <p className="font-medium about-card-title">For Retailers</p>

              {/* Feature List */}
              {[
                "Reliable supply chain with consistent product availability",
                "Better pricing structures that improve profitability",
                "Higher profit margins through optimized inventory management",
                "Access to credit facilities for improved cash flow",
              ].map((item, idx) => (
                <span
                  key={idx}
                  className="flex items-center gap-2 mt-2 text-sm text-gray-700 md:mt-6"
                >
                  <Image
                    src="/assets/icons/checkmark-badge.svg"
                    alt="Checkmark"
                    width={24}
                    height={24}
                  />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Retailers Image */}
          <Image
            src="/assets/images/about-for-retailers.svg"
            alt="Pharmacy Retailers"
            width={450}
            height={340}
          />
        </div>

        {/* Pharma Companies Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 md:mt-[2.5rem] md:mb-[5rem] about-white-card gap-8 mb-8">
          {/* Left Content */}
          <div className="grid grid-cols-1 md:grid-cols-[28px_auto] gap-4 self-start md:self-stretch">
            <Image
              src="/assets/icons/for-companies-icon.svg"
              alt="For Pharma Companies"
              width={30}
              height={30}
            />
            <div className="text-left">
              <p className="font-medium about-card-title">
                For Pharma Companies
              </p>

              {/* Feature List */}
              {[
                "Consistent on-shelf availability protecting market share",
                "Reduced stockouts and lost sales opportunities",
                "Expansion capabilities into new geographic markets",
                "Data-driven insights for better demand planning",
              ].map((item, idx) => (
                <span
                  key={idx}
                  className="flex items-center gap-2 mt-2 text-sm text-gray-700 md:mt-6"
                >
                  <Image
                    src="/assets/icons/checkmark-badge.svg"
                    alt="Checkmark"
                    width={24}
                    height={24}
                  />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-between flex-col">
            <Image
              src="/assets/images/about-for-pharma-companies.svg"
              alt="Pharma Companies"
              width={450}
              height={340}
              className="self-end"
            />
          </div>
        </div>

        {/* Numbers Section */}
        <SectionBadge title="Numbers" id="numbers" />
        <h1 className="section-title">Our growth in powerful numbers</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-[1.5rem] mb-4 md:mb-[5rem] mt-[2.5rem]">
          {insightData.map((insight) => (
            <div className={styles.insight_card} key={insight.title}>
              <h5 className={styles.insight_card_title}>{insight.title}</h5>
              <span className={styles.insight_card_data}>{insight.value}</span>
            </div>
          ))}
        </div>

        {/* -------------------------------
            Company Info Footer
        ------------------------------- */}
        <div className="text-left">
          <CompanyInfoFooter />
        </div>
      </div>

      {/* Right Column (for spacing/alignment in large screens) */}
      <div />
    </div>
  );
}
