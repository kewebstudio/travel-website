
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  FileText,
  CheckCircle2,
  Plane,
  CalendarDays,
  CreditCard,
  RefreshCcw,
  ShieldCheck,
  AlertCircle,
  Scale,
  Mail,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

const termsSections = [
  {
    id: "acceptance",
    icon: CheckCircle2,
    title: "1. Acceptance of Terms",
    content: (
      <>
        <p>
          By accessing or using the WanderNest Travels website,
          you agree to these Terms & Conditions and any applicable
          policies referenced on this website.
        </p>
        <p>
          If you do not agree with these terms, please discontinue
          use of the website.
        </p>
      </>
    ),
  },
  {
    id: "website",
    icon: FileText,
    title: "2. Website Information",
    content: (
      <>
        <p>
          The information on this website is provided for general
          travel information and enquiry purposes. We make reasonable
          efforts to keep information accurate and updated, but
          destination details, descriptions and availability may change.
        </p>
        <p>
          Website content should not be treated as a confirmed travel
          booking, quotation or guarantee of service.
        </p>
      </>
    ),
  },
  {
    id: "enquiries",
    icon: Mail,
    title: "3. Travel Enquiries and Bookings",
    content: (
      <>
        <p>
          Submitting a travel enquiry through our website does not
          automatically create a booking or guarantee availability.
        </p>
        <p>
          A booking will be considered confirmed only after the relevant
          arrangements, terms, pricing and payment requirements have
          been communicated and accepted through the applicable
          booking process.
        </p>
        <p>
          You are responsible for providing accurate contact details
          and travel information when submitting an enquiry.
        </p>
      </>
    ),
  },
  {
    id: "pricing",
    icon: CreditCard,
    title: "4. Pricing and Payments",
    content: (
      <>
        <p>
          Package prices, where displayed, may be subject to change
          depending on travel dates, availability, selected services,
          taxes and other applicable charges.
        </p>
        <p>
          Where a package is marked as price on request, a quotation
          must be obtained before proceeding with a booking.
        </p>
        <p>
          Applicable payment amounts, payment methods and deadlines
          will be communicated as part of the booking process.
          No payment should be considered confirmation unless the
          relevant booking process confirms it.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    icon: RefreshCcw,
    title: "5. Changes and Cancellations",
    content: (
      <>
        <p>
          Changes to travel arrangements and cancellation requests
          may be subject to the terms of the relevant booking,
          accommodation, transport provider or other service provider.
        </p>
        <p>
          Any applicable cancellation charges, modification fees,
          refund conditions or deadlines will depend on the
          arrangements confirmed for your booking.
        </p>
        <p>
          Please review the specific booking terms provided to you
          before confirming your travel arrangements.
        </p>
      </>
    ),
  },
  {
    id: "travel-documents",
    icon: Plane,
    title: "6. Travel Documents and Requirements",
    content: (
      <>
        <p>
          Travellers are responsible for ensuring that they have
          the required travel documents, identification, visas,
          permits and other documentation needed for their journey.
        </p>
        <p>
          International travel requirements may vary by destination
          and can change. Travellers should verify applicable
          requirements with the relevant official authorities
          before departure.
        </p>
      </>
    ),
  },
  {
    id: "third-party",
    icon: ShieldCheck,
    title: "7. Third-Party Services",
    content: (
      <>
        <p>
          Travel arrangements may involve independent service
          providers such as airlines, hotels, transport operators,
          activity organisers or other travel-related businesses.
        </p>
        <p>
          Services supplied by third parties may be governed by
          their own terms, conditions and policies. Where applicable,
          those terms should be reviewed before confirming an
          arrangement.
        </p>
      </>
    ),
  },
  {
    id: "responsibilities",
    icon: AlertCircle,
    title: "8. User Responsibilities",
    content: (
      <>
        <p>When using this website, you agree not to:</p>
        <ul>
          <li>Submit false, misleading or inaccurate information.</li>
          <li>Use the website for unlawful or unauthorized purposes.</li>
          <li>Attempt to disrupt or interfere with website operations.</li>
          <li>Copy or misuse website content without permission.</li>
          <li>Access restricted areas or systems without authorization.</li>
        </ul>
      </>
    ),
  },
  {
    id: "intellectual-property",
    icon: FileText,
    title: "9. Intellectual Property",
    content: (
      <p>
        Unless otherwise stated, the website's text, design,
        branding, graphics and other original content are protected
        by applicable intellectual property laws. You may not
        reproduce, distribute, modify or commercially use such
        material without prior permission from the relevant rights
        holder.
      </p>
    ),
  },
  {
    id: "liability",
    icon: Scale,
    title: "10. Limitation of Liability",
    content: (
      <>
        <p>
          To the extent permitted by applicable law, WanderNest
          Travels shall not be responsible for losses arising from
          reliance on general website information, temporary website
          interruptions or circumstances outside its reasonable
          control.
        </p>
        <p>
          Nothing in these terms excludes or limits any liability
          that cannot legally be excluded or limited under applicable
          law. Any responsibilities relating to confirmed travel
          arrangements will be governed by the applicable booking
          terms and legal requirements.
        </p>
      </>
    ),
  },
  {
    id: "privacy",
    icon: ShieldCheck,
    title: "11. Privacy",
    content: (
      <p>
        Your use of this website may involve the collection and
        processing of personal information. Please refer to our
        <Link to="/privacy-policy" className="wn-terms__inline-link">
          {" "}Privacy Policy
        </Link>
        {" "}for information about how personal information is handled.
      </p>
    ),
  },
  {
    id: "governing",
    icon: Scale,
    title: "12. Governing Law",
    content: (
      <p>
        These Terms & Conditions are subject to applicable laws.
        Any disputes arising from the use of this website or
        related services will be handled in accordance with
        applicable legal requirements and any valid contractual
        arrangements.
      </p>
    ),
  },
  {
    id: "updates",
    icon: RefreshCcw,
    title: "13. Changes to These Terms",
    content: (
      <p>
        We may revise these Terms & Conditions from time to time
        to reflect changes in our website, services or applicable
        requirements. Updated terms will be published on this page
        with a revised effective date. Continued use of the website
        after publication of changes constitutes acceptance where
        permitted by applicable law.
      </p>
    ),
  },
];

const TermsConditions = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <style>{`
        .wn-terms {
          overflow: hidden;
          background: #F7F5F0;
          color: #182533;
        }

        /* Hero */

        .wn-terms__hero {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 320px;
          padding: 65px 22px;
          background:
            linear-gradient(
              rgba(7, 25, 42, 0.87),
              rgba(7, 25, 42, 0.78)
            ),
            url("/images/desktop-hero.webp") center / cover no-repeat;
          color: #FFFFFF;
          text-align: center;
        }

        .wn-terms__hero-content {
          max-width: 700px;
        }

        .wn-terms__eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 15px;
          color: #E5CC91;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.4px;
          text-transform: uppercase;
        }

        .wn-terms__hero h1 {
          margin: 0;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(38px, 6vw, 58px);
          font-weight: 500;
        }

        .wn-terms__hero h1 span {
          color: #E5CC91;
          font-style: italic;
        }

        .wn-terms__hero p {
          max-width: 490px;
          margin: 15px auto 0;
          color: rgba(255,255,255,0.76);
          font-size: 12px;
          line-height: 1.9;
        }

        /* Intro */

        .wn-terms__intro {
          max-width: 850px;
          margin: 0 auto;
          padding: 55px 24px 35px;
          text-align: center;
        }

        .wn-terms__intro-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 53px;
          height: 53px;
          margin: 0 auto 16px;
          border: 1px solid #E5DCC8;
          background: #F0EBDD;
          color: #98743A;
        }

        .wn-terms__intro h2 {
          margin: 0 0 12px;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 28px;
          font-weight: 500;
        }

        .wn-terms__intro p {
          max-width: 650px;
          margin: 0 auto;
          color: #6B7280;
          font-size: 12px;
          line-height: 1.9;
        }

        /* Main layout */

        .wn-terms__layout {
          display: grid;
          grid-template-columns: 220px minmax(0, 1fr);
          align-items: start;
          gap: 45px;
          max-width: 1120px;
          margin: 0 auto;
          padding: 30px 24px 85px;
        }

        /* Sidebar */

        .wn-terms__sidebar {
          position: sticky;
          top: 110px;
          padding: 22px 18px;
          border: 1px solid #E7E3DA;
          background: #FFFFFF;
        }

        .wn-terms__sidebar h3 {
          margin: 0 0 15px;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 17px;
          font-weight: 500;
        }

        .wn-terms__sidebar nav {
          display: grid;
          gap: 3px;
        }

        .wn-terms__sidebar a {
          display: block;
          padding: 8px 9px;
          border-left: 2px solid transparent;
          color: #6B7280;
          font-size: 10px;
          line-height: 1.5;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .wn-terms__sidebar a:hover {
          border-left-color: #C9A45C;
          background: #F8F6F1;
          color: #0B1F33;
        }

        /* Terms content */

        .wn-terms__content {
          min-width: 0;
          padding: 34px;
          border: 1px solid rgba(11,31,51,0.07);
          background: #FFFFFF;
        }

        .wn-terms__updated {
          display: inline-block;
          margin-bottom: 25px;
          padding: 8px 12px;
          background: #F5F1E8;
          color: #98743A;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.3px;
        }

        .wn-terms__section {
          display: grid;
          grid-template-columns: 38px minmax(0, 1fr);
          gap: 15px;
          padding: 25px 0;
          border-bottom: 1px solid #ECEAE5;
          scroll-margin-top: 100px;
        }

        .wn-terms__section:first-of-type {
          padding-top: 5px;
        }

        .wn-terms__section:last-child {
          padding-bottom: 5px;
          border-bottom: 0;
        }

        .wn-terms__section-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 37px;
          height: 37px;
          border: 1px solid #E8DFCD;
          background: #F8F5ED;
          color: #A27B37;
        }

        .wn-terms__section h3 {
          margin: 2px 0 12px;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 20px;
          font-weight: 500;
          line-height: 1.4;
        }

        .wn-terms__section p {
          margin: 0 0 11px;
          color: #68727B;
          font-size: 11px;
          line-height: 1.9;
        }

        .wn-terms__section p:last-child {
          margin-bottom: 0;
        }

        .wn-terms__section ul {
          display: grid;
          gap: 8px;
          margin: 12px 0;
          padding-left: 18px;
          color: #68727B;
          font-size: 11px;
          line-height: 1.8;
        }

        .wn-terms__section li::marker {
          color: #B18B4B;
        }

        .wn-terms__inline-link {
          color: #98743A;
          font-weight: 600;
          text-decoration: none;
        }

        .wn-terms__inline-link:hover {
          text-decoration: underline;
        }

        /* Contact */

        .wn-terms__contact {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          max-width: 1120px;
          margin: 0 auto 75px;
          padding: 28px 32px;
          background: #0B1F33;
          color: #FFFFFF;
        }

        .wn-terms__contact h2 {
          margin: 0 0 7px;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 23px;
          font-weight: 500;
        }

        .wn-terms__contact p {
          margin: 0;
          color: rgba(255,255,255,0.7);
          font-size: 11px;
          line-height: 1.7;
        }

        .wn-terms__contact-link {
          display: inline-flex;
          flex-shrink: 0;
          align-items: center;
          gap: 8px;
          padding: 13px 18px;
          background: #C9A45C;
          color: #0B1F33;
          font-size: 10px;
          font-weight: 700;
          text-decoration: none;
          transition: background 0.2s ease;
        }

        .wn-terms__contact-link:hover {
          background: #E5CC91;
        }

        .wn-terms__back {
          display: flex;
          justify-content: center;
          padding: 0 20px 50px;
        }

        .wn-terms__back a {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #98743A;
          font-size: 11px;
          font-weight: 700;
          text-decoration: none;
        }

        /* Responsive */

        @media (max-width: 850px) {
          .wn-terms__layout {
            grid-template-columns: 1fr;
            gap: 20px;
            max-width: 720px;
          }

          .wn-terms__sidebar {
            position: static;
          }

          .wn-terms__sidebar nav {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .wn-terms__contact {
            margin-right: 24px;
            margin-left: 24px;
          }
        }

        @media (max-width: 600px) {
          .wn-terms__hero {
            min-height: 275px;
            padding: 50px 18px;
          }

          .wn-terms__hero h1 {
            font-size: 39px;
          }

          .wn-terms__intro {
            padding: 40px 20px 25px;
          }

          .wn-terms__intro h2 {
            font-size: 25px;
          }

          .wn-terms__layout {
            padding: 20px 15px 55px;
          }

          .wn-terms__sidebar {
            padding: 18px 14px;
          }

          .wn-terms__sidebar nav {
            grid-template-columns: 1fr 1fr;
          }

          .wn-terms__sidebar a {
            font-size: 9px;
          }

          .wn-terms__content {
            padding: 22px 17px;
          }

          .wn-terms__section {
            grid-template-columns: 30px minmax(0, 1fr);
            gap: 11px;
            padding: 21px 0;
          }

          .wn-terms__section-icon {
            width: 30px;
            height: 30px;
          }

          .wn-terms__section-icon svg {
            width: 15px;
            height: 15px;
          }

          .wn-terms__section h3 {
            font-size: 18px;
          }

          .wn-terms__contact {
            align-items: flex-start;
            flex-direction: column;
            margin: 0 15px 55px;
            padding: 25px 20px;
          }

          .wn-terms__contact h2 {
            font-size: 21px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-terms *,
          .wn-terms *::before,
          .wn-terms *::after {
            animation: none !important;
            transition: none !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      <main className="wn-terms">
        {/* Hero */}
        <section className="wn-terms__hero">
          <motion.div
            className="wn-terms__hero-content"
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 20 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.7,
            }}
          >
            <div className="wn-terms__eyebrow">
              <FileText size={14} />
              CLEAR EXPECTATIONS, BETTER JOURNEYS
            </div>

            <h1>
              Terms & <span>Conditions</span>
            </h1>

            <p>
              Please review the terms that apply when using
              the WanderNest Travels website and making
              travel enquiries.
            </p>
          </motion.div>
        </section>

        {/* Introduction */}
        <section className="wn-terms__intro">
          <div className="wn-terms__intro-icon">
            <Scale size={24} />
          </div>

          <h2>Understanding Our Terms</h2>

          <p>
            These terms explain the general conditions for using
            our website and enquiring about travel services.
            Please read them carefully before proceeding with
            any travel arrangements.
          </p>
        </section>

        {/* Terms content */}
        <div className="wn-terms__layout">
          <aside className="wn-terms__sidebar">
            <h3>On This Page</h3>

            <nav aria-label="Terms and conditions sections">
              {termsSections.map((section) => (
                <a key={section.id} href={`#${section.id}`}>
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <article className="wn-terms__content">
            <span className="wn-terms__updated">
              Effective date: 5 December 2026
            </span>

            {termsSections.map((section) => {
              const Icon = section.icon;

              return (
                <section
                  className="wn-terms__section"
                  id={section.id}
                  key={section.id}
                >
                  <div className="wn-terms__section-icon">
                    <Icon size={18} />
                  </div>

                  <div>
                    <h3>{section.title}</h3>
                    {section.content}
                  </div>
                </section>
              );
            })}
          </article>
        </div>

        {/* Contact */}
        <section className="wn-terms__contact">
          <div>
            <h2>Need More Information?</h2>
            <p>
              Have a question about these terms or your travel enquiry?
              We'd be happy to hear from you.
            </p>
          </div>

          <Link
            to="/contact"
            className="wn-terms__contact-link"
          >
            Contact Us
            <ArrowRight size={14} />
          </Link>
        </section>

        <div className="wn-terms__back">
          <Link to="/">
            <ArrowLeft size={14} />
            Back to Home
          </Link>
        </div>
      </main>
    </>
  );
};

export default TermsConditions;
