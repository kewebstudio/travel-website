
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";

const DestinationGallery = ({
  images = [],
  title = "Destination Gallery",
}) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const galleryImages = images
    .filter(Boolean)
    .map((item) =>
      typeof item === "string"
        ? { src: item, alt: title }
        : item
    );

  const closeLightbox = () => setActiveIndex(null);

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? galleryImages.length - 1 : current - 1
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === galleryImages.length - 1 ? 0 : current + 1
    );
  };

  if (!galleryImages.length) return null;

  return (
    <>
      <style>{`
        .destination-gallery {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          grid-auto-rows: 230px;
          gap: 16px;
          width: 100%;
        }

        .destination-gallery__item {
          position: relative;
          min-width: 0;
          overflow: hidden;
          padding: 0;
          border: none;
          border-radius: var(--radius-md);
          background: var(--ivory);
          cursor: pointer;
          isolation: isolate;
        }

        .destination-gallery__item:first-child {
          grid-column: span 2;
          grid-row: span 2;
        }

        .destination-gallery__image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.7s ease;
        }

        .destination-gallery__item::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(11, 31, 51, 0.35),
            transparent 45%
          );
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .destination-gallery__zoom {
          position: absolute;
          right: 16px;
          bottom: 16px;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border: 1px solid rgba(255,255,255,0.7);
          border-radius: 50%;
          background: rgba(11, 31, 51, 0.35);
          color: white;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        @media (hover: hover) {
          .destination-gallery__item:hover .destination-gallery__image {
            transform: scale(1.06);
          }

          .destination-gallery__item:hover::after,
          .destination-gallery__item:hover .destination-gallery__zoom {
            opacity: 1;
          }
        }

        .destination-gallery__item:focus-visible {
          outline: 2px solid var(--gold);
          outline-offset: 4px;
        }

        /* Lightbox */
        .destination-gallery__lightbox {
          position: fixed;
          inset: 0;
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 30px;
          background: rgba(5, 15, 25, 0.96);
        }

        .destination-gallery__lightbox-image {
          display: block;
          max-width: 100%;
          max-height: 82vh;
          object-fit: contain;
          border-radius: 4px;
        }

        .destination-gallery__close,
        .destination-gallery__nav {
          position: absolute;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 46px;
          height: 46px;
          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
          color: white;
          cursor: pointer;
          transition: background 0.25s ease;
        }

        .destination-gallery__close:hover,
        .destination-gallery__nav:hover {
          background: var(--gold);
          color: var(--navy);
        }

        .destination-gallery__close {
          top: 24px;
          right: 24px;
        }

        .destination-gallery__nav--prev {
          left: 24px;
        }

        .destination-gallery__nav--next {
          right: 24px;
        }

        .destination-gallery__counter {
          position: absolute;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%);
          color: white;
          font-size: 13px;
          letter-spacing: 2px;
        }

        @media (max-width: 768px) {
          .destination-gallery {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-auto-rows: 190px;
            gap: 12px;
          }

          .destination-gallery__item:first-child {
            grid-column: span 2;
            grid-row: span 1;
          }

          .destination-gallery__lightbox {
            padding: 16px;
          }

          .destination-gallery__nav--prev {
            left: 12px;
          }

          .destination-gallery__nav--next {
            right: 12px;
          }
        }

        @media (max-width: 480px) {
          .destination-gallery {
            grid-auto-rows: 150px;
            gap: 9px;
          }

          .destination-gallery__close {
            top: 14px;
            right: 14px;
          }

          .destination-gallery__nav {
            width: 38px;
            height: 38px;
          }

          .destination-gallery__counter {
            bottom: 16px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .destination-gallery__image,
          .destination-gallery__item::after,
          .destination-gallery__zoom {
            transition: none;
          }
        }
      `}</style>

      <div className="destination-gallery">
        {galleryImages.map((image, index) => (
          <motion.button
            key={`${image.src}-${index}`}
            type="button"
            className="destination-gallery__item"
            onClick={() => setActiveIndex(index)}
            aria-label={`View ${image.alt || title} photo ${index + 1}`}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: shouldReduceMotion ? 0.2 : 0.5,
              delay: shouldReduceMotion ? 0 : index * 0.08,
            }}
          >
            <img
              src={image.src}
              alt={image.alt || `${title} - photo ${index + 1}`}
              className="destination-gallery__image"
              loading="lazy"
              decoding="async"
            />

            <span className="destination-gallery__zoom">
              <Maximize2 size={18} />
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            className="destination-gallery__lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
            onClick={closeLightbox}
          >
            <button
              type="button"
              className="destination-gallery__close"
              onClick={closeLightbox}
              aria-label="Close gallery"
            >
              <X size={23} />
            </button>

            {galleryImages.length > 1 && (
              <>
                <button
                  type="button"
                  className="destination-gallery__nav destination-gallery__nav--prev"
                  onClick={(event) => {
                    event.stopPropagation();
                    showPrevious();
                  }}
                  aria-label="Previous image"
                >
                  <ChevronLeft size={25} />
                </button>

                <button
                  type="button"
                  className="destination-gallery__nav destination-gallery__nav--next"
                  onClick={(event) => {
                    event.stopPropagation();
                    showNext();
                  }}
                  aria-label="Next image"
                >
                  <ChevronRight size={25} />
                </button>
              </>
            )}

            <motion.img
              key={galleryImages[activeIndex].src}
              src={galleryImages[activeIndex].src}
              alt={galleryImages[activeIndex].alt || title}
              className="destination-gallery__lightbox-image"
              initial={shouldReduceMotion ? false : { scale: 0.96 }}
              animate={{ scale: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
              onClick={(event) => event.stopPropagation()}
            />

            <span className="destination-gallery__counter">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(galleryImages.length).padStart(2, "0")}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default DestinationGallery;
