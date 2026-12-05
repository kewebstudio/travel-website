
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Compass, Sparkles } from "lucide-react";

const AboutPreview = () => {
  const prefersReducedMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <>
      <style>{`
        .wn-about-preview,
        .wn-about-preview * {
          box-sizing: border-box;
        }

        .wn-about-preview {
          position: relative;
          overflow: hidden;
          padding: 76px 32px;
          background: var(--ivory, #F7F5F0);
        }

        .wn-about-preview__container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: clamp(40px, 7vw, 95px);
          max-width: 1200px;
          margin: 0 auto;
        }

        /* Image */

        .wn-about-preview__visual {
          position: relative;
          min-width: 0;
          padding: 0 22px 22px 0;
        }

        .wn-about-preview__image-wrap {
          position: relative;
          overflow: hidden;
          aspect-ratio: 5 / 4;
          background: #e8e3d9;
        }

        .wn-about-preview__image {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 1s cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .wn-about-preview__image-wrap:hover
        .wn-about-preview__image {
          transform: scale(1.045);
        }

        .wn-about-preview__image-frame {
          position: absolute;
          right: 0;
          bottom: 0;
          width: 75%;
          height: 75%;
          border-right: 1px solid var(--gold, #C9A45C);
          border-bottom: 1px solid var(--gold, #C9A45C);
          pointer-events: none;
        }

        .wn-about-preview__image-label {
          position: absolute;
          bottom: 35px;
          left: 0;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 13px 17px;
          background: var(--navy, #0B1F33);
          color: #fff;
          font-size: 11px;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        .wn-about-preview__image-label svg {
          color: var(--gold, #C9A45C);
          flex-shrink: 0;
        }

        /* Content */

        .wn-about-preview__content {
          max-width: 510px;
        }

        .wn-about-preview__eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 17px;
          color: var(--gold, #C9A45C);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.8px;
          text-transform: uppercase;
        }

        .wn-about-preview__eyebrow::before {
          width: 28px;
          height: 1px;
          background: var(--gold, #C9A45C);
          content: "";
        }

        .wn-about-preview__title {
          margin: 0;
          color: var(--navy, #0B1F33);
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(34px, 4vw, 49px);
          font-weight: 500;
          line-height: 1.2;
          letter-spacing: -0.6px;
        }

        .wn-about-preview__title span {
          color: var(--gold, #C9A45C);
          font-style: italic;
          font-weight: 400;
        }

        .wn-about-preview__description {
          margin: 20px 0 0;
          color: var(--text-muted, #6B7280);
          font-size: 14px;
          line-height: 1.9;
        }

        /* Values */

        .wn-about-preview__values {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-top: 25px;
          padding-top: 21px;
          border-top: 1px solid rgba(11, 31, 51, 0.12);
        }

        .wn-about-preview__value {
          display: flex;
          align-items: flex-start;
          gap: 11px;
        }

        .wn-about-preview__value-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 35px;
          height: 35px;
          border: 1px solid rgba(201, 164, 92, 0.5);
          border-radius: 50%;
          color: var(--gold, #C9A45C);
        }

        .wn-about-preview__value h3 {
          margin: 0 0 5px;
          color: var(--navy, #0B1F33);
          font-size: 12px;
          font-weight: 700;
        }

        .wn-about-preview__value p {
          margin: 0;
          color: var(--text-muted, #6B7280);
          font-size: 11px;
          line-height: 1.6;
        }

        /* Link */

        .wn-about-preview__link {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-top: 28px;
          padding-bottom: 7px;
          border-bottom: 1px solid var(--gold, #C9A45C);
          color: var(--navy, #0B1F33);
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
          transition: color 0.25s ease, gap 0.25s ease;
        }

        .wn-about-preview__link:hover {
          gap: 18px;
          color: var(--gold, #C9A45C);
        }

        .wn-about-preview__link svg {
          color: var(--gold, #C9A45C);
        }

        /* Tablet */

        @media (max-width: 850px) {
          .wn-about-preview {
            padding: 60px 25px;
          }

          .wn-about-preview__container {
            gap: 35px;
          }

          .wn-about-preview__title {
            font-size: 37px;
          }

          .wn-about-preview__values {
            gap: 14px;
          }
        }

        /* Mobile: content first, image below */

        @media (max-width: 650px) {
          .wn-about-preview {
            padding: 43px 18px 40px;
          }

          .wn-about-preview__container {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: 27px;
          }

          .wn-about-preview__content {
            order: 1;
            max-width: 100%;
          }

          .wn-about-preview__visual {
            order: 2;
            width: 100%;
            padding: 0 12px 12px 0;
          }

          .wn-about-preview__image-wrap {
            aspect-ratio: 16 / 10;
          }

          .wn-about-preview__image-label {
            bottom: 20px;
            padding: 9px 12px;
            font-size: 8px;
            letter-spacing: 0.8px;
          }

          .wn-about-preview__image-label svg {
            width: 13px;
            height: 13px;
          }

          .wn-about-preview__eyebrow {
            margin-bottom: 11px;
            font-size: 9px;
            letter-spacing: 1.8px;
          }

          .wn-about-preview__title {
            max-width: 450px;
            font-size: clamp(32px, 8.5vw, 40px);
            line-height: 1.16;
          }

          .wn-about-preview__description {
            margin-top: 12px;
            font-size: 12px;
            line-height: 1.75;
          }

          .wn-about-preview__values {
            gap: 13px;
            margin-top: 17px;
            padding-top: 16px;
          }

          .wn-about-preview__value {
            gap: 8px;
          }

          .wn-about-preview__value-icon {
            width: 31px;
            height: 31px;
          }

          .wn-about-preview__value-icon svg {
            width: 15px;
            height: 15px;
          }

          .wn-about-preview__value h3 {
            margin-bottom: 4px;
            font-size: 11px;
          }

          .wn-about-preview__value p {
            font-size: 10px;
            line-height: 1.5;
          }

          .wn-about-preview__link {
            margin-top: 19px;
            font-size: 12px;
          }
        }

        /* Small phones */

        @media (max-width: 380px) {
          .wn-about-preview {
            padding: 36px 15px 34px;
          }

          .wn-about-preview__container {
            gap: 23px;
          }

          .wn-about-preview__title {
            font-size: 31px;
          }

          .wn-about-preview__values {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .wn-about-preview__visual {
            padding-right: 9px;
            padding-bottom: 9px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-about-preview *,
          .wn-about-preview *::before,
          .wn-about-preview *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <section className="wn-about-preview">
        <div className="wn-about-preview__container">

          {/* Image - first on desktop, below content on mobile */}
          <motion.div
            className="wn-about-preview__visual"
            initial={{
              opacity: 0,
              x: prefersReducedMotion ? 0 : -30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="wn-about-preview__image-wrap">
              <img
                src="/images/about.webp"
                alt="Travel planning and discovering beautiful destinations"
                className="wn-about-preview__image"
                loading="lazy"
                decoding="async"
              />

              <div className="wn-about-preview__image-label">
                <Sparkles size={15} />
                Made for meaningful journeys
              </div>
            </div>

            <div className="wn-about-preview__image-frame" />
          </motion.div>

          {/* Text content */}
          <motion.div
            className="wn-about-preview__content"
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
              className="wn-about-preview__eyebrow"
              variants={reveal}
            >
              ABOUT WANDERNEST
            </motion.div>

            <motion.h2
              className="wn-about-preview__title"
              variants={reveal}
            >
              More than a trip.
              <span> A feeling to remember.</span>
            </motion.h2>

            <motion.p
              className="wn-about-preview__description"
              variants={reveal}
            >
              At WanderNest Travels, we believe every journey should
              mean something. From discovering inspiring destinations
              to planning thoughtful getaways, we make exploring the
              world feel simple, personal and memorable.
            </motion.p>

            <motion.div
              className="wn-about-preview__values"
              variants={reveal}
            >
              <div className="wn-about-preview__value">
                <div className="wn-about-preview__value-icon">
                  <Compass size={17} />
                </div>

                <div>
                  <h3>Thoughtful Travel</h3>
                  <p>Journeys shaped around your interests.</p>
                </div>
              </div>

              <div className="wn-about-preview__value">
                <div className="wn-about-preview__value-icon">
                  <Sparkles size={17} />
                </div>

                <div>
                  <h3>Lasting Memories</h3>
                  <p>Experiences worth remembering.</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={reveal}>
              <Link
                to="/about"
                className="wn-about-preview__link"
              >
                Discover Our Story
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.div>

        </div>
      </section>
    </>
  );
};

export default AboutPreview;
