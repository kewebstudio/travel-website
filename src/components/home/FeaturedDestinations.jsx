
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Sparkles, MapPin } from "lucide-react";

import { destinations } from "../../data/destinations";

const FeaturedDestinations = () => {
  const reduceMotion = useReducedMotion();

  const featuredDestinations = (
    destinations.filter((destination) => destination.featured).length
      ? destinations.filter((destination) => destination.featured)
      : destinations
  ).slice(0, 6);

  const reveal = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <>
      <style>{`
        .wn-featured-destinations,
        .wn-featured-destinations * {
          box-sizing: border-box;
        }

        .wn-featured-destinations {
          width: 100%;
          padding: 55px 32px 42px;
          background: #F7F5F0;
          overflow: hidden;
        }

        .wn-featured-destinations__container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
        }

        /* Heading */

        .wn-featured-destinations__heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 23px;
        }

        .wn-featured-destinations__intro {
          max-width: 650px;
        }

        .wn-featured-destinations__eyebrow {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
          color: #B58A43;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.2px;
          text-transform: uppercase;
        }

        .wn-featured-destinations__eyebrow svg {
          color: #C9A45C;
          flex-shrink: 0;
        }

        .wn-featured-destinations__title {
          margin: 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(32px, 4vw, 45px);
          font-weight: 500;
          line-height: 1.15;
        }

        .wn-featured-destinations__title span {
          color: #C9A45C;
          font-style: italic;
        }

        .wn-featured-destinations__description {
          max-width: 470px;
          margin: 9px 0 0;
          color: #687581;
          font-size: 13px;
          line-height: 1.65;
        }

        .wn-featured-destinations__all-link {
          display: inline-flex;
          align-items: center;
          flex-shrink: 0;
          gap: 8px;
          padding: 0 0 6px;
          border-bottom: 1px solid #C9A45C;
          color: #0B1F33;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
          transition: gap 0.3s ease, color 0.3s ease;
        }

        .wn-featured-destinations__all-link:hover {
          gap: 13px;
          color: #B58A43;
        }

        /* Card grid */

        .wn-featured-destinations__grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        /* Individual destination card */

        .wn-featured-card {
          position: relative;
          display: block;
          min-width: 0;
          height: 355px;
          overflow: hidden;
          isolation: isolate;
          border-radius: 11px;
          background: #0B1F33;
          color: #FFFFFF;
          text-decoration: none;
          box-shadow: 0 5px 18px rgba(11, 31, 51, 0.09);
          -webkit-tap-highlight-color: transparent;
        }

        .wn-featured-card__image {
          position: absolute;
          inset: 0;
          z-index: -2;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.8s cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .wn-featured-card:hover .wn-featured-card__image {
          transform: scale(1.07);
        }

        .wn-featured-card__overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          background:
            linear-gradient(
              180deg,
              rgba(5, 19, 32, 0.04) 0%,
              rgba(5, 19, 32, 0.08) 28%,
              rgba(5, 19, 32, 0.55) 62%,
              rgba(5, 19, 32, 0.94) 100%
            );
        }

        .wn-featured-card__top {
          position: absolute;
          top: 15px;
          left: 15px;
          right: 15px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .wn-featured-card__country {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 10px;
          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 30px;
          background: rgba(8, 26, 42, 0.34);
          color: #F4D99F;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .wn-featured-card__country svg {
          flex-shrink: 0;
        }

        .wn-featured-card__arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          flex-shrink: 0;
          border: 1px solid rgba(255,255,255,0.65);
          border-radius: 50%;
          background: rgba(255,255,255,0.16);
          color: #FFFFFF;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          transition:
            background 0.3s ease,
            color 0.3s ease,
            transform 0.3s ease;
        }

        .wn-featured-card:hover .wn-featured-card__arrow {
          transform: translate(2px, -2px);
          background: #D3AF69;
          color: #0B1F33;
        }

        .wn-featured-card__content {
          position: absolute;
          right: 19px;
          bottom: 19px;
          left: 19px;
        }

        .wn-featured-card__line {
          width: 30px;
          height: 2px;
          margin-bottom: 11px;
          background: #D3AF69;
          transition: width 0.35s ease;
        }

        .wn-featured-card:hover .wn-featured-card__line {
          width: 52px;
        }

        .wn-featured-card__title {
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(25px, 2.5vw, 32px);
          font-weight: 500;
          line-height: 1.12;
          overflow-wrap: break-word;
        }

        .wn-featured-card__description {
          display: -webkit-box;
          margin: 9px 0 12px;
          overflow: hidden;
          color: rgba(255,255,255,0.9);
          font-size: 12px;
          line-height: 1.55;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
        }

        .wn-featured-card__explore {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #E7C77F;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.3px;
          transition: gap 0.3s ease;
        }

        .wn-featured-card:hover .wn-featured-card__explore {
          gap: 12px;
        }

        /* Footer link */

        .wn-featured-destinations__footer {
          display: flex;
          justify-content: center;
          margin-top: 22px;
        }

        .wn-featured-destinations__bottom-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 43px;
          padding: 0 20px;
          border: 1px solid rgba(11,31,51,0.8);
          color: #0B1F33;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
          transition: background 0.3s ease, color 0.3s ease;
        }

        .wn-featured-destinations__bottom-link svg {
          color: #C9A45C;
          transition: transform 0.3s ease;
        }

        .wn-featured-destinations__bottom-link:hover {
          background: #0B1F33;
          color: #FFFFFF;
        }

        .wn-featured-destinations__bottom-link:hover svg {
          transform: translateX(4px);
        }

        /* Tablet */

        @media (max-width: 950px) {
          .wn-featured-destinations {
            padding: 43px 24px 36px;
          }

          .wn-featured-destinations__grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
          }

          .wn-featured-card {
            height: 320px;
          }
        }

        /* Mobile */

        @media (max-width: 600px) {
          .wn-featured-destinations {
            padding: 27px 15px 25px;
          }

          .wn-featured-destinations__heading {
            align-items: flex-start;
            flex-direction: column;
            gap: 10px;
            margin-bottom: 16px;
          }

          .wn-featured-destinations__eyebrow {
            margin-bottom: 7px;
            font-size: 9px;
            letter-spacing: 1.7px;
          }

          .wn-featured-destinations__title {
            max-width: 380px;
            font-size: clamp(29px, 8vw, 36px);
            line-height: 1.14;
          }

          .wn-featured-destinations__description {
            max-width: 390px;
            margin-top: 7px;
            font-size: 12px;
            line-height: 1.55;
          }

          .wn-featured-destinations__all-link {
            font-size: 11px;
            padding-bottom: 4px;
          }

          .wn-featured-destinations__grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 11px;
          }

          .wn-featured-card {
            height: 245px;
            border-radius: 9px;
          }

          .wn-featured-card__top {
            top: 9px;
            left: 9px;
            right: 9px;
          }

          .wn-featured-card__country {
            gap: 4px;
            padding: 5px 7px;
            font-size: 8px;
            letter-spacing: 0.6px;
          }

          .wn-featured-card__country svg {
            width: 11px;
            height: 11px;
          }

          .wn-featured-card__arrow {
            width: 29px;
            height: 29px;
          }

          .wn-featured-card__arrow svg {
            width: 15px;
            height: 15px;
          }

          .wn-featured-card__content {
            right: 11px;
            bottom: 12px;
            left: 11px;
          }

          .wn-featured-card__line {
            width: 23px;
            margin-bottom: 8px;
          }

          .wn-featured-card__title {
            font-size: clamp(19px, 5.3vw, 24px);
            line-height: 1.1;
          }

          .wn-featured-card__description {
            margin: 6px 0 8px;
            font-size: 10px;
            line-height: 1.45;
            -webkit-line-clamp: 3;
          }

          .wn-featured-card__explore {
            gap: 5px;
            font-size: 9px;
          }

          .wn-featured-card__explore svg {
            width: 12px;
            height: 12px;
          }

          .wn-featured-destinations__footer {
            margin-top: 16px;
          }

          .wn-featured-destinations__bottom-link {
            width: 100%;
            min-height: 42px;
          }
        }

        /* Very small phones */

        @media (max-width: 380px) {
          .wn-featured-destinations {
            padding: 23px 12px 22px;
          }

          .wn-featured-destinations__grid {
            gap: 9px;
          }

          .wn-featured-card {
            height: 226px;
          }

          .wn-featured-card__content {
            right: 9px;
            bottom: 10px;
            left: 9px;
          }

          .wn-featured-card__title {
            font-size: 19px;
          }

          .wn-featured-card__description {
            font-size: 9px;
          }
        }

        /* Reduced motion */

        @media (prefers-reduced-motion: reduce) {
          .wn-featured-destinations *,
          .wn-featured-destinations *::before,
          .wn-featured-destinations *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <section className="wn-featured-destinations">
        <div className="wn-featured-destinations__container">

          {/* Heading reveal */}
          <motion.div
            className="wn-featured-destinations__heading"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="wn-featured-destinations__intro">
              <div className="wn-featured-destinations__eyebrow">
                <Sparkles size={14} />
                PLACES WORTH EXPLORING
              </div>

              <h2 className="wn-featured-destinations__title">
                Discover your next{" "}
                <span>favourite destination.</span>
              </h2>

              <p className="wn-featured-destinations__description">
                From serene landscapes to vibrant escapes,
                explore destinations that make every journey special.
              </p>
            </div>

            <Link
              to="/destinations"
              className="wn-featured-destinations__all-link"
            >
              View All Destinations
              <ArrowRight size={15} />
            </Link>
          </motion.div>

          {/* Animated destination cards */}
          <motion.div
            className="wn-featured-destinations__grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: reduceMotion ? 0 : 0.12,
                  delayChildren: reduceMotion ? 0 : 0.06,
                },
              },
            }}
          >
            {featuredDestinations.map((destination) => {
              const image =
                destination.coverImage ||
                destination.cover ||
                destination.image ||
                destination.imageUrl;

              return (
                <motion.div
                  key={destination.slug}
                  variants={reveal}
                  whileHover={
                    reduceMotion ? undefined : { y: -5 }
                  }
                  transition={{ duration: 0.3 }}
                >
                  <Link
                    to={`/destinations/${destination.slug}`}
                    className="wn-featured-card"
                    aria-label={`Explore ${destination.name}`}
                  >
                    {image && (
                      <img
                        className="wn-featured-card__image"
                        src={image}
                        alt={`${destination.name} destination`}
                        loading="lazy"
                      />
                    )}

                    <div className="wn-featured-card__overlay" />

                    <div className="wn-featured-card__top">
                      <span className="wn-featured-card__country">
                        <MapPin size={12} />
                        {destination.country || "Explore"}
                      </span>

                      <span className="wn-featured-card__arrow">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>

                    <div className="wn-featured-card__content">
                      <div className="wn-featured-card__line" />

                      <h3 className="wn-featured-card__title">
                        {destination.name}
                      </h3>

                      <p className="wn-featured-card__description">
                        {destination.description}
                      </p>

                      <span className="wn-featured-card__explore">
                        Explore Destination
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Compact CTA */}
          <motion.div
            className="wn-featured-destinations__footer"
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 14,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
              delay: reduceMotion ? 0 : 0.12,
            }}
          >
            <Link
              to="/destinations"
              className="wn-featured-destinations__bottom-link"
            >
              Explore All Destinations
              <ArrowRight size={15} />
            </Link>
          </motion.div>

        </div>
      </section>
    </>
  );
};

export default FeaturedDestinations;
