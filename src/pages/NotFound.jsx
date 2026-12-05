
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  Compass,
  ArrowLeft,
  ArrowRight,
  MapPin,
  Globe2,
} from "lucide-react";

const NotFound = () => {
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

  const quickLinks = [
    { label: "Home", path: "/" },
    { label: "Destinations", path: "/destinations" },
    { label: "Experiences", path: "/experiences" },
    { label: "Packages", path: "/packages" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <>
      <style>{`
        .wn-notfound {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 76vh;
          overflow: hidden;
          padding: 65px 20px;
          background: #0B1F33;
          color: #FFFFFF;
          isolation: isolate;
        }

        .wn-notfound__background {
          position: absolute;
          inset: 0;
          z-index: -2;
          background:
            radial-gradient(
              circle at 15% 20%,
              rgba(201,164,92,0.12),
              transparent 35%
            ),
            radial-gradient(
              circle at 85% 80%,
              rgba(201,164,92,0.09),
              transparent 35%
            );
        }

        .wn-notfound__decoration {
          position: absolute;
          z-index: -1;
          width: 370px;
          height: 370px;
          border: 1px solid rgba(229,204,145,0.12);
          border-radius: 50%;
          pointer-events: none;
        }

        .wn-notfound__decoration::before,
        .wn-notfound__decoration::after {
          position: absolute;
          border: 1px solid rgba(229,204,145,0.09);
          border-radius: 50%;
          content: "";
        }

        .wn-notfound__decoration::before {
          inset: 35px;
        }

        .wn-notfound__decoration::after {
          inset: 75px;
        }

        .wn-notfound__decoration--left {
          top: -180px;
          left: -170px;
        }

        .wn-notfound__decoration--right {
          right: -190px;
          bottom: -210px;
        }

        .wn-notfound__content {
          width: 100%;
          max-width: 680px;
          text-align: center;
        }

        .wn-notfound__icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 68px;
          height: 68px;
          margin: 0 auto 23px;
          border: 1px solid rgba(229,204,145,0.6);
          border-radius: 50%;
          color: #E5CC91;
        }

        .wn-notfound__eyebrow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          margin-bottom: 13px;
          color: #E5CC91;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.7px;
          text-transform: uppercase;
        }

        .wn-notfound__eyebrow::before,
        .wn-notfound__eyebrow::after {
          width: 23px;
          height: 1px;
          background: #C9A45C;
          content: "";
        }

        .wn-notfound__number {
          margin: 0;
          color: #E5CC91;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(105px, 22vw, 190px);
          font-weight: 500;
          letter-spacing: -9px;
          line-height: 0.95;
        }

        .wn-notfound__title {
          margin: 13px 0 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(29px, 5vw, 42px);
          font-weight: 500;
        }

        .wn-notfound__title span {
          color: #E5CC91;
          font-style: italic;
        }

        .wn-notfound__description {
          max-width: 450px;
          margin: 14px auto 25px;
          color: rgba(255,255,255,0.7);
          font-size: 13px;
          line-height: 1.9;
        }

        .wn-notfound__actions {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .wn-notfound__button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 47px;
          padding: 0 22px;
          background: #C9A45C;
          color: #0B1F33;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
          transition: background 0.2s ease, transform 0.2s ease;
        }

        .wn-notfound__button:hover {
          transform: translateY(-3px);
          background: #E5CC91;
        }

        .wn-notfound__secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 47px;
          padding: 0 20px;
          border: 1px solid rgba(255,255,255,0.3);
          color: #FFFFFF;
          font-size: 12px;
          text-decoration: none;
          transition: border-color 0.2s ease, color 0.2s ease;
        }

        .wn-notfound__secondary:hover {
          border-color: #E5CC91;
          color: #E5CC91;
        }

        /* Quick links */

        .wn-notfound__links {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px 24px;
          margin-top: 40px;
          padding-top: 22px;
          border-top: 1px solid rgba(255,255,255,0.12);
        }

        .wn-notfound__links a {
          color: rgba(255,255,255,0.62);
          font-size: 11px;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .wn-notfound__links a:hover {
          color: #E5CC91;
        }

        @media (max-width: 600px) {
          .wn-notfound {
            min-height: 72vh;
            padding: 55px 20px;
          }

          .wn-notfound__icon {
            width: 57px;
            height: 57px;
            margin-bottom: 20px;
          }

          .wn-notfound__number {
            font-size: clamp(105px, 32vw, 145px);
            letter-spacing: -6px;
          }

          .wn-notfound__title {
            font-size: 30px;
          }

          .wn-notfound__description {
            font-size: 12px;
          }

          .wn-notfound__actions {
            flex-direction: column;
          }

          .wn-notfound__button,
          .wn-notfound__secondary {
            width: 100%;
            max-width: 260px;
          }

          .wn-notfound__links {
            gap: 14px 19px;
            margin-top: 30px;
          }

          .wn-notfound__decoration {
            width: 260px;
            height: 260px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-notfound *,
          .wn-notfound *::before,
          .wn-notfound *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <main className="wn-notfound">
        <div className="wn-notfound__background" />

        <div className="wn-notfound__decoration wn-notfound__decoration--left" />
        <div className="wn-notfound__decoration wn-notfound__decoration--right" />

        <motion.div
          className="wn-notfound__content"
          initial="hidden"
          animate="visible"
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
            className="wn-notfound__icon"
            variants={reveal}
          >
            <Compass size={30} strokeWidth={1.4} />
          </motion.div>

          <motion.div
            className="wn-notfound__eyebrow"
            variants={reveal}
          >
            A LITTLE OFF COURSE
          </motion.div>

          <motion.h1
            className="wn-notfound__number"
            variants={reveal}
          >
            404
          </motion.h1>

          <motion.h2
            className="wn-notfound__title"
            variants={reveal}
          >
            Looks like you've taken
            <span> a wrong turn.</span>
          </motion.h2>

          <motion.p
            className="wn-notfound__description"
            variants={reveal}
          >
            The page you're looking for may have moved or
            no longer exists. Don't worry, there's still
            a whole world waiting to be explored.
          </motion.p>

          <motion.div
            className="wn-notfound__actions"
            variants={reveal}
          >
            <Link to="/" className="wn-notfound__button">
              <ArrowLeft size={15} />
              Back to Home
            </Link>

            <Link
              to="/destinations"
              className="wn-notfound__secondary"
            >
              Explore Destinations
              <ArrowRight size={15} />
            </Link>
          </motion.div>

          <motion.nav
            className="wn-notfound__links"
            aria-label="Helpful links"
            variants={reveal}
          >
            {quickLinks.map((item) => (
              <Link key={item.path} to={item.path}>
                {item.label}
              </Link>
            ))}
          </motion.nav>
        </motion.div>
      </main>
    </>
  );
};

export default NotFound;
