"use client";

import Image from "next/image";
import styles from "../../styles/home.module.css";
import SectionBadge from "../../components/section_badge";
import StatusBadge from "../../components/status_badge";

export default function IntegratedSolutions() {
  // -----------------------------
  // FEATURES DATA
  // -----------------------------
  // Kept outside render loop to avoid re-creation on each render
  const features = [
    {
      title: "Intelligent Procurement",
      description:
        "AI-driven supplier selection, automated ordering across 50,000+ SKUs",
      badge: "30% Cost Reduction",
      icon: "/intelligent-procurement-icon.svg",
    },
    {
      title: "Virtual Inventory Engine",
      description:
        "Real-time stock optimization with predictive demand forecasting",
      badge: "95% Accuracy",
      icon: "/virtual-inventory-engine-icon.svg",
    },
    {
      title: "Hyperlocal Fulfillment",
      description: "Express delivery network with sub-24-hour delivery windows",
      badge: "<24hr Delivery Time",
      icon: "/hyperlocal-fulfillment-icon.svg",
    },
    {
      title: "Margin Intelligence",
      description: "Dynamic pricing optimization and profit margin enhancement",
      badge: "20% Margin Uplift",
      icon: "/margin-intelligence-icon.svg",
    },
  ];

  return (
    <section className="home-page-section">
      {/* ----------------------------- */}
      {/* SECTION INTRODUCTION */}
      {/* ----------------------------- */}
      <SectionBadge title="Integrated Solutions" id="integratedSolutions" />
      <h1 className="section-title">Centralized pharmacy operating system</h1>
      <p className="section-description  mb-[2rem] md:mb-[60px]">
        Transform your pharmacy into a data-driven, efficient operation with our
        comprehensive platform that unifies <br className="hidden md:block" />{" "}
        procurement, inventory, and analytics.
      </p>

      {/* ----------------------------- */}
      {/* SOLUTIONS HIGHLIGHTS */}
      {/* ----------------------------- */}
      <div className={styles.integrated_solutions_card}>
        {/* Features Grid */}
        <div
          className={`grid grid-cols-1  md:grid-cols-4 gap-6 ${styles.features_grid}`}
        >
          {features.map((feature) => (
            <article className="feature-item" key={feature.title}>
              <h3 className={styles.feature_title}>
                <Image
                  src={feature.icon}
                  alt="" // ✅ decorative (title gives enough context)
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
                {feature.title}
              </h3>
              <p className={styles.feature_description}>
                {feature.description}
              </p>
              <StatusBadge title={feature.badge} />
            </article>
          ))}
        </div>

        {/* Central Illustration */}
        <Image
          src="/integrated-solution.svg"
          alt="Diagram showing integrated solutions for pharmacy operations"
          width={1111}
          height={428}
          priority
          className="hidden md:block"
        />
      </div>

      {/* ----------------------------- */}
      {/* CTA (Call To Action) SECTION */}
      {/* ----------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 mt-16">
        {/* Left Content */}
        <div className="justify-items-center-safe md:justify-items-start">
          <h1 className="section-title">
            Ready to transform your pharmacy operations?
          </h1>
          <p className="section-description mb-[24px]">
            Join 1,000+ pharmacies already using Farmaswift to optimize their
            <br className="hidden md:block" /> supply chain.
          </p>

          <button
            className="secondary-button flex items-center gap-2"
            aria-label="Initialize Platform with ₹1000 Credit"
          >
            Initialize Platform
            <Image
              src="/white-arrow-right.svg"
              alt="" // ✅ decorative
              width={20}
              height={20}
              aria-hidden="true"
            />
            ₹1000 Credit
          </button>
        </div>

        {/* Right Content (illustration) */}
        <div className="justify-self-center lg:justify-self-end relative">
          <video
            src="/assets/videos/integrated-solution-video.mp4"
            width={212}
            height={490}
            autoPlay
            loop
            muted
            playsInline
            className={styles.integratedSolutionVideo}
            aria-hidden="true"
          />
          <Image
            src="/transform-operations-image.svg"
            alt="Illustration of transforming pharmacy operations"
            width={532}
            height={528}
          />
        </div>
      </div>
    </section>
  );
}
