
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  LockKeyhole,
  Database,
  Cookie,
  UserCheck,
  Mail,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

const policySections = [
  {
    id: "information",
    icon: Database,
    title: "1. Information We Collect",
    content: (
      <>
        <p>
          When you interact with WanderNest Travels, you may choose to
          share personal information with us through our enquiry forms
          or other communication channels.
        </p>
        <p>This information may include:</p>
        <ul>
          <li>Your name and contact details.</li>
          <li>Your email address and phone number.</li>
          <li>Your travel preferences and destination interests.</li>
          <li>Travel dates, group size and approximate budget.</li>
          <li>Any additional information you voluntarily provide.</li>
        </ul>
      </>
    ),
  },
  {
    id: "usage",
    icon: UserCheck,
    title: "2. How We Use Your Information",
    content: (
      <>
        <p>
          Information you provide may be used to understand your travel
          requirements and respond to your enquiries.
        </p>
        <ul>
          <li>To respond to travel enquiries and questions.</li>
          <li>To understand your destination and travel preferences.</li>
          <li>To prepare relevant travel suggestions or proposals.</li>
          <li>To communicate with you about your enquiry.</li>
          <li>To improve our website and visitor experience.</li>
        </ul>
        <p>
          We do not use the information you provide for purposes
          unrelated to your interaction with us without an appropriate
          basis or permission where required.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    icon: LockKeyhole,
    title: "3. Sharing of Information",
    content: (
      <>
        <p>
          We do not sell your personal information.
        </p>
        <p>
          Information may be shared with relevant service providers
          when necessary to respond to your request or support a
          travel-related service. Any such sharing should be limited
          to what is reasonably necessary for the relevant purpose.
        </p>
        <p>
          We may also disclose information where required by applicable
          law or a valid legal request.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    icon: Cookie,
    title: "4. Cookies and Website Technologies",
    content: (
      <>
        <p>
          Our website may use cookies or similar technologies to
          support website functionality and understand how visitors
          interact with its pages.
        </p>
        <p>
          You can manage or disable cookies through your browser
          settings. Some website features may not function as
          intended if certain cookies are disabled.
        </p>
      </>
    ),
  },
  {
    id: "security",
    icon: ShieldCheck,
    title: "5. Data Security",
    content: (
      <>
        <p>
          We take reasonable steps to protect the personal information
          shared with us from unauthorized access, misuse, alteration
          or disclosure.
        </p>
        <p>
          However, no method of transmitting or storing information
          online can be guaranteed to be completely secure.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    icon: Database,
    title: "6. Data Retention",
    content: (
      <>
        <p>
          Personal information may be retained for as long as necessary
          to respond to enquiries, provide requested services, maintain
          relevant records or meet applicable legal requirements.
        </p>
        <p>
          When information is no longer required, reasonable steps
          should be taken to delete it or securely dispose of it,
          subject to applicable obligations.
        </p>
      </>
    ),
  },
  {
    id: "rights",
    icon: UserCheck,
    title: "7. Your Privacy Choices",
    content: (
      <>
        <p>
          You may contact us to request access to, correction of or
          deletion of personal information you have shared, subject
          to applicable laws and legitimate record-keeping requirements.
        </p>
        <p>
          You may also ask us to stop sending non-essential
          communications.
        </p>
      </>
    ),
  },
  {
    id: "external",
    icon: LockKeyhole,
    title: "8. Third-Party Websites",
    content: (
      <p>
        Our website may contain links to external websites or services.
        These websites operate under their own privacy policies and
        practices. We encourage you to review their policies before
        sharing personal information with them.
      </p>
    ),
  },
  {
    id: "children",
    icon: UserCheck,
    title: "9. Children's Privacy",
    content: (
      <p>
        Our website is not intended to knowingly collect personal
        information directly from children without appropriate
        involvement or authorization from a parent or legal guardian.
        If you believe a child has shared personal information with
        us inappropriately, please contact us.
      </p>
    ),
  },
  {
    id: "changes",
    icon: ShieldCheck,
    title: "10. Changes to This Policy",
    content: (
      <p>
        We may update this Privacy Policy from time to time to reflect
        changes in our website, services or applicable requirements.
        Any revised version will be published on this page with an
        updated effective date.
      </p>
    ),
  },
];

const PrivacyPolicy = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <style>{`
        .wn-privacy {
          overflow: hidden;
          background: #F7F5F0;
          color: #182533;
        }

        /* Hero */

        .wn-privacy__hero {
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
          text-align: center;
          color: #FFFFFF;
        }

        .wn-privacy__hero-content {
          max-width: 700px;
        }

        .wn-privacy__eyebrow {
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

        .wn-privacy__hero h1 {
          margin: 0;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(38px, 6vw, 58px);
          font-weight: 500;
        }

        .wn-privacy__hero h1 span {
          color: #E5CC91;
          font-style: italic;
        }

        .wn-privacy__hero p {
          max-width: 480px;
          margin: 15px auto 0;
          color: rgba(255,255,255,0.76);
          font-size: 12px;
          line-height: 1.9;
        }

        /* Intro */

        .wn-privacy__intro {
          max-width: 850px;
          margin: 0 auto;
          padding: 55px 24px 35px;
          text-align: center;
        }

        .wn-privacy__intro-icon {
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

        .wn-privacy__intro h2 {
          margin: 0 0 12px;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 28px;
          font-weight: 500;
        }

        .wn-privacy__intro p {
          max-width: 650px;
          margin: 0 auto;
          color: #6B7280;
          font-size: 12px;
          line-height: 1.9;
        }

        /* Content layout */

        .wn-privacy__layout {
          display: grid;
          grid-template-columns: 220px minmax(0, 1fr);
          align-items: start;
          gap: 45px;
          max-width: 1120px;
          margin: 0 auto;
          padding: 30px 24px 85px;
        }

        /* Sidebar */

        .wn-privacy__sidebar {
          position: sticky;
          top: 110px;
          padding: 22px 18px;
          border: 1px solid #E7E3DA;
          background: #FFFFFF;
        }

        .wn-privacy__sidebar h3 {
          margin: 0 0 15px;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 17px;
          font-weight: 500;
        }

        .wn-privacy__sidebar nav {
          display: grid;
          gap: 3px;
        }

        .wn-privacy__sidebar a {
          display: block;
          padding: 8px 9px;
          border-left: 2px solid transparent;
          color: #6B7280;
          font-size: 10px;
          line-height: 1.5;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .wn-privacy__sidebar a:hover {
          border-left-color: #C9A45C;
          background: #F8F6F1;
          color: #0B1F33;
        }

        /* Policy sections */

        .wn-privacy__content {
          min-width: 0;
          padding: 34px;
          border: 1px solid rgba(11,31,51,0.07);
          background: #FFFFFF;
        }

        .wn-privacy__updated {
          display: inline-block;
          margin-bottom: 25px;
          padding: 8px 12px;
          background: #F5F1E8;
          color: #98743A;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.3px;
        }

        .wn-privacy__section {
          display: grid;
          grid-template-columns: 38px minmax(0, 1fr);
          gap: 15px;
          padding: 25px 0;
          border-bottom: 1px solid #ECEAE5;
          scroll-margin-top: 100px;
        }

        .wn-privacy__section:first-of-type {
          padding-top: 5px;
        }

        .wn-privacy__section:last-child {
          border-bottom: 0;
          padding-bottom: 5px;
        }

        .wn-privacy__section-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 37px;
          height: 37px;
          border: 1px solid #E8DFCD;
          background: #F8F5ED;
          color: #A27B37;
        }

        .wn-privacy__section h3 {
          margin: 2px 0 12px;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 20px;
          font-weight: 500;
          line-height: 1.4;
        }

        .wn-privacy__section p {
          margin: 0 0 11px;
          color: #68727B;
          font-size: 11px;
          line-height: 1.9;
        }

        .wn-privacy__section p:last-child {
          margin-bottom: 0;
        }

        .wn-privacy__section ul {
          display: grid;
          gap: 8px;
          margin: 12px 0;
          padding-left: 18px;
          color: #68727B;
          font-size: 11px;
          line-height: 1.8;
        }

        .wn-privacy__section li::marker {
          color: #B18B4B;
        }

        /* Contact strip */

        .wn-privacy__contact {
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

        .wn-privacy__contact h2 {
          margin: 0 0 7px;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 23px;
          font-weight: 500;
        }

        .wn-privacy__contact p {
          margin: 0;
          color: rgba(255,255,255,0.7);
          font-size: 11px;
          line-height: 1.7;
        }

        .wn-privacy__contact-link {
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

        .wn-privacy__contact-link:hover {
          background: #E5CC91;
        }

        .wn-privacy__back {
          display: flex;
          justify-content: center;
          padding: 0 20px 50px;
        }

        .wn-privacy__back a {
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
          .wn-privacy__layout {
            grid-template-columns: 1fr;
            gap: 20px;
            max-width: 720px;
          }

          .wn-privacy__sidebar {
            position: static;
          }

          .wn-privacy__sidebar nav {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .wn-privacy__contact {
            margin-right: 24px;
            margin-left: 24px;
          }
        }

        @media (max-width: 600px) {
          .wn-privacy__hero {
            min-height: 275px;
            padding: 50px 18px;
          }

          .wn-privacy__hero h1 {
            font-size: 39px;
          }

          .wn-privacy__intro {
            padding: 40px 20px 25px;
          }

          .wn-privacy__intro h2 {
            font-size: 25px;
          }

          .wn-privacy__layout {
            padding: 20px 15px 55px;
          }

          .wn-privacy__sidebar {
            padding: 18px 14px;
          }

          .wn-privacy__sidebar nav {
            grid-template-columns: 1fr 1fr;
          }

          .wn-privacy__sidebar a {
            font-size: 9px;
          }

          .wn-privacy__content {
            padding: 22px 17px;
          }

          .wn-privacy__section {
            grid-template-columns: 30px minmax(0, 1fr);
            gap: 11px;
            padding: 21px 0;
          }

          .wn-privacy__section-icon {
            width: 30px;
            height: 30px;
          }

          .wn-privacy__section-icon svg {
            width: 15px;
            height: 15px;
          }

          .wn-privacy__section h3 {
            font-size: 18px;
          }

          .wn-privacy__contact {
            align-items: flex-start;
            flex-direction: column;
            margin: 0 15px 55px;
            padding: 25px 20px;
          }

          .wn-privacy__contact h2 {
            font-size: 21px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-privacy *,
          .wn-privacy *::before,
          .wn-privacy *::after {
            animation: none !important;
            transition: none !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      <main className="wn-privacy">
        {/* Hero */}
        <section className="wn-privacy__hero">
          <motion.div
            className="wn-privacy__hero-content"
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 20 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.7,
            }}
          >
            <div className="wn-privacy__eyebrow">
              <ShieldCheck size={14} />
              YOUR PRIVACY MATTERS
            </div>

            <h1>
              Privacy <span>Policy</span>
            </h1>

            <p>
              Your trust matters to us. Learn how information
              shared with WanderNest Travels may be collected,
              used and protected.
            </p>
          </motion.div>
        </section>

        {/* Introduction */}
        <section className="wn-privacy__intro">
          <div className="wn-privacy__intro-icon">
            <LockKeyhole size={24} />
          </div>

          <h2>Your Information. Your Trust.</h2>

          <p>
            This Privacy Policy explains how WanderNest Travels
            handles personal information when you visit our website
            or contact us about travel services. Please read it
            carefully to understand our approach to privacy.
          </p>
        </section>

        {/* Policy content */}
        <div className="wn-privacy__layout">
          <aside className="wn-privacy__sidebar">
            <h3>On This Page</h3>

            <nav aria-label="Privacy policy sections">
              {policySections.map((section) => (
                <a key={section.id} href={`#${section.id}`}>
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <article className="wn-privacy__content">
            <span className="wn-privacy__updated">
              Effective date: 5 December 2026
            </span>

            {policySections.map((section) => {
              const Icon = section.icon;

              return (
                <section
                  className="wn-privacy__section"
                  id={section.id}
                  key={section.id}
                >
                  <div className="wn-privacy__section-icon">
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
        <section className="wn-privacy__contact">
          <div>
            <h2>Have a Privacy-Related Question?</h2>
            <p>
              If you have questions about this policy or the
              information you have shared, please get in touch.
            </p>
          </div>

          <Link
            to="/contact"
            className="wn-privacy__contact-link"
          >
            Contact Us
            <ArrowRight size={14} />
          </Link>
        </section>

        <div className="wn-privacy__back">
          <Link to="/">
            <ArrowLeft size={14} />
            Back to Home
          </Link>
        </div>
      </main>
    </>
  );
};

export default PrivacyPolicy;
