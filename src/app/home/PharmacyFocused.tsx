"use client";

import Image from "next/image";
import SectionBadge from "../../components/section_badge";
import Stepper from "../../components/stepper";

/**
 * PharmacyFocused Section
 * -----------------------
 * - Left: Badge, Title, Description
 * - Right: Illustration
 * - Responsive grid: stacks on mobile, side-by-side on desktop
 */

export default function PharmacyFocused() {
  const steps = [
    {
      id: 1,
      title: "Independent Pharmacy Retailers",
      description:
        "Single-store owners looking to compete with larger chains through better procurement and technology.",
    },
    {
      id: 2,
      title: "Small Chain Medical Stores",
      description:
        "2-10 store chains seeking centralized procurement and inventory management.",
    },
    {
      id: 3,
      title: "B2B Buyers in Tier 2–6 Towns",
      description:
        "Pharmacies in smaller cities needing reliable supply chain solutions.",
    },
  ];
  return (
    <section className="home-page-section">
      {/* Two-column layout: Text (L) + Image (R) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Content */}
        <div>
          <SectionBadge title="Pharmacy Focused" id="pharmacyFocused" />

          <h1 className="section-title">Built for every retail pharmacy.</h1>

          <p className="section-description mb-[2rem] md:mb-[60px]">
            From independent stores to small chains, Farmaswift scales with your
            business.
          </p>

          <div className="px-[1.5rem]">
            <Stepper steps={steps} />
          </div>
        </div>

        {/* Illustration */}
        <div className="flex justify-center md:justify-end">
          <Image
            src="/assets/images/pharmacy-focused-image.svg"
            alt="Illustration of Farmaswift supporting retail pharmacies"
            width={549}
            height={386}
            priority
          />
        </div>
      </div>
    </section>
  );
}
