
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  ArrowRight,
  Compass,
  Clock3,
  Sparkles,
} from "lucide-react";

import ContactForm from "../components/forms/ContactForm";

const Contact = () => {
  const prefersReducedMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 22,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const quickLinks = [
    {
      title: "Explore Destinations",
      description: "Find inspiration for your next getaway.",
      path: "/destinations",
    },
    {
      title: "Holiday Packages",
      description: "Discover curated travel options.",
      path: "/packages",
    },
    {
      title: "Frequently Asked Questions",
      description: "Find answers to common travel queries.",
      path: "/faq",
    },
  ];

  return (
    <>
      <style>{`
        .wn-contact-page {
          overflow: hidden;
          background: #FFFFFF;
          color: #182533;
        }

        .wn-contact-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding-inline: 32px;
        }

        /* Hero */

        .wn-contact-hero {
          position: relative;
          display: flex;
          align-items: center;
          min-height: 285px;
          overflow: hidden;
          background: #0B1F33;
          isolation: isolate;
        }

        .wn-contact-hero__image {
          position: absolute;
          inset: 0;
          z-index: -2;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }

        .wn-contact-hero__overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(
            90deg,
            rgba(5, 20, 34, 0.88),
            rgba(5, 20, 34, 0.48)
          );
        }

        .wn-contact-hero__content {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 55px 32px;
        }

        .wn-contact-hero__eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 13px;
          color: #E5CC91;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.7px;
          text-transform: uppercase;
        }

        .wn-contact-hero__eyebrow::before {
          width: 27px;
          height: 1px;
          background: #C9A45C;
          content: "";
        }

        .wn-contact-hero__title {
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(40px, 6vw, 60px);
          font-weight: 500;
          line-height: 1.15;
        }

        .wn-contact-hero__title span {
          color: #E5CC91;
          font-style: italic;
        }

        .wn-contact-hero__description {
          max-width: 500px;
          margin: 14px 0 0;
          color: rgba(255,255,255,0.8);
          font-size: 13px;
          line-height: 1.8;
        }

        /* Main contact section */

        .wn-contact-main {
          padding: 65px 0 72px;
          background: #F7F5F0;
        }

        .wn-contact-main__grid {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          align-items: start;
          gap: 48px;
        }

        .wn-contact-info {
          padding-top: 9px;
        }

        .wn-contact-label {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 13px;
          color: #C9A45C;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
        }

        .wn-contact-label::before {
          width: 26px;
          height: 1px;
          background: #C9A45C;
          content: "";
        }

        .wn-contact-info__title {
          margin: 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(32px, 4vw, 43px);
          font-weight: 500;
          line-height: 1.2;
        }

        .wn-contact-info__title span {
          color: #C9A45C;
          font-style: italic;
        }

        .wn-contact-info__description {
          margin: 15px 0 0;
          color: #6B7280;
          font-size: 13px;
          line-height: 1.9;
        }

        .wn-contact-info__cards {
          display: flex;
          flex-direction: column;
          gap: 13px;
          margin-top: 27px;
        }

        .wn-contact-info__card {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 17px;
          border: 1px solid rgba(11,31,51,0.09);
          background: #FFFFFF;
        }

        .wn-contact-info__icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 39px;
          height: 39px;
          border: 1px solid rgba(201,164,92,0.45);
          border-radius: 50%;
          color: #C9A45C;
        }

        .wn-contact-info__card h3 {
          margin: 0 0 5px;
          color: #0B1F33;
          font-size: 13px;
          font-weight: 700;
        }

        .wn-contact-info__card p {
          margin: 0;
          color: #6B7280;
          font-size: 11px;
          line-height: 1.7;
        }

        .wn-contact-info__note {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-top: 21px;
          color: #6B7280;
          font-size: 11px;
          line-height: 1.7;
        }

        .wn-contact-info__note svg {
          flex-shrink: 0;
          margin-top: 1px;
          color: #C9A45C;
        }

        /* Form panel */

        .wn-contact-form-panel {
          padding: 30px;
          border: 1px solid rgba(11,31,51,0.08);
          background: #FFFFFF;
          box-shadow: 0 12px 35px rgba(11,31,51,0.045);
        }

        .wn-contact-form-panel__heading {
          margin-bottom: 23px;
        }

        .wn-contact-form-panel__heading h2 {
          margin: 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 28px;
          font-weight: 500;
        }

        .wn-contact-form-panel__heading p {
          margin: 8px 0 0;
          color: #6B7280;
          font-size: 12px;
          line-height: 1.7;
        }

        /* Quick links */

        .wn-contact-explore {
          padding: 58px 0;
          background: #FFFFFF;
        }

        .wn-contact-explore__heading {
          margin-bottom: 24px;
        }

        .wn-contact-explore__heading h2 {
          margin: 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(28px, 3vw, 36px);
          font-weight: 500;
        }

        .wn-contact-explore__heading p {
          margin: 9px 0 0;
          color: #6B7280;
          font-size: 12px;
          line-height: 1.8;
        }

        .wn-contact-explore__grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .wn-contact-explore__card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          min-height: 100px;
          padding: 19px;
          border: 1px solid rgba(11,31,51,0.1);
          color: #0B1F33;
          text-decoration: none;
          transition:
            border-color 0.25s ease,
            transform 0.25s ease,
            background 0.25s ease;
        }

        .wn-contact-explore__card:hover {
          transform: translateY(-4px);
          border-color: #C9A45C;
          background: #F7F5F0;
        }

        .wn-contact-explore__card h3 {
          margin: 0;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 18px;
          font-weight: 500;
        }

        .wn-contact-explore__card p {
          margin: 6px 0 0;
          color: #6B7280;
          font-size: 11px;
          line-height: 1.6;
        }

        .wn-contact-explore__arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 32px;
          height: 32px;
          border: 1px solid rgba(201,164,92,0.6);
          border-radius: 50%;
          color: #C9A45C;
        }

        /* Bottom CTA */

        .wn-contact-bottom {
          padding: 43px 25px;
          background: #0B1F33;
          text-align: center;
        }

        .wn-contact-bottom h2 {
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(28px, 4vw, 39px);
          font-weight: 500;
        }

        .wn-contact-bottom h2 span {
          color: #E5CC91;
          font-style: italic;
        }

        .wn-contact-bottom p {
          margin: 10px 0 19px;
          color: rgba(255,255,255,0.72);
          font-size: 12px;
          line-height: 1.8;
        }

        .wn-contact-bottom__button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 47px;
          padding: 0 21px;
          background: #C9A45C;
          color: #0B1F33;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
          transition: background 0.25s ease, transform 0.25s ease;
        }

        .wn-contact-bottom__button:hover {
          transform: translateY(-3px);
          background: #E5CC91;
        }

        @media (max-width: 900px) {
          .wn-contact-main__grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .wn-contact-info {
            max-width: 650px;
          }
        }

        @media (max-width: 650px) {
          .wn-contact-container {
            padding-inline: 21px;
          }

          .wn-contact-hero {
            min-height: 255px;
          }

          .wn-contact-hero__content {
            padding: 48px 21px;
          }

          .wn-contact-hero__title {
            font-size: clamp(38px, 10vw, 48px);
          }

          .wn-contact-hero__description {
            font-size: 12px;
          }

          .wn-contact-main {
            padding: 45px 0 49px;
          }

          .wn-contact-main__grid {
            gap: 26px;
          }

          .wn-contact-info__title {
            font-size: 35px;
          }

          .wn-contact-info__description {
            font-size: 12px;
          }

          .wn-contact-info__cards {
            margin-top: 20px;
          }

          .wn-contact-form-panel {
            padding: 21px 17px;
          }

          .wn-contact-form-panel__heading h2 {
            font-size: 25px;
          }

          .wn-contact-explore {
            padding: 45px 0;
          }

          .wn-contact-explore__grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .wn-contact-explore__card {
            min-height: 80px;
            padding: 15px;
          }

          .wn-contact-bottom {
            padding: 38px 20px;
          }
        }

        @media (max-width: 380px) {
          .wn-contact-container {
            padding-inline: 17px;
          }

          .wn-contact-form-panel {
            padding-inline: 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-contact-page *,
          .wn-contact-page *::before,
          .wn-contact-page *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="wn-contact-page">
        {/* Hero */}
        <section className="wn-contact-hero">
          <img
            src="/images/about-2.webp"
            alt=""
            className="wn-contact-hero__image"
            fetchPriority="high"
          />

          <div className="wn-contact-hero__overlay" />

          <motion.div
            className="wn-contact-hero__content"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: prefersReducedMotion ? 0 : 0.13,
                },
              },
            }}
          >
            <motion.div
              className="wn-contact-hero__eyebrow"
              variants={reveal}
            >
              WE WOULD LOVE TO HEAR FROM YOU
            </motion.div>

            <motion.h1
              className="wn-contact-hero__title"
              variants={reveal}
            >
              Let's start a
              <span> conversation.</span>
            </motion.h1>

            <motion.p
              className="wn-contact-hero__description"
              variants={reveal}
            >
              Have a destination in mind or need help planning
              your holiday? Tell us what you're dreaming of.
            </motion.p>
          </motion.div>
        </section>

        {/* Contact and enquiry form */}
        <section className="wn-contact-main">
          <div className="wn-contact-container wn-contact-main__grid">
            <motion.div
              className="wn-contact-info"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: prefersReducedMotion ? 0 : 0.12,
                  },
                },
              }}
            >
              <motion.div
                className="wn-contact-label"
                variants={reveal}
              >
                GET IN TOUCH
              </motion.div>

              <motion.h2
                className="wn-contact-info__title"
                variants={reveal}
              >
                Your next journey
                <span> starts here.</span>
              </motion.h2>

              <motion.p
                className="wn-contact-info__description"
                variants={reveal}
              >
                Whether you have a destination in mind or are
                still exploring ideas, share a few details with
                us. We'll use your enquiry to understand the
                kind of journey you're looking for.
              </motion.p>

              <motion.div
                className="wn-contact-info__cards"
                variants={reveal}
              >
                <div className="wn-contact-info__card">
                  <div className="wn-contact-info__icon">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <h3>Travel Enquiries</h3>
                    <p>
                      Tell us about your destination, dates
                      and travel preferences.
                    </p>
                  </div>
                </div>

                <div className="wn-contact-info__card">
                  <div className="wn-contact-info__icon">
                    <Compass size={18} />
                  </div>
                  <div>
                    <h3>Trip Planning</h3>
                    <p>
                      Explore suitable travel ideas and
                      holiday options.
                    </p>
                  </div>
                </div>

                <div className="wn-contact-info__card">
                  <div className="wn-contact-info__icon">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h3>Send an Enquiry</h3>
                    <p>
                      Use the form to share your questions
                      and travel requirements.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="wn-contact-info__note"
                variants={reveal}
              >
                <Clock3 size={16} />
                <span>
                  Include your preferred travel dates and
                  destination to help us understand your plans.
                </span>
              </motion.div>
            </motion.div>

            <motion.div
              className="wn-contact-form-panel"
              initial={{
                opacity: 0,
                y: prefersReducedMotion ? 0 : 25,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.75,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="wn-contact-form-panel__heading">
                <h2>Send Us an Enquiry</h2>
                <p>
                  Complete the details below and tell us
                  what kind of trip you're planning.
                </p>
              </div>

              <ContactForm />
            </motion.div>
          </div>
        </section>

        {/* Helpful links */}
        <section className="wn-contact-explore">
          <div className="wn-contact-container">
            <motion.div
              className="wn-contact-explore__heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={reveal}
            >
              <h2>Still exploring your options?</h2>
              <p>
                These pages can help you discover more before
                sending your enquiry.
              </p>
            </motion.div>

            <motion.div
              className="wn-contact-explore__grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: prefersReducedMotion ? 0 : 0.12,
                  },
                },
              }}
            >
              {quickLinks.map((item) => (
                <motion.div key={item.path} variants={reveal}>
                  <Link
                    to={item.path}
                    className="wn-contact-explore__card"
                  >
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>

                    <span className="wn-contact-explore__arrow">
                      <ArrowRight size={16} />
                    </span>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="wn-contact-bottom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: prefersReducedMotion ? 0 : 0.12,
                },
              },
            }}
          >
            <motion.h2 variants={reveal}>
              Ready to explore <span>the world?</span>
            </motion.h2>

            <motion.p variants={reveal}>
              Your next memorable journey could begin with
              a simple conversation.
            </motion.p>

            <motion.div variants={reveal}>
              <Link
                to="/plan-your-trip"
                className="wn-contact-bottom__button"
              >
                Plan Your Trip
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.div>
        </section>
      </div>
    </>
  );
};

export default Contact;
