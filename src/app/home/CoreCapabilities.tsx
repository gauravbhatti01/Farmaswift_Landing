"use client";

import Image from "next/image";
import styles from "../../styles/home.module.css";
import SectionBadge from "../../components/section_badge";

export default function CoreCapabilities() {
  // -----------------------------
  // Insights Data (metrics & KPIs)
  // -----------------------------
  const insightData = [
    { title: "System Uptime", value: "99.9%" },
    { title: "SKUs Managed", value: "50K+" },
    { title: "Active Pharmacies", value: "1000+" },
    { title: "Support Coverage", value: "24/7" },
  ];

  return (
    <section className="home-page-section">
      {/* Section Header */}
      <SectionBadge title="Core Capabilities" id="coreCapabilities" />
      <h1 className="section-title">Next-generation pharmacy infrastructure</h1>
      <p className="section-description mb-[2rem] md:mb-[60px]">
        Advanced features designed for modern pharmacy operations, combining AI,
        automation, and real-time <br /> intelligence.
      </p>

      {/* -----------------------------
          Core Capabilities Cards (First Row)
         ----------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
        {/* Card 1: Intelligence */}
        <div className={styles.core_capability_card}>
          <div
            className={`${styles.core_capability_card_pill_badge} mb-[16px]`}
          >
            Intelligence
          </div>
          <div className={styles.core_capability_card_title_container}>
            <Image
              src="/assets/icons/neural-engine-icon.svg"
              alt="" // Decorative
              width={24}
              height={24}
              aria-hidden="true"
            />
            <h3 className={styles.core_capability_card_title}>
              Neural Procurement Engine
            </h3>
          </div>
          <p className={styles.core_capability_card_description}>
            AI algorithms route orders to optimal suppliers for cost and
            delivery
          </p>
        </div>

        {/* Card 2: Analytics */}
        <div className={styles.core_capability_card}>
          <div
            className={`${styles.core_capability_card_pill_badge} mb-[16px]`}
          >
            Analytics
          </div>
          <div className={styles.core_capability_card_title_container}>
            <Image
              src="/assets/icons/virtual-inventory-up-icon.svg"
              alt=""
              width={24}
              height={24}
              aria-hidden="true"
            />
            <h3 className={styles.core_capability_card_title}>
              Virtual Inventory Matrix
            </h3>
          </div>
          <p className={styles.core_capability_card_description}>
            Real-time visibility across 50K+ SKUs with predictive stocking
          </p>
        </div>
      </div>

      {/* -----------------------------
          Core Capabilities Cards (Second Row)
         ----------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px] mt-[24px]">
        {/* Card 3: Logistics */}
        <div className={styles.core_capability_card}>
          <div
            className={`${styles.core_capability_card_pill_badge} mb-[16px]`}
          >
            Logistics
          </div>
          <div className={styles.core_capability_card_title_container}>
            <Image
              src="/assets/icons/quantum-fulfillment-icon.svg"
              alt=""
              width={24}
              height={24}
              aria-hidden="true"
            />
            <h3 className={styles.core_capability_card_title}>
              Quantum Fulfillment
            </h3>
          </div>
          <p className={styles.core_capability_card_description}>
            Sub-24-hour delivery through hyperlocal distribution networks
          </p>
        </div>

        {/* Card 4: Commerce */}
        <div className={styles.core_capability_card}>
          <div
            className={`${styles.core_capability_card_pill_badge} mb-[16px]`}
          >
            Commerce
          </div>
          <div className={styles.core_capability_card_title_container}>
            <Image
              src="/assets/icons/dynamic-price-oracle-icon.svg"
              alt=""
              width={24}
              height={24}
              aria-hidden="true"
            />
            <h3 className={styles.core_capability_card_title}>
              Dynamic Price Oracle
            </h3>
          </div>
          <p className={styles.core_capability_card_description}>
            Real-time pricing intelligence across primary & secondary markets
          </p>
        </div>

        {/* Card 5: Security */}
        <div className={styles.core_capability_card}>
          <div
            className={`${styles.core_capability_card_pill_badge} mb-[16px]`}
          >
            Security
          </div>
          <div className={styles.core_capability_card_title_container}>
            <Image
              src="/assets/icons/compliance-automation-icon.svg"
              alt=""
              width={24}
              height={24}
              aria-hidden="true"
            />
            <h3 className={styles.core_capability_card_title}>
              Compliance Automation
            </h3>
          </div>
          <p className={styles.core_capability_card_description}>
            Automated GST, invoicing, and regulatory compliance workflows
          </p>
        </div>
      </div>

      {/* -----------------------------
          Insights Cards Section
         ----------------------------- */}
      <div className="mt-[80px] justify-items-center-safe md:justify-items-start">
        <img
          src="/assets/images/brick-wall.svg"
          alt=""
          className={styles.insight_card_brick_wall_image}
        />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-[1.5rem]">
          {insightData.map((insight) => (
            <div className={styles.insight_card} key={insight.title}>
              <h5 className={styles.insight_card_title}>{insight.title}</h5>
              <span className={styles.insight_card_data}>
                {insight.value}
                <Image
                  src={"/assets/icons/green-up-arrow-icon.svg"}
                  alt={"Up Arrow"}
                  width={24}
                  height={24}
                />
              </span>
            </div>
          ))}
        </div>
        <img
          src="/assets/images/brick-wall-2.svg"
          alt=""
          className={styles.insight_card_brick_wall_image}
        />
      </div>
    </section>
  );
}
