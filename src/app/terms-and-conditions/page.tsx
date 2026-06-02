import CompanyInfoFooter from "@/components/layouts/CompanyInfoFooter";
import SectionBadge from "@/components/section_badge";
import "@/styles/terms-and-conditions.css";

export default function TermsAndConditionsPage() {
  return (
    <div className="grid-container">
      {/* Left Column (for spacing/alignment in large screens) */}
      <div />
      <div className="terms grid-main-content-container">
        <SectionBadge title="Faramswift" id="termsAndConditions" />
        <h1 className="section-title">Terms & Conditions</h1>
        <p className="section-description mb-[2rem] md:mb-[60px]">
          These Terms of Service outline the rules, obligations, and
          responsibilities that apply when you use our website
          <br /> and services. By accessing or using our platform, you agree to
          be bound by these terms.
        </p>
        <p className="secondary-button">Last updated: September 23, 2025</p>

        <div className="terms-container">
          {/* Content */}
          <div className="terms-content">
            {/* Account Terms */}
            <section className="terms-section">
              <h2>Account Terms</h2>
              <ul>
                <li>You must be 18 years or older to use this Service.</li>
                <li>
                  You must provide your full legal name, current address, a
                  valid email address, and any other information needed in order
                  to complete the signup process.
                </li>
                <li>
                  You are responsible for keeping your password secure.
                  Farmaswift™ cannot and will not be liable for any loss or
                  damage from your failure to maintain the security of your
                  account and password.
                </li>
                <li>
                  You may not use the Farmaswift™ service for any illegal or
                  unauthorized purpose nor may you, in the use of the Service,
                  violate any laws in your jurisdiction (including but not
                  limited to copyright laws) as well as the laws of India.
                </li>
                <li>
                  You are responsible for all activity and content (data,
                  graphics, photos, links) that is uploaded under your
                  Farmaswift™ account.
                </li>
                <li>
                  You must not transmit any worms or viruses or any code of a
                  destructive nature.
                </li>
                <li>
                  A breach or violation of any of the Account Terms as
                  determined in the sole discretion of Farmaswift™ will result
                  in an immediate termination of your services.
                </li>
              </ul>
            </section>

            {/* General Conditions */}
            <section className="terms-section">
              <h2>General Conditions</h2>
              <ul>
                <li>
                  You must read, agree with and accept all of the terms and
                  conditions contained in this User Agreement and the{" "}
                  <b>Privacy Policy</b> before you may become a member of
                  Farmaswift™.
                </li>
                <li>
                  We reserve the right to modify or terminate the Service for
                  any reason, without notice at any time.
                </li>
                <li>
                  We reserve the right to refuse service to anyone for any
                  reason at any time.
                </li>
                <li>
                  Your use of the Service is at your sole risk. The Service is
                  provided on an “as is” and “as available” basis without any
                  warranty or condition, express, implied or statutory.
                </li>
                <li>
                  Farmaswift™ does not warrant that the service will be
                  uninterrupted, timely, secure, or error-free.
                </li>
                <li>
                  Farmaswift™ does not warrant that the results that may be
                  obtained from the use of the service will be accurate or
                  reliable.
                </li>
                <li>
                  You understand that your Content (not including credit card
                  information), may be transferred unencrypted and involve (a)
                  transmissions over various networks; and (b) changes to
                  conform and adapt to technical requirements of connecting
                  networks or devices.
                </li>
                <li>
                  We may, but have no obligation to, remove Content and Accounts
                  containing Content that we determine in our sole discretion
                  are unlawful, offensive, threatening, libellous, defamatory,
                  pornographic, obscene or otherwise objectionable or violates
                  any party’s intellectual property or these Terms of Service.
                </li>
                <li>
                  Farmaswift™ does not warrant that the quality of any products,
                  services, information, or other material purchased or obtained
                  by you through the Service will meet your expectations, or
                  that any errors in the Service will be corrected.
                </li>
                <li>
                  You expressly understand and agree that Farmaswift™ shall not
                  be liable for any direct, indirect, incidental, special,
                  consequential or exemplary damages, including but not limited
                  to, damages for loss of profits, goodwill, use, data or other
                  intangible losses resulting from the use of or inability to
                  use the service.
                </li>
                <li>
                  In no event shall Farmaswift™ or our suppliers be liable for
                  lost profits or any special, incidental or consequential
                  damages arising out of or in connection with our site,our
                  services or this agreement (however arising including
                  negligence). You agree to indemnify and hold us and (as
                  applicable) our parent, subsidiaries, affiliates, Farmaswift™
                  partners, officers, directors, agents, and employees, harmless
                  from any claim or demand, including reasonable attorneys’
                  fees, made by any third party due to or arising out of your
                  breach of this Agreement or the documents it incorporates by
                  reference, or your violation of any law or the rights of a
                  third party.
                </li>
                <li>
                  Technical support is only provided to paying account holders
                  and is only available via email and if agreed upon earlier via
                  phone and request ticketing system.
                </li>
                <li>
                  You agree not to reproduce, duplicate, copy, sell, resell or
                  exploit any portion of the Service, use of the Service, or
                  access to the Service without the express written permission
                  by Farmaswift™.
                </li>
                <li>
                  We do not claim any intellectual property rights over the
                  material you provide to the Farmaswift™ service.
                </li>
                <li>
                  Verbal or written abuse of any kind of any Farmaswift™
                  customer, employee, member, or officer will result in
                  immediate account termination.
                </li>
                <li>
                  By uploading images and item description content to
                  Farmaswift.in, you agree to allow other internet users to view
                  them and you agree to allow Farmaswift™ to display and store
                  them and you agree that Farmaswift™ can, at any time, review
                  all the content submitted by you to its Service.
                </li>
                <li>
                  The failure of Farmaswift™ to exercise or enforce any right or
                  provision of the Terms of Service shall not constitute a
                  waiver of such right or provision. The Terms of Service
                  constitutes the entire agreement between you and Farmaswift™
                  and govern your use of the Service, superseding any prior
                  agreements between you and Farmaswift™ (including, but not
                  limited to, any prior versions of the Terms of Service).
                </li>
                <li>
                  You shall not purchase search engine or other pay per click
                  keywords (such as Google AdWords), or domain names that use
                  Farmaswift™ or Farmaswift™ trademarks and/or variations and
                  misspellings thereof.
                </li>
                <li>
                  Farmaswift™ does not pre-screen Content and it is in their
                  sole discretion to refuse or remove any Content that is
                  available via the Service.
                </li>
                <li>
                  Questions about the Terms of Service should be sent to support
                  at support@farmswift.com.
                </li>
              </ul>
            </section>

            {/* Payment of Fees */}
            <section className="terms-section">
              <h2>Payment of Fees</h2>
              <p>
                There are different payment term options available, and
                depending on the payment term decided with Farmaswift™ the
                merchant has to pay on the pre-decided monthly, quarterly,
                half-yearly or yearly terms.
              </p>
              <ul>
                <li>
                  The merchant has to pay within 7 days from the date of
                  Invoice, or he/she risks the chance of closure/termination of
                  the online store.
                </li>
                <li>
                  All fees are exclusive of all state and central taxes, service
                  sales tax or other taxes, fees or charges now in force or
                  enacted in the future (“Taxes”).
                </li>
                <li>Farmaswift™ does not provide refunds.</li>
              </ul>
            </section>

            {/* Cancellation and Termination */}
            <section className="terms-section">
              <h2>Cancellation and Termination</h2>
              <ul>
                <li>
                  Once your account is cancelled all of your Content will be
                  immediately deleted from the Service. Since deletion of all
                  data is final please be sure that you do in fact want to
                  cancel your account before doing so.
                </li>
                <li>
                  We reserve the right to modify or terminate the Farmaswift™
                  Service for any reason, without notice at any time.
                </li>
                <li>
                  Fraud: Without limiting any other remedies, Farmaswift™ may
                  suspend or terminate your account if we suspect that you (by
                  conviction, settlement, insurance or escrow investigation, or
                  otherwise) have engaged in fraudulent activity in connection
                  with the Site.
                </li>
              </ul>
            </section>

            {/* Modifications */}
            <section className="terms-section">
              <h2>Modifications to the Service and Prices</h2>
              <ul>
                <li>
                  Farmaswift™ reserves the right at any time to time to modify
                  or discontinue, the Service (or any part thereof) with or
                  without notice. Use of Farmaswift™ are subject to change upon
                  14 days notice from Farmaswift™. Such notice may be provided
                  at any time by posting the changes.
                </li>
                <li>
                  Farmaswift™ shall not be liable to you or to any third party
                  for any modification, price change, suspension or
                  discontinuance of the Service.
                </li>
              </ul>
            </section>

            {/* Banned Items */}
            <section className="terms-section">
              <h2>Banned restricted products and services</h2>
              <p>
                You shall not, directly or indirectly, offer, attempt  to offer,
                trade or attempt  to trade in any  item, the dealing of which
                is prohibited or restricted in any manner under the provisions
                of any applicable  law,   rule, regulation or guideline for the
                time being in force.
              </p>
              <ul>
                <li>
                  “Securities” within the meaning of the Securities Contract
                  Regulation Act, 1956, including shares, bonds, debentures,
                  etc. and/or any other financial instruments/assets of any
                  description.
                </li>
                <li>
                  Living, dead creatures and/or the whole or any part of any
                  animal which has been kept or preserved by any means whether
                  artificial or natural including rugs, skins, specimens of
                  animals, antlers, horns, hair, feathers, nails, teeth, musk,
                  eggs, nests, other animal products of any description. Weapons
                  of any description.
                </li>
                <li>
                  Liquor, tobacco products, drugs, psychotropic substances,
                  narcotics, intoxicants of any description, medicines,
                  palliative/curative substances.
                </li>
                <li>
                  Religious items, including books, artifacts, etc. of any
                  description or any other such item which is likely to affect
                  the religious sentiments of any person.
                </li>
                <li>
                  “Antiquities” and “Art Treasures” in violation of the
                  provisions of the Antiquities and Art Treasures Act, 1972.
                </li>
                <li>Used cellular phone SIM Cards.</li>
              </ul>
              <p>
                Furthermore, you agree to display and adhere to a terms of use
                or other user-type agreement, as well as a privacy policy,
                governing Your operation of Your Store and Your conduct with
                Your Store’s customers.
              </p>
            </section>
          </div>
        </div>
        <CompanyInfoFooter />
      </div>
      {/* Right Column (for spacing/alignment in large screens) */}
      <div />
    </div>
  );
}
