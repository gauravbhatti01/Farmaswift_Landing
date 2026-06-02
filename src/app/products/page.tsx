"use client";

import CompanyInfoFooter from "@/components/layouts/CompanyInfoFooter";
import { useModal } from "@/components/modal_context";
import SectionBadge from "@/components/section_badge";
import Image from "next/image";

export default function Products() {
  const { openModal } = useModal();
  return (
    <div className="grid-container">
      {/* Left Column (for spacing/alignment in large screens) */}
      <div />

      {/* -------------------------------
          Center Column (Main Content)
      ------------------------------- */}
      <div className="relative z-10 about-page grid-main-content-container">
        <h1 className="section-title">
          Transform Your Workflow with Farmaswift
        </h1>
        <p className="section-description">
          Revolutionizing Pharmaceutical Access with Speed and Security
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-8">
          <div className="order-2 md:order-1">
            <Image
              src="/assets/images/farmaswift-go.png"
              width={680}
              height={548}
              alt=""
            />
          </div>

          {/* Launch Info */}
          <div className="md:flex md:flex-col md:items-end md:text-end justify-items-center-safe md:justify-items-start order-1 md:order-2">
            <SectionBadge title="Farmaswift Go" id="farmaswiftGo" />

            <h1 className="section-title">
              Empowering delivery agents and distributors with tools for fast,
              reliable medicine delivery to retailers.
            </h1>

            {/* Feature List */}
            <div className="flex flex-col items-start md:items-end">
              {[
                "Automated Route Optimization",
                "Advanced Repayment Systems",
                "Real-time Delivery Tracking",
              ].map((item, idx) => (
                <span
                  key={idx}
                  className="flex flex-row-reverse md:flex-row items-center gap-2 text-sm text-gray-700 mt-6"
                >
                  {item}
                  <Image
                    src="/assets/icons/checkmark-badge.svg"
                    alt="Checkmark"
                    width={24}
                    height={24}
                  />
                </span>
              ))}
            </div>

            <button
              className="secondary-button flex items-center gap-2 mt-4 mb-4"
              aria-label="Join Farmaswift Nationwide Journey"
              onClick={() => openModal("getApp")}
            >
              Download Now
              <Image
                src="/white-arrow-right.svg"
                alt="Right arrow icon"
                width={20}
                height={20}
              />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Launch Info */}
          <div className="md:flex md:flex-col md:items-start md:text-start justify-items-center-safe md:justify-items-start">
            <SectionBadge title="Farmaswift" id="farmaswift" />

            <h1 className="section-title">
              Enabling retailers to order medicines seamlessly with top-notch
              service and reliability.
            </h1>

            {/* Feature List */}
            <div className="">
              {[
                "Convenient Medicine Ordering",
                "Real-time Order Status Updates",
                "Secure Supplier Integration",
              ].map((item, idx) => (
                <span
                  key={idx}
                  className="flex items-center gap-2 text-sm text-gray-700 mt-6"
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

            <button
              className="secondary-button flex items-center gap-2 mt-4 mb-4"
              aria-label="Join Farmaswift Nationwide Journey"
              onClick={() => openModal("getApp")}
            >
              Download Now
              <Image
                src="/white-arrow-right.svg"
                alt="Right arrow icon"
                width={20}
                height={20}
              />
            </button>
          </div>
          {/* Launch Video */}
          <div className="">
            <Image
              src="/assets/images/farmaswift-app.svg"
              width={520}
              height={760}
              alt=""
            />
          </div>
        </div>
        {/* -------------------------------
                      Company Info Footer
                  ------------------------------- */}
        <div className="text-left">
          <CompanyInfoFooter />
        </div>
        <div></div>
      </div>
    </div>
  );
}
