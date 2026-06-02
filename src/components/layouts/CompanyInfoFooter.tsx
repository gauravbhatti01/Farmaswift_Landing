import Link from "next/link";
import Image from "next/image";

/**
 * CompanyInfoFooter
 * -----------------
 * Multi-column footer component that contains:
 *   1. Logo + tagline + social media links
 *   2. Product links
 *   3. Company links
 *   4. Support links
 *   5. Contact details
 *
 * Notes:
 * - Uses a 5-column CSS grid for layout.
 * - Font Awesome icons are used for social media (ensure FA is loaded globally).
 * - Utility classes (Tailwind) + module CSS (scoped) for custom styling.
 */

export default function CompanyInfoFooter() {
  return (
    <div className="company-info-footer-container grid-main-content-container">
      <div className="justify-items-center-safe md:justify-items-start">
        <Image
          src="/assets/images/info-footer-logo.svg"
          alt="Farmaswift Logo"
          width={308}
          height={51}
        />
        <p className="info-footer-tagline">
          The operating system for modern pharmacies. Built for scale, designed
          for simplicity.
        </p>

        {/* Social Media Links */}
        <div className="flex items-baseline space-x-4 mt-4">
          {/* <Link href="#" aria-label="Facebook">
          <Image
            src={"/assets/icons/facebook-icon.svg"}
            alt="Facebook"
            width={11}
            height={19}
          />
        </Link> */}
          {/* <Link href="#" aria-label="Twitter">
          <Image
            src={"/assets/icons/twitter-icon.svg"}
            alt="Twitter"
            width={19}
            height={19}
          />
        </Link> */}
          {/* <Link href="#" aria-label="Instagram">
          <Image
            src={"/assets/icons/instagram-icon.svg"}
            alt="Facebook"
            width={19}
            height={19}
          />
        </Link> */}
          <Link
            href="https://www.linkedin.com/company/farmaswift/"
            aria-label="LinkedIn"
          >
            <Image
              src={"/assets/icons/linkedin-icon.svg"}
              alt="LinkedIn"
              width={19}
              height={15}
            />
          </Link>
          {/* <Link href="#" aria-label="YouTube">
          <Image
            src={"/assets/icons/youtube-icon.svg"}
            alt="Youtube"
            width={22}
            height={19}
          />
        </Link> */}
        </div>
      </div>

      <div className="company-info-footer-internal-grid-container">
        <div>
          <h4 className="info-footer-column-title">Product</h4>
          <ul className="info-footer-list">
            <li>
              <Link href="/products">Features</Link>
            </li>
            {/* <li>
              <Link href="/api">API</Link>
            </li>
            <li>
              <Link href="/docs">Doc</Link>
            </li> */}
          </ul>
        </div>

        <div>
          <h4 className="info-footer-column-title">Company</h4>
          <ul className="info-footer-list">
            <li>
              <Link href="/about">About</Link>
            </li>
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h4 className="info-footer-column-title">Support</h4>
          <ul className="info-footer-list">
            {/* <li>
              <Link href="/help">Help center</Link>
            </li> */}
            <li>
              <Link href="/privacy-policy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms-and-conditions">Terms of Service</Link>
            </li>
          </ul>
        </div>
        {/* Contact Links */}
        <div className="col-span-full md:col-span-1">
          <h4 className="info-footer-column-title">Contact us</h4>
          <ul className="info-footer-list">
            <li className="flex items-center space-x-2">
              <Image
                src={"/assets/icons/footer-email.svg"}
                alt="Email Icon"
                width={20}
                height={20}
              />
              <span>support@farmaswift.com</span>
            </li>
            <li className="flex items-center space-x-2">
              {/* Phone */}
              <Image
                src={"/assets/icons/footer-phone.svg"}
                alt="Phone Icon"
                width={20}
                height={20}
              />

              <span>+91 9898983828</span>
            </li>
            <li className="flex items-start space-x-2">
              {/* Address */}
              <Image
                src={"/assets/icons/footer-location.svg"}
                alt="Adddress Icon"
                height={20}
                width={20}
              />

              <span>
                WTC Tower 2, 7th Floor, Unit 713 <br />
                Farmaswift, Pune, Maharashtra 411014
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
