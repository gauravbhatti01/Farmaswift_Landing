"use client";

import Image from "next/image";
import SectionBadge from "../../components/section_badge";
import { useModal } from "../../components/modal_context";

/**
 * LaunchingFaramaswift Section
 * ----------------------------
 * - Displays a launch intro video (left)
 * - Title, description, and CTA button (right)
 * - World map illustration at the bottom
 *
 * Notes:
 * - Video is autoplay, muted, looped → ensures silent background playback
 * - Uses SectionBadge for consistency across sections
 */

export default function LaunchingFaramaswift() {
  const { openModal } = useModal();
  return (
    <section className="home-page-section">
      {/* Two-column layout: Video (L) + Content (R) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Launch Video */}
        <div className="order-2 md:order-1">
          <video
            src="/launching-farmaswift-video.mp4"
            width={614}
            height={424}
            autoPlay
            loop
            muted
            playsInline
            className="rounded-lg shadow-lg w-full h-auto"
          />
        </div>

        {/* Launch Info */}
        <div className="md:flex md:flex-col md:items-end md:text-end justify-items-center-safe md:justify-items-start order-1 md:order-2">
          <SectionBadge
            title="Launching Faramaswift"
            id="launchingFaramaswift"
          />

          <h1 className="section-title">
            Scaling Smart, Growing Strong — Our Nationwide Journey
          </h1>

          <p className="section-description mb-[2rem] md:mb-[60px]">
            Farmaswift uses a hub-and-spoke model with logistics partners and
            anchor distributors to expand rapidly to 100+ cities.
          </p>

          <button
            className="secondary-button flex items-center gap-2"
            aria-label="Join Farmaswift Nationwide Journey"
            onClick={() => openModal("joinUs")}
          >
            Be Part of Faramaswift
            <Image
              src="/white-arrow-right.svg"
              alt="Right arrow icon"
              width={20}
              height={20}
            />
          </button>
        </div>
      </div>

      {/* Decorative World Map */}
      <div className="mt-[80px] flex justify-center">
        <Image
          src="/world.svg"
          alt="World map showing Farmaswift expansion"
          width={1204}
          height={810}
          priority
          className="hidden md:block"
        />
        <Image
          src="/assets/images/launching-farmaswift-mobile.svg"
          alt="World map showing Farmaswift expansion"
          width={390}
          height={698}
          priority
          className="block md:hidden"
        />
      </div>
    </section>
  );
}
