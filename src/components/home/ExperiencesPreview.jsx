
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const experiences = [
  {
    title: "Beach & Island Escapes",
    subtitle: "Find your own paradise",
    image: "/images/Goa-beach.webp",
    category: "Beach",
    path: "/experiences?category=beaches",
  },
  {
    title: "Adventure & Wildlife",
    subtitle: "For the spirit of discovery",
    image: "/images/Safari.webp",
    category: "Adventure",
    path: "/experiences?category=adventure",
  },
  {
    title: "Nature & Mountains",
    subtitle: "Reconnect with nature",
    image: "/images/Himalaya.webp",
    category: "Nature",
    path: "/experiences?category=nature",
  },
  {
    title: "Cultural Experiences",
    subtitle: "Discover stories and traditions",
    image: "/images/Rajasthan-tradition.webp",
    category: "Culture",
    path: "/experiences?category=culture",
  },
];

const ExperiencesPreview = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <style>{`
        .wn-experiences-preview {
          padding: 70px 32px;
          background: #FFFFFF;
          overflow: hidden;
        }

        .wn-experiences-preview__container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .wn-experiences-preview__heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 25px;
          margin-bottom: 30px;
        }

        .wn-experiences-preview__intro {
          max-width: 600px;
        }

        .wn-experiences-preview__eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 13px;
          color: #C9A45C;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.7px;
          text-transform: uppercase;
        }

        .wn-experiences-preview__eyebrow::before {
          width: 27px;
          height: 1px;
          background: #C9A45C;
          content: "";
        }

        .wn-experiences-preview__title {
          margin: 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(32px, 4vw, 44px);
          font-weight: 500;
          line-height: 1.2;
        }

        .wn-experiences-preview__title span {
          color: #C9A45C;
          font-style: italic;
        }

        .wn-experiences-preview__description {
          max-width: 490px;
          margin: 11px 0 0;
          color: #6B7280;
          font-size: 13px;
          line-height: 1.8;
        }

        .wn-experiences-preview__all-link {
          display: inline-flex;
          align-items: center;
          flex-shrink: 0;
          gap: 9px;
          padding-bottom: 7px;
          border-bottom: 1px solid #C9A45C;
          color: #0B1F33;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
          transition: gap 0.25s ease, color 0.25s ease;
        }

        .wn-experiences-preview__all-link:hover {
          gap: 15px;
          color: #C9A45C;
        }

        .wn-experiences-preview__grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
        }

        .wn-experiences-preview__card {
          position: relative;
          display: block;
          min-width: 0;
          overflow: hidden;
          aspect-ratio: 3 / 4;
          background: #E8E3D9;
          color: #FFFFFF;
          text-decoration: none;
          isolation: isolate;
        }

        .wn-experiences-preview__image {
          position: absolute;
          inset: 0;
          z-index: -2;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.85s cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .wn-experiences-preview__card:hover
        .wn-experiences-preview__image {
          transform: scale(1.08);
        }

        .wn-experiences-preview__overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(
            180deg,
            rgba(5, 20, 34, 0.04) 20%,
            rgba(5, 20, 34, 0.25) 48%,
            rgba(5, 20, 34, 0.88) 100%
          );
          transition: background 0.35s ease;
        }

        .wn-experiences-preview__card:hover
        .wn-experiences-preview__overlay {
          background: linear-gradient(
            180deg,
            rgba(5, 20, 34, 0.12) 10%,
            rgba(5, 20, 34, 0.35) 45%,
            rgba(5, 20, 34, 0.94) 100%
          );
        }

        .wn-experiences-preview__category {
          position: absolute;
          top: 15px;
          left: 15px;
          padding: 7px 11px;
          border: 1px solid rgba(255, 255, 255, 0.45);
          background: rgba(11, 31, 51, 0.35);
          color: #FFFFFF;
          font-size: 9px;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .wn-experiences-preview__card-content {
          position: absolute;
          right: 17px;
          bottom: 18px;
          left: 17px;
        }

        .wn-experiences-preview__subtitle {
          display: block;
          margin-bottom: 7px;
          color: #E5CC91;
          font-size: 10px;
          letter-spacing: 0.7px;
        }

        .wn-experiences-preview__card-title {
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(17px, 1.8vw, 21px);
          font-weight: 500;
          line-height: 1.3;
        }

        .wn-experiences-preview__card-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          max-height: 0;
          overflow: hidden;
          opacity: 0;
          transform: translateY(8px);
          transition:
            max-height 0.35s ease,
            opacity 0.35s ease,
            transform 0.35s ease,
            margin 0.35s ease;
        }

        .wn-experiences-preview__card:hover
        .wn-experiences-preview__card-bottom,
        .wn-experiences-preview__card:focus-visible
        .wn-experiences-preview__card-bottom {
          max-height: 30px;
          margin-top: 12px;
          opacity: 1;
          transform: translateY(0);
        }

        .wn-experiences-preview__explore {
          color: rgba(255, 255, 255, 0.85);
          font-size: 10px;
          letter-spacing: 0.5px;
        }

        .wn-experiences-preview__arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 29px;
          height: 29px;
          border: 1px solid rgba(229, 204, 145, 0.7);
          border-radius: 50%;
          color: #E5CC91;
          transition: background 0.25s ease, color 0.25s ease;
        }

        .wn-experiences-preview__card:hover
        .wn-experiences-preview__arrow {
          background: #C9A45C;
          color: #0B1F33;
        }

        @media (max-width: 950px) {
          .wn-experiences-preview__grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
          }

          .wn-experiences-preview__card {
            aspect-ratio: 4 / 4.5;
          }

          .wn-experiences-preview__card-title {
            font-size: 22px;
          }
        }

        @media (max-width: 600px) {
          .wn-experiences-preview {
            padding: 49px 20px;
          }

          .wn-experiences-preview__heading {
            align-items: flex-start;
            flex-direction: column;
            gap: 17px;
            margin-bottom: 22px;
          }

          .wn-experiences-preview__eyebrow {
            margin-bottom: 11px;
            font-size: 9px;
          }

          .wn-experiences-preview__title {
            font-size: clamp(31px, 8.5vw, 39px);
          }

          .wn-experiences-preview__description {
            margin-top: 9px;
            font-size: 12px;
          }

          .wn-experiences-preview__grid {
            gap: 12px;
          }

          .wn-experiences-preview__card {
            aspect-ratio: 3 / 4.2;
          }

          .wn-experiences-preview__category {
            top: 10px;
            left: 10px;
            padding: 6px 8px;
            font-size: 8px;
            letter-spacing: 0.8px;
          }

          .wn-experiences-preview__card-content {
            right: 11px;
            bottom: 13px;
            left: 11px;
          }

          .wn-experiences-preview__subtitle {
            font-size: 9px;
          }

          .wn-experiences-preview__card-title {
            font-size: clamp(15px, 4.2vw, 19px);
          }

          .wn-experiences-preview__card-bottom {
            max-height: 30px;
            margin-top: 9px;
            opacity: 1;
            transform: none;
          }

          .wn-experiences-preview__explore {
            font-size: 9px;
          }

          .wn-experiences-preview__arrow {
            width: 25px;
            height: 25px;
          }
        }

        @media (max-width: 360px) {
          .wn-experiences-preview {
            padding-inline: 16px;
          }

          .wn-experiences-preview__grid {
            gap: 9px;
          }

          .wn-experiences-preview__card-title {
            font-size: 15px;
          }

          .wn-experiences-preview__card-content {
            right: 9px;
            left: 9px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-experiences-preview *,
          .wn-experiences-preview *::before,
          .wn-experiences-preview *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <section className="wn-experiences-preview">
        <div className="wn-experiences-preview__container">
          <motion.div
            className="wn-experiences-preview__heading"
            initial={{
              opacity: 0,
              y: prefersReducedMotion ? 0 : 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.7,
            }}
          >
            <div className="wn-experiences-preview__intro">
              <div className="wn-experiences-preview__eyebrow">
                TRAVEL YOUR WAY
              </div>

              <h2 className="wn-experiences-preview__title">
                Experiences beyond
                <span> the ordinary.</span>
              </h2>

              <p className="wn-experiences-preview__description">
                From peaceful escapes to thrilling adventures,
                find the kind of journey that speaks to you.
              </p>
            </div>

            <Link
              to="/experiences"
              className="wn-experiences-preview__all-link"
            >
              Explore All Experiences
              <ArrowRight size={15} />
            </Link>
          </motion.div>

          <motion.div
            className="wn-experiences-preview__grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: prefersReducedMotion ? 0 : 0.13,
                },
              },
            }}
          >
            {experiences.map((experience) => (
              <motion.div
                key={experience.title}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: prefersReducedMotion ? 0 : 25,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: prefersReducedMotion ? 0 : 0.65,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
              >
                <Link
                  to={experience.path}
                  className="wn-experiences-preview__card"
                >
                  <img
                    src={experience.image}
                    alt={experience.title}
                    className="wn-experiences-preview__image"
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="wn-experiences-preview__overlay" />

                  <span className="wn-experiences-preview__category">
                    {experience.category}
                  </span>

                  <div className="wn-experiences-preview__card-content">
                    <span className="wn-experiences-preview__subtitle">
                      {experience.subtitle}
                    </span>

                    <h3 className="wn-experiences-preview__card-title">
                      {experience.title}
                    </h3>

                    <div className="wn-experiences-preview__card-bottom">
                      <span className="wn-experiences-preview__explore">
                        Discover experience
                      </span>

                      <span className="wn-experiences-preview__arrow">
                        <ArrowUpRight size={15} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default ExperiencesPreview;
