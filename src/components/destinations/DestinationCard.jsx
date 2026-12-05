
import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const DestinationCard = ({
  destination,
  index = 0,
  className = "",
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (!destination) return null;

  const {
    name,
    slug,
    country,
    location,
    cover,
    coverImage,
    image,
    description,
    shortDescription,
    tagline,
  } = destination;

  // Supports the actual data property: cover
  const destinationImage = cover || coverImage || image;

  const destinationLocation = location || country;

  const destinationDescription =
    shortDescription || description || tagline;

  return (
    <>
      <style>{`
        .destination-card {
          width: 100%;
          min-width: 0;
        }

        .destination-card__link {
          display: block;
          color: inherit;
          text-decoration: none;
        }

        .destination-card__image-wrapper {
          position: relative;
          width: 100%;
          height: 390px;
          overflow: hidden;
          border-radius: var(--radius-md, 12px);
          background: var(--ivory, #F7F5F0);
          isolation: isolate;
        }

        .destination-card__image {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.8s cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .destination-card__overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            to top,
            rgba(5, 19, 32, 0.88) 0%,
            rgba(5, 19, 32, 0.35) 42%,
            rgba(5, 19, 32, 0.02) 100%
          );
        }

        .destination-card__content {
          position: absolute;
          z-index: 2;
          right: 24px;
          bottom: 24px;
          left: 24px;
          color: var(--white, #FFFFFF);
        }

        .destination-card__location {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          margin-bottom: 10px;
          color: var(--gold-light, #E5CC91);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .destination-card__title {
          margin: 0;
          color: var(--white, #FFFFFF);
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(25px, 2.5vw, 34px);
          font-weight: 500;
          line-height: 1.2;
        }

        .destination-card__description {
          max-width: 340px;
          margin-top: 10px;
          color: rgba(255, 255, 255, 0.85);
          font-size: 13px;
          line-height: 1.7;
        }

        .destination-card__explore {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 17px;
          color: var(--gold-light, #E5CC91);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.4px;
        }

        .destination-card__arrow {
          position: absolute;
          top: 18px;
          right: 18px;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          border: 1px solid rgba(255, 255, 255, 0.65);
          border-radius: 50%;
          color: var(--white, #FFFFFF);
          background: rgba(11, 31, 51, 0.18);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          transition: background 0.3s ease, color 0.3s ease;
        }

        @media (hover: hover) {
          .destination-card__link:hover .destination-card__image {
            transform: scale(1.07);
          }

          .destination-card__link:hover .destination-card__arrow {
            background: var(--gold, #C9A45C);
            color: var(--navy, #0B1F33);
          }
        }

        .destination-card__link:focus-visible {
          outline: 2px solid var(--gold, #C9A45C);
          outline-offset: 4px;
          border-radius: var(--radius-md, 12px);
        }

        @media (max-width: 768px) {
          .destination-card__image-wrapper {
            height: 340px;
          }

          .destination-card__content {
            right: 18px;
            bottom: 20px;
            left: 18px;
          }
        }

        @media (max-width: 480px) {
          .destination-card__image-wrapper {
            height: 360px;
          }

          .destination-card__title {
            font-size: 29px;
          }

          .destination-card__description {
            font-size: 12px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .destination-card__image,
          .destination-card__arrow {
            transition: none;
          }
        }
      `}</style>

      <motion.article
        className={`destination-card ${className}`}
        initial={
          shouldReduceMotion
            ? false
            : { opacity: 0, y: 25 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: shouldReduceMotion ? 0.2 : 0.6,
          delay: shouldReduceMotion
            ? 0
            : Math.min(index * 0.08, 0.4),
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <Link
          to={`/destinations/${slug}`}
          className="destination-card__link"
          aria-label={`Explore ${name}`}
        >
          <div className="destination-card__image-wrapper">
            {destinationImage && (
              <img
                src={destinationImage}
                alt={`${name} travel destination`}
                className="destination-card__image"
                loading="lazy"
                decoding="async"
              />
            )}

            <div className="destination-card__overlay" />

            <span className="destination-card__arrow">
              <ArrowUpRight size={20} />
            </span>

            <div className="destination-card__content">
              {destinationLocation && (
                <span className="destination-card__location">
                  <MapPin size={14} />
                  {destinationLocation}
                </span>
              )}

              <h3 className="destination-card__title">
                {name}
              </h3>

              {destinationDescription && (
                <p className="destination-card__description">
                  {destinationDescription}
                </p>
              )}

              <span className="destination-card__explore">
                Explore Destination
                <ArrowUpRight size={15} />
              </span>
            </div>
          </div>
        </Link>
      </motion.article>
    </>
  );
};

export default DestinationCard;
