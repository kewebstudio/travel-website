
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock3, Sparkles } from "lucide-react";
import { packages } from "../../data/packages";

const PackagesPreview = () => {
  const reduceMotion = useReducedMotion();

  const featuredPackages = (
    packages.filter((item) => item.featured).length
      ? packages.filter((item) => item.featured)
      : packages
  ).slice(0, 4);

  const reveal = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 18,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <>
      <style>{`
        .wn-packages-preview,
        .wn-packages-preview * {
          box-sizing: border-box;
        }

        .wn-packages-preview {
          width: 100%;
          padding: 54px 32px 42px;
          overflow: hidden;
          background: #fff;
          color: #182533;
        }

        .wn-packages-preview__container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
        }

        /* Heading */

        .wn-packages-preview__heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 23px;
        }

        .wn-packages-preview__intro {
          max-width: 650px;
        }

        .wn-packages-preview__eyebrow {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
          color: #B58A43;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .wn-packages-preview__eyebrow svg {
          color: #C9A45C;
        }

        .wn-packages-preview__title {
          margin: 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(32px, 4vw, 45px);
          font-weight: 500;
          line-height: 1.15;
        }

        .wn-packages-preview__title span {
          color: #C9A45C;
          font-style: italic;
        }

        .wn-packages-preview__description {
          max-width: 460px;
          margin: 8px 0 0;
          color: #6B7280;
          font-size: 13px;
          line-height: 1.65;
        }

        .wn-packages-preview__all-link {
          display: inline-flex;
          align-items: center;
          flex-shrink: 0;
          gap: 8px;
          padding-bottom: 6px;
          border-bottom: 1px solid #C9A45C;
          color: #0B1F33;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
          transition: gap 0.3s ease, color 0.3s ease;
        }

        .wn-packages-preview__all-link:hover {
          gap: 13px;
          color: #B58A43;
        }

        /* Grid */

        .wn-packages-preview__grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 17px;
        }

        /* Cards */

        .wn-packages-preview__card {
          position: relative;
          min-width: 0;
          height: 370px;
          overflow: hidden;
          border-radius: 10px;
          background: #0B1F33;
          isolation: isolate;
          box-shadow: 0 5px 18px rgba(11, 31, 51, 0.09);
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }

        .wn-packages-preview__card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(11, 31, 51, 0.15);
        }

        .wn-packages-preview__image-wrap {
          position: absolute;
          inset: 0;
          z-index: -2;
          display: block;
          overflow: hidden;
          background: #D9D5CC;
        }

        .wn-packages-preview__image {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.8s cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .wn-packages-preview__card:hover
        .wn-packages-preview__image {
          transform: scale(1.06);
        }

        .wn-packages-preview__overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(
            180deg,
            rgba(5, 19, 32, 0.04) 0%,
            rgba(5, 19, 32, 0.08) 38%,
            rgba(5, 19, 32, 0.72) 72%,
            rgba(5, 19, 32, 0.94) 100%
          );
          pointer-events: none;
        }

        .wn-packages-preview__category {
          position: absolute;
          top: 13px;
          left: 13px;
          max-width: calc(100% - 60px);
          padding: 7px 10px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 30px;
          background: rgba(11, 31, 51, 0.5);
          color: #F0D49A;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1px;
          text-overflow: ellipsis;
          text-transform: uppercase;
          white-space: nowrap;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .wn-packages-preview__arrow {
          position: absolute;
          top: 12px;
          right: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border: 1px solid rgba(255,255,255,0.55);
          border-radius: 50%;
          background: rgba(255,255,255,0.14);
          color: #fff;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          transition: background 0.3s ease, color 0.3s ease;
        }

        .wn-packages-preview__card:hover
        .wn-packages-preview__arrow {
          background: #D3AF69;
          color: #0B1F33;
        }

        /* Card content - desktop */

        .wn-packages-preview__card-content {
          position: absolute;
          right: 16px;
          bottom: 16px;
          left: 16px;
          color: #fff;
        }

        .wn-packages-preview__accent {
          width: 28px;
          height: 2px;
          margin-bottom: 9px;
          background: #D3AF69;
          transition: width 0.3s ease;
        }

        .wn-packages-preview__card:hover
        .wn-packages-preview__accent {
          width: 45px;
        }

        .wn-packages-preview__card-title {
          margin: 0;
          color: #fff;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 24px;
          font-weight: 500;
          line-height: 1.15;
          overflow-wrap: anywhere;
        }

        .wn-packages-preview__duration {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-top: 7px;
          color: rgba(255,255,255,0.88);
          font-size: 10px;
        }

        .wn-packages-preview__duration svg {
          flex-shrink: 0;
          color: #E5CC91;
        }

        .wn-packages-preview__highlights {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
          margin-top: 10px;
        }

        .wn-packages-preview__highlight {
          max-width: 100%;
          padding: 5px 7px;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 3px;
          background: rgba(255,255,255,0.1);
          color: rgba(255,255,255,0.94);
          font-size: 9px;
          line-height: 1.3;
          overflow-wrap: anywhere;
          backdrop-filter: blur(5px);
          -webkit-backdrop-filter: blur(5px);
        }

        .wn-packages-preview__card-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-top: 12px;
          padding-top: 10px;
          border-top: 1px solid rgba(255,255,255,0.24);
        }

        .wn-packages-preview__price {
          min-width: 0;
          color: rgba(255,255,255,0.7);
          font-size: 9px;
          line-height: 1.3;
        }

        .wn-packages-preview__price strong {
          display: block;
          margin-top: 3px;
          color: #F0D49A;
          font-size: 11px;
          font-weight: 700;
        }

        .wn-packages-preview__details {
          display: inline-flex;
          align-items: center;
          justify-content: flex-end;
          gap: 5px;
          flex-shrink: 0;
          color: #fff;
          font-size: 10px;
          font-weight: 700;
          text-decoration: none;
          transition: gap 0.25s ease, color 0.25s ease;
        }

        .wn-packages-preview__details svg {
          color: #E5CC91;
        }

        .wn-packages-preview__details:hover {
          gap: 9px;
          color: #E5CC91;
        }

        .wn-packages-preview__empty {
          grid-column: 1 / -1;
          padding: 24px 15px;
          color: #6B7280;
          text-align: center;
          font-size: 13px;
        }

        /* Footer */

        .wn-packages-preview__footer {
          display: flex;
          justify-content: center;
          margin-top: 20px;
        }

        .wn-packages-preview__bottom-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 43px;
          padding: 0 20px;
          border: 1px solid #0B1F33;
          background: transparent;
          color: #0B1F33;
          font-size: 11px;
          font-weight: 700;
          text-decoration: none;
          transition: background 0.3s ease, color 0.3s ease;
        }

        .wn-packages-preview__bottom-link svg {
          color: #C9A45C;
          transition: transform 0.3s ease;
        }

        .wn-packages-preview__bottom-link:hover {
          background: #0B1F33;
          color: #fff;
        }

        .wn-packages-preview__bottom-link:hover svg {
          transform: translateX(4px);
        }

        /* Tablet */

        @media (max-width: 1000px) {
          .wn-packages-preview {
            padding: 43px 24px 35px;
          }

          .wn-packages-preview__grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 15px;
          }

          .wn-packages-preview__card {
            height: 330px;
          }

          .wn-packages-preview__card-title {
            font-size: 25px;
          }
        }

        /* Mobile - clean image cards */

        @media (max-width: 600px) {
          .wn-packages-preview {
            padding: 30px 15px 27px;
          }

          .wn-packages-preview__heading {
            align-items: flex-start;
            flex-direction: column;
            gap: 10px;
            margin-bottom: 17px;
          }

          .wn-packages-preview__eyebrow {
            margin-bottom: 7px;
            font-size: 9px;
            letter-spacing: 1.5px;
          }

          .wn-packages-preview__title {
            font-size: clamp(29px, 8vw, 35px);
            line-height: 1.15;
          }

          .wn-packages-preview__description {
            margin-top: 7px;
            font-size: 12px;
            line-height: 1.55;
          }

          .wn-packages-preview__all-link {
            font-size: 11px;
          }

          .wn-packages-preview__grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 11px;
          }

          .wn-packages-preview__card {
            height: 225px;
            border-radius: 9px;
          }

          .wn-packages-preview__overlay {
            background: linear-gradient(
              180deg,
              rgba(5, 19, 32, 0.02) 0%,
              rgba(5, 19, 32, 0.02) 48%,
              rgba(5, 19, 32, 0.20) 68%,
              rgba(5, 19, 32, 0.78) 100%
            );
          }

          .wn-packages-preview__category {
            top: 9px;
            left: 9px;
            max-width: calc(100% - 46px);
            padding: 5px 7px;
            font-size: 7px;
            letter-spacing: 0.5px;
          }

          .wn-packages-preview__arrow {
            top: 8px;
            right: 8px;
            width: 28px;
            height: 28px;
          }

          .wn-packages-preview__arrow svg {
            width: 14px;
            height: 14px;
          }

          .wn-packages-preview__card-content {
            right: 11px;
            bottom: 12px;
            left: 11px;
          }

          .wn-packages-preview__accent {
            width: 20px;
            margin-bottom: 6px;
          }

          .wn-packages-preview__card-title {
            font-size: clamp(17px, 5vw, 21px);
            line-height: 1.12;
          }

          .wn-packages-preview__duration {
            gap: 4px;
            margin-top: 5px;
            font-size: 9px;
          }

          .wn-packages-preview__duration svg {
            width: 11px;
            height: 11px;
          }

          /* Keep mobile cards free from extra text */

          .wn-packages-preview__highlights,
          .wn-packages-preview__card-bottom {
            display: none;
          }

          .wn-packages-preview__footer {
            margin-top: 16px;
          }

          .wn-packages-preview__bottom-link {
            width: 100%;
            min-height: 42px;
          }
        }

        /* Small phones */

        @media (max-width: 380px) {
          .wn-packages-preview {
            padding: 26px 12px 23px;
          }

          .wn-packages-preview__grid {
            gap: 9px;
          }

          .wn-packages-preview__card {
            height: 205px;
          }

          .wn-packages-preview__card-content {
            right: 9px;
            bottom: 10px;
            left: 9px;
          }

          .wn-packages-preview__card-title {
            font-size: 17px;
          }

          .wn-packages-preview__category {
            font-size: 7px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-packages-preview *,
          .wn-packages-preview *::before,
          .wn-packages-preview *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <section className="wn-packages-preview">
        <div className="wn-packages-preview__container">

          <motion.div
            className="wn-packages-preview__heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={reveal}
          >
            <div className="wn-packages-preview__intro">
              <div className="wn-packages-preview__eyebrow">
                <Sparkles size={14} />
                CURATED JUST FOR YOU
              </div>

              <h2 className="wn-packages-preview__title">
                Find your perfect
                <span> getaway.</span>
              </h2>

              <p className="wn-packages-preview__description">
                Explore thoughtfully curated holiday packages
                designed to make every journey memorable.
              </p>
            </div>

            <Link
              to="/packages"
              className="wn-packages-preview__all-link"
            >
              View All Packages
              <ArrowRight size={15} />
            </Link>
          </motion.div>

          <motion.div
            className="wn-packages-preview__grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: reduceMotion ? 0 : 0.12,
                },
              },
            }}
          >
            {featuredPackages.length > 0 ? (
              featuredPackages.map((item) => {
                const title =
                  item.title || item.name || item.destination;

                const image = item.image || item.coverImage;

                const highlights = Array.isArray(item.highlights)
                  ? item.highlights.slice(0, 3)
                  : [];

                const packagePath = `/packages/${item.slug}`;

                return (
                  <motion.article
                    className="wn-packages-preview__card"
                    key={item.slug || title}
                    variants={reveal}
                  >
                    {image && (
                      <Link
                        to={packagePath}
                        className="wn-packages-preview__image-wrap"
                        aria-label={`View ${title} package`}
                      >
                        <img
                          src={image}
                          alt={title}
                          className="wn-packages-preview__image"
                          loading="lazy"
                          decoding="async"
                        />
                      </Link>
                    )}

                    <div className="wn-packages-preview__overlay" />

                    <span className="wn-packages-preview__category">
                      {item.category || "Holiday Package"}
                    </span>

                    <Link
                      to={packagePath}
                      className="wn-packages-preview__arrow"
                      aria-label={`Explore ${title}`}
                    >
                      <ArrowUpRight size={17} />
                    </Link>

                    <div className="wn-packages-preview__card-content">
                      <div className="wn-packages-preview__accent" />

                      <h3 className="wn-packages-preview__card-title">
                        {title}
                      </h3>

                      {item.duration && (
                        <div className="wn-packages-preview__duration">
                          <Clock3 size={13} />
                          {item.duration}
                        </div>
                      )}

                      <div className="wn-packages-preview__highlights">
                        {highlights.map((highlight, index) => (
                          <span
                            className="wn-packages-preview__highlight"
                            key={`${item.slug}-highlight-${index}`}
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>

                      <div className="wn-packages-preview__card-bottom">
                        <div className="wn-packages-preview__price">
                          Package price
                          <strong>
                            {item.priceLabel || "Price on request"}
                          </strong>
                        </div>

                        <Link
                          to={packagePath}
                          className="wn-packages-preview__details"
                        >
                          View Details
                          <ArrowUpRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })
            ) : (
              <p className="wn-packages-preview__empty">
                Packages will be featured here soon.
              </p>
            )}
          </motion.div>

          <motion.div
            className="wn-packages-preview__footer"
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 12,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.55,
            }}
          >
            <Link
              to="/packages"
              className="wn-packages-preview__bottom-link"
            >
              Explore All Holiday Packages
              <ArrowRight size={15} />
            </Link>
          </motion.div>

        </div>
      </section>
    </>
  );
};

export default PackagesPreview;
