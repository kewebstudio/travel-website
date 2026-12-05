
import { motion, useReducedMotion } from "framer-motion";
import DestinationCard from "./DestinationCard";

const DestinationGrid = ({
  destinations = [],
  loading = false,
  emptyMessage = "No destinations found. Try changing your filters.",
  columns = 3,
  className = "",
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <style>{`
        .destination-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 28px;
          width: 100%;
        }

        .destination-grid--2 {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .destination-grid--3 {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .destination-grid--4 {
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }

        .destination-grid__empty {
          grid-column: 1 / -1;
          padding: 70px 20px;
          text-align: center;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          background: var(--ivory);
        }

        .destination-grid__empty h3 {
          margin-bottom: 10px;
          color: var(--navy);
          font-family: var(--font-heading);
          font-size: 25px;
        }

        .destination-grid__empty p {
          color: var(--text-muted);
          font-size: 14px;
        }

        .destination-grid__loading {
          grid-column: 1 / -1;
          padding: 60px 20px;
          color: var(--text-muted);
          text-align: center;
          font-size: 14px;
        }

        @media (max-width: 1024px) {
          .destination-grid--4,
          .destination-grid--3 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .destination-grid {
            gap: 20px;
          }
        }

        @media (max-width: 560px) {
          .destination-grid,
          .destination-grid--2,
          .destination-grid--3,
          .destination-grid--4 {
            grid-template-columns: 1fr;
            gap: 22px;
          }

          .destination-grid__empty {
            padding: 48px 18px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .destination-grid {
            scroll-behavior: auto;
          }
        }
      `}</style>

      <div
        className={`
          destination-grid
          destination-grid--${columns}
          ${className}
        `}
      >
        {loading ? (
          <div className="destination-grid__loading" role="status">
            Loading destinations...
          </div>
        ) : destinations.length > 0 ? (
          destinations.map((destination, index) => (
            <DestinationCard
              key={destination.slug}
              destination={destination}
              index={shouldReduceMotion ? 0 : index}
            />
          ))
        ) : (
          <motion.div
            className="destination-grid__empty"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h3>No Destinations Found</h3>
            <p>{emptyMessage}</p>
          </motion.div>
        )}
      </div>
    </>
  );
};

export default DestinationGrid;
