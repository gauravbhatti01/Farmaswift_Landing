"use client";

import styles from "../../styles/hero.module.css";
import Image from "next/image";
import { useModal } from "../../components/modal_context";

export default function Hero() {
  // ------------------ HERO SECTION FEATURES ------------------
  // Centralized list of features (easier to update later)
  const heroFeatures = [
    { icon: "/assets/icons/sku-icon.svg", feature: "50K+ SKUs Available" },
    {
      icon: "/assets/icons/safe-delivery-icon.svg",
      feature: "<24hr Delivery Time",
    },
    {
      icon: "/assets/icons/container-truck-icon.svg",
      feature: "99.9% Uptime SLA",
    },
  ];

  const { openModal } = useModal();

  return (
    <section className={styles.heroSection}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* ------------------ LEFT COLUMN ------------------ */}
        <div className="justify-items-center-safe md:justify-items-start">
          {/* Success Badge */}
          <div
            className={`flex justify-between items-center ${styles.successBadge} md:w-[353px]`}
          >
            <span className={styles.successSubBadge}>Farmaswift</span>
            Next-Generation Pharmacy Platform
            <Image
              src="/green-arrow-right.svg"
              alt="Right Arrow"
              width={16}
              height={16}
              className="ml-2"
              priority
            />
          </div>

          {/* Hero Heading */}
          <h1 className={styles.hero_heading}>
            Reimagining the Pharma Supply Chain
          </h1>

          {/* Subtitle */}
          <p className={styles.heroSubtitle}>
            End distributor chaos. Access 50,000+ SKUs through intelligent
            procurement, real-time inventory management, and predictive
            analytics.
          </p>

          {/* Dynamic Features */}
          {heroFeatures.map(({ icon, feature }, index) => (
            <div key={index} className={styles.heroFeatureContainer}>
              <Image
                src={icon}
                alt={`${feature} Icon`}
                width={20}
                height={20}
              />
              <span className={styles.heroFeatureText}>{feature}</span>
            </div>
          ))}

          {/* CTA Button */}
          <button
            className="primary-button flex items-center gap-2 mt-[24px]"
            aria-label="Get Started with Farmaswift"
            onClick={() => openModal("joinUs")}
          >
            Get Started with Farmaswift
            <Image
              src="/white-arrow-right.svg"
              alt="White Arrow"
              width={20}
              height={20}
            />
          </button>
        </div>

        {/* ------------------ RIGHT COLUMN ------------------ */}
        <div className="relative">
          {/* Background/Video */}
          <video
            src="/assets/videos/hero-video.mp4"
            width={212}
            height={490}
            autoPlay
            loop
            muted
            playsInline
            className={styles.heroMobileVideo}
            aria-hidden="true"
          />

          {/* Mobile Images */}
          <Image
            className={styles.heroMobileImage}
            src="/assets/images/iphone-mockup.svg"
            alt="Farmaswift mobile app UI"
            width={480}
            height={490}
            priority // Hero image should load fast
          />

          <Image
            className={styles.hero2MobileImage}
            src="/hero-2-mobile-image.png"
            alt="Farmaswift second mobile UI"
            width={480}
            height={1004}
          />
        </div>
      </div>
    </section>
  );
}
