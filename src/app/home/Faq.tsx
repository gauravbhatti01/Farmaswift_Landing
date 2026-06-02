"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import SectionBadge from "../../components/section_badge";
import { useModal } from "../../components/modal_context";
// Style Import
import style from "../../styles/home.module.css";

// FAQ Type Definition

type FAQItem = {
  question: string;
  answer: string;
};

// -----------------------------
// FAQ Data
// -----------------------------
const faqs: FAQItem[] = [
  {
    question: "What is FarmaSwift?",
    answer:
      "FarmaSwift is a hyperlocal last-mile delivery platform for pharmaceutical distributors and retailers, enabling faster, trackable, and reliable B2B deliveries.",
  },
  {
    question: "Who can use FarmaSwift?",
    answer:
      "Distributors, retailers (chemists/pharmacies), and delivery agents can use the platform to manage and fulfill medicine deliveries efficiently.",
  },
  {
    question: "Is FarmaSwift a logistics company or a marketplace?",
    answer:
      "FarmaSwift acts as the seller-on-record for deliveries and combines logistics technology with marketplace dynamics to ensure smooth operations.",
  },
  {
    question: "How does FarmaSwift benefit retailers?",
    answer:
      "Retailers get faster deliveries, real-time tracking, digital invoicing, and a single point of contact for multiple distributor inventories.",
  },
  {
    question: "What cities is FarmaSwift currently available in?",
    answer:
      "We are live in select metro and tier-1,2,3,4 cities. For expansion plans, contact support or check availability in your area in the app.",
  },
  {
    question: "How can a retailer join FarmaSwift?",
    answer: "Retailers can register via the FarmaSwift Retailer App.",
  },
  {
    question: "How can a distributor partner with FarmaSwift?",
    answer:
      "Distributors can fill out the partnership form or contact the sales team. After verification, their catalogue and pricing are uploaded.",
  },
  {
    question: "What documents are required to register?",
    answer:
      "Retailers need GST and drug license. Distributors additionally require company PAN, bank details, and billing setup preferences.",
  },
  {
    question: "Can multiple branches or outlets be added?",
    answer:
      "Yes. Retailers with multiple outlets can add and manage all branches under a single account.",
  },
  {
    question: "Is there an approval process before account activation?",
    answer:
      "Yes, accounts are verified for compliance before activation, typically within 24–48 hours.",
  },
];

// FAQ Item Component
function FAQCard({
  faq,
  index,
  openIndex,
  toggleFAQ,
}: {
  faq: FAQItem;
  index: number;
  openIndex: number | null;
  toggleFAQ: (index: number) => void;
}) {
  const isOpen = openIndex === index;
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className={`${style.faqCardContainer}`}
      onClick={() => toggleFAQ(index)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && toggleFAQ(index)}
      aria-expanded={isOpen}
      aria-controls={`faq-answer-${index}`}
    >
      {/* Question */}
      <div className="flex items-start justify-between">
        <h3 className={`${style.faqQuestion}`}>{faq.question}</h3>
        <span className={`${style.faqCardActionIcon}`}>
          {isOpen ? "−" : "+"}
        </span>
      </div>

      {/* Animated Answer */}
      <div
        id={`faq-answer-${index}`}
        ref={contentRef}
        className="overflow-hidden transition-[max-height] duration-500 ease-in-out"
        style={{
          maxHeight: isOpen ? `${contentRef.current?.scrollHeight}px` : "0px",
        }}
      >
        <p className={`${style.faqAnswer}`}>{faq.answer}</p>
      </div>
    </div>
  );
}

// FAQ Component
export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { openModal } = useModal();

  const toggleFAQ = (index: number) =>
    setOpenIndex(openIndex === index ? null : index);

  return (
    <section className="home-page-section" id="resources">
      {/* Section Badge & Title */}
      <SectionBadge title="FAQs" id="faq" />
      <h1 className="section-title">Frequently Asked Questions</h1>

      {/* FAQ Grid */}
      <section className="faq-item-contaniner">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {faqs.map((faq, index) => (
            <FAQCard
              key={index}
              faq={faq}
              index={index}
              openIndex={openIndex}
              toggleFAQ={toggleFAQ}
            />
          ))}
        </div>
      </section>

      {/* Decorative FAQ Illustration */}
      <div className="mt-6 flex justify-center">
        <Image
          src="/faq-vector.svg"
          alt="Vector illustration representing FAQ section"
          width={1025}
          height={160}
          priority
          className="hidden md:block"
        />
        <Image
          src="/assets/images/faq-span.svg"
          alt="Vector illustration representing FAQ section"
          width={342}
          height={160}
          priority
          className="block md:hidden"
        />
      </div>

      <div className=" flex justify-center">
        <Image
          src="/assets/images/banner.png"
          alt="Promotional banner"
          width={1203}
          height={324}
          priority
          className="hidden md:block"
          onClick={() => openModal("getApp")}
        />

        <Image
          src="/assets/images/faq-mobile.svg"
          alt="Promotional banner"
          width={342}
          height={814}
          priority
          className="block md:hidden"
          onClick={() => openModal("getApp")}
        />
      </div>
    </section>
  );
}
