"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";
import navbarStyles from "../../styles/navbar.module.css";
import { useModal } from "../modal_context";

export default function Navbar() {
  // ------------------ STATE ------------------
  const { openModal } = useModal();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // ------------------ NAVIGATION LINKS (Reuse for desktop + mobile) ------------------
  const navLinks = [
    { href: "/about", label: "About" },
    { href: "/products", label: "Product" },
    { href: "/#resources", label: "Resources" },
  ];

  return (
    <nav className={`${navbarStyles.navbar}`}>
      {/* ------------------ LOGO ------------------ */}
      <Link href="/" aria-label="Go to homepage">
        <Image
          src="/assets/images/faramswift-logo.svg"
          alt="Farmaswift logo"
          width={180}
          height={40}
          priority // ✅ ensures logo loads fast
        />
      </Link>

      {/* ------------------ DESKTOP NAV LINKS ------------------ */}
      <div className="hidden md:flex gap-6 text-brand-navLink me-[1rem]">
        {navLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="hover:text-black transition-colors"
          >
            {label}
          </Link>
        ))}
      </div>

      {/* ------------------ DESKTOP ACTION BUTTONS ------------------ */}
      <div className="hidden md:flex items-center text-brand-navLink">
        {/* Get App opens Modal */}
        <button
          onClick={() => openModal("getApp")}
          className="flex items-center text-[16px] gap-2 hover:opacity-80 transition"
          aria-label="Get the app"
        >
          <Image
            src="/get-app-icon.svg"
            alt="Get Mobile App Icon"
            width={16}
            height={16}
          />
          Get App
        </button>

        {/* Join Us CTA */}
        <button
          onClick={() => openModal("joinUs")}
          className="ml-6 px-4 py-2 bg-gradient-to-t from-[#32888A] to-[#133D5F]
                     text-white font-semibold rounded-lg shadow-md
                     hover:opacity-90 transition-all duration-300"
        >
          Join Us
        </button>
      </div>

      {/* ------------------ MOBILE MENU (Hamburger + Get App) ------------------ */}
      <div className="md:hidden flex items-center gap-3">
        {/* Get App button for mobile */}
        <button
          onClick={() => openModal("getApp")}
          aria-label="Get the app"
          className="p-2 hover:opacity-80"
        >
          <Image
            src="/get-app-icon.svg"
            alt="Get App Icon"
            width={20}
            height={20}
          />
        </button>

        {/* Hamburger toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex flex-col gap-[4px]"
          aria-label="Toggle navigation menu"
        >
          <Image
            src="/assets/icons/hamburger-menu.svg"
            alt="Hamburger Menu Icon"
            width={24}
            height={24}
          />
        </button>
      </div>

      {/* ------------------ MOBILE DROPDOWN ------------------ */}
      {isMenuOpen && (
        <div className={navbarStyles.mobileMenu}>
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} onClick={() => setIsMenuOpen(false)}>
              {label}
            </Link>
          ))}
          <button
            onClick={() => openModal("joinUs")}
            className="primary-button"
          >
            Join Us
          </button>
        </div>
      )}
    </nav>
  );
}
