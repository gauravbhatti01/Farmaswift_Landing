import Image from "next/image";
import Link from "next/link";

/**
 * Footer Component
 * ----------------
 * Layout:
 *   - Uses a 3-column CSS grid: [empty | content | empty]
 *   - This centers the footer content inside a fixed width (1200px).
 *   - The outer columns act as "gutters" for alignment with the page grid.
 *
 * Content:
 *   - Left: Company copyright
 *   - Right: Navigation links (T&C + Privacy Policy)
 *
 * Styling:
 *   - Tailwind used for spacing, grid layout, and typography.
 *   - Custom classes (`footer-content`, `footer-link`) are for global.css overrides.
 */

export default function Footer() {
  return (
    <footer className="grid-container md:mb-[32px]">
      {/* Left gutter (empty, just for spacing) */}
      <div></div>

      {/* Main footer content */}
      <div className="text-center md:flex justify-between items-center pt-[24px] footer-content">
        {/* Left side - copyright */}
        <div className="mb-2 md:mb-0">
          © 2025 Farmaswift. All rights reserved.
        </div>

        <div className="mt-2 mb-2 md:mt-0 md:mb-0">
          <Image
            src={"/assets/images/powered-by-image.svg"}
            alt="Powered by Shree Maruti"
            width={165}
            height={18}
          />
        </div>

        {/* Right side - footer links */}
        <div className="footer-link-container mb-2 md:mb-0">
          <span>
            All Rights Reserved |
            <Link href="/terms-and-conditions" className="footer-link">
              Terms and Conditions
            </Link>
            <span> | </span>
            <Link href="/privacy-policy" className="footer-link">
              Privacy Policy
            </Link>
          </span>
        </div>
      </div>

      {/* Right gutter (empty, just for spacing) */}
      <div></div>
    </footer>
  );
}
