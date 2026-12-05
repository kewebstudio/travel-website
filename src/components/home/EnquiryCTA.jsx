
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Sparkles,
  Send,
} from "lucide-react";

const EnquiryCTA = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <style>{`
        .wn-enquiry-cta {
          position: relative;
          overflow: hidden;
          padding: 66px 32px;
          background: #0B1F33;
          color: #FFFFFF;
          isolation: isolate;
        }

        .wn-enquiry-cta::before {
          position: absolute;
          top: -180px;
          right: -100px;
          width: 420px;
          height: 420px;
          border: 1px solid rgba(201, 164, 92, 0.18);
          border-radius: 50%;
          content: "";
          pointer-events: none;
        }

        .wn-enquiry-cta::after {
          position: absolute;
          top: -125px;
          right: -45px;
          width: 310px;
          height: 310px;
          border: 1px solid rgba(201, 164, 92, 0.14);
          border-radius: 50%;
          content: "";
          pointer-events: none;
        }

        .wn-enquiry-cta__container {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 35px;
          max-width: 1160px;
          margin: 0 auto;
        }

        .wn-enquiry-cta__content {
          max-width: 690px;
        }

        .wn-enquiry-cta__eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 15px;
          color: #E5CC91;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.8px;
          text-transform: uppercase;
        }

        .wn-enquiry-cta__eyebrow::before {
          width: 28px;
          height: 1px;
          background: #C9A45C;
          content: "";
        }

        .wn-enquiry-cta__title {
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(32px, 4vw, 47px);
          font-weight: 500;
          line-height: 1.2;
        }

        .wn-enquiry-cta__title span {
          color: #E5CC91;
          font-style: italic;
        }

        .wn-enquiry-cta__description {
          max-width: 570px;
          margin: 13px 0 0;
          color: rgba(255, 255, 255, 0.72);
          font-size: 13px;
          line-height: 1.85;
        }

        .wn-enquiry-cta__action {
          flex-shrink: 0;
        }

        .wn-enquiry-cta__button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          min-height: 54px;
          padding: 0 24px;
          border: 1px solid #C9A45C;
          border-radius: 2px;
          background: #C9A45C;
          color: #0B1F33;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
          transition:
            background 0.3s ease,
            color 0.3s ease,
            transform 0.3s ease;
        }

        .wn-enquiry-cta__button:hover {
          transform: translateY(-3px);
          background: #E5CC91;
          border-color: #E5CC91;
        }

        .wn-enquiry-cta__button svg {
          transition: transform 0.3s ease;
        }

        .wn-enquiry-cta__button:hover svg {
          transform: translateX(4px);
        }

        .wn-enquiry-cta__note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          margin-top: 12px;
          color: rgba(255, 255, 255, 0.55);
          font-size: 10px;
          letter-spacing: 0.5px;
        }

        .wn-enquiry-cta__note svg {
          color: #C9A45C;
        }

        .wn-enquiry-cta__decoration {
          position: absolute;
          top: 50%;
          left: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          border: 1px solid rgba(201, 164, 92, 0.28);
          border-radius: 50%;
          color: #C9A45C;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }

        @media (max-width: 800px) {
          .wn-enquiry-cta {
            padding: 55px 25px;
          }

          .wn-enquiry-cta__container {
            align-items: flex-start;
            flex-direction: column;
            gap: 25px;
          }

          .wn-enquiry-cta__action {
            width: 100%;
          }

          .wn-enquiry-cta__button {
            width: 100%;
          }

          .wn-enquiry-cta__note {
            justify-content: flex-start;
          }
        }

        @media (max-width: 480px) {
          .wn-enquiry-cta {
            padding: 43px 20px;
          }

          .wn-enquiry-cta__eyebrow {
            font-size: 9px;
            letter-spacing: 2.2px;
          }

          .wn-enquiry-cta__title {
            font-size: clamp(31px, 8.5vw, 39px);
          }

          .wn-enquiry-cta__description {
            margin-top: 11px;
            font-size: 12px;
            line-height: 1.8;
          }

          .wn-enquiry-cta__container {
            gap: 21px;
          }

          .wn-enquiry-cta__button {
            min-height: 50px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-enquiry-cta *,
          .wn-enquiry-cta *::before,
          .wn-enquiry-cta *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <section className="wn-enquiry-cta">
        <motion.div
          className="wn-enquiry-cta__decoration"
          animate={
            prefersReducedMotion
              ? {}
              : { rotate: 360 }
          }
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Compass size={21} strokeWidth={1.1} />
        </motion.div>

        <motion.div
          className="wn-enquiry-cta__container"
          initial={{
            opacity: 0,
            y: prefersReducedMotion ? 0 : 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="wn-enquiry-cta__content">
            <div className="wn-enquiry-cta__eyebrow">
              YOUR NEXT ADVENTURE AWAITS
            </div>

            <h2 className="wn-enquiry-cta__title">
              Let's plan something
              <span> unforgettable.</span>
            </h2>

            <p className="wn-enquiry-cta__description">
              Tell us where you dream of going. We'll help you
              take the first step towards a journey worth remembering.
            </p>
          </div>

          <div className="wn-enquiry-cta__action">
            <Link
              to="/plan-your-trip"
              className="wn-enquiry-cta__button"
            >
              Start Your Enquiry
              <ArrowRight size={17} />
            </Link>

            <div className="wn-enquiry-cta__note">
              <Sparkles size={13} />
              Your journey starts with one conversation.
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default EnquiryCTA;
