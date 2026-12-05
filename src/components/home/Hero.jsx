
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  ArrowDown,
  Compass,
  Sparkles,
} from "lucide-react";

const Hero = () => {
  const prefersReducedMotion = useReducedMotion();
  const [imageLoaded, setImageLoaded] = useState(false);

  // Smooth background movement for mouse and touch.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const imageX = useSpring(pointerX, {
    stiffness: 45,
    damping: 22,
    mass: 0.8,
  });

  const imageY = useSpring(pointerY, {
    stiffness: 45,
    damping: 22,
    mass: 0.8,
  });

  const handlePointerMove = (event) => {
    if (prefersReducedMotion) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;

    pointerX.set((0.5 - x) * 25);
    pointerY.set((0.5 - y) * 18);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 22,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.85,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.14,
        delayChildren: prefersReducedMotion ? 0 : 0.2,
      },
    },
  };

  return (
    <>
      <style>{`
        .wn-hero {
          --hero-gold: #E5CC91;
          --hero-navy: #0B1F33;

          position: relative;
          display: flex;
          align-items: center;
          width: 100%;
          height: min(850px, calc(100svh - 82px));
          min-height: 620px;
          overflow: hidden;
          isolation: isolate;
          background: var(--hero-navy);
          color: #FFFFFF;
          touch-action: pan-y;
        }

        /* Background image */

        .wn-hero__media {
          position: absolute;
          inset: 0;
          z-index: -3;
          overflow: hidden;
          background: var(--hero-navy);
        }

        .wn-hero__camera {
          position: absolute;
          inset: -4%;
          transform: scale(1.04);
          will-change: transform;
        }

        .wn-hero__camera.loaded {
          animation: wn-hero-camera 32s ease-in-out infinite alternate;
        }

        .wn-hero__media picture {
          display: block;
          width: 100%;
          height: 100%;
        }

        .wn-hero__image {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          opacity: 0;
          transition: opacity 1.2s ease;
          will-change: transform;
        }

        .wn-hero__image.loaded {
          opacity: 1;
        }

        @keyframes wn-hero-camera {
          0% {
            transform: scale(1.04) translate3d(0, 0, 0);
          }
          50% {
            transform: scale(1.11) translate3d(-0.6%, -0.4%, 0);
          }
          100% {
            transform: scale(1.06) translate3d(0.5%, 0.3%, 0);
          }
        }

        /* Layered cinematic lighting */

        .wn-hero__overlay {
          position: absolute;
          inset: 0;
          z-index: -2;
          pointer-events: none;
          background:
            linear-gradient(
              90deg,
              rgba(5, 19, 32, 0.82) 0%,
              rgba(5, 19, 32, 0.66) 35%,
              rgba(5, 19, 32, 0.25) 72%,
              rgba(5, 19, 32, 0.12) 100%
            ),
            linear-gradient(
              0deg,
              rgba(5, 19, 32, 0.62) 0%,
              transparent 42%,
              rgba(5, 19, 32, 0.12) 100%
            );
        }

        .wn-hero__light {
          position: absolute;
          inset: -20%;
          z-index: -1;
          pointer-events: none;
          background:
            radial-gradient(
              ellipse at 76% 25%,
              rgba(229, 204, 145, 0.17),
              transparent 33%
            ),
            radial-gradient(
              ellipse at 18% 78%,
              rgba(62, 151, 163, 0.15),
              transparent 38%
            );
          animation: wn-hero-light 17s ease-in-out infinite alternate;
        }

        @keyframes wn-hero-light {
          0% {
            transform: translate3d(-2%, 1%, 0) scale(1);
            opacity: 0.55;
          }
          100% {
            transform: translate3d(2%, -2%, 0) scale(1.1);
            opacity: 1;
          }
        }

        /* Gentle shimmer */

        .wn-hero__shimmer {
          position: absolute;
          inset: 0;
          z-index: -1;
          overflow: hidden;
          pointer-events: none;
        }

        .wn-hero__shimmer::after {
          content: "";
          position: absolute;
          top: -45%;
          left: -55%;
          width: 34%;
          height: 190%;
          transform: rotate(22deg);
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 239, 205, 0.075),
            transparent
          );
          animation: wn-hero-shimmer 16s ease-in-out infinite;
        }

        @keyframes wn-hero-shimmer {
          0%, 42% {
            left: -55%;
            opacity: 0;
          }
          55% {
            opacity: 1;
          }
          85%, 100% {
            left: 125%;
            opacity: 0;
          }
        }

        /* Small floating light particles */

        .wn-hero__sparkle {
          position: absolute;
          z-index: -1;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #F5DDA5;
          box-shadow: 0 0 12px 3px rgba(229, 204, 145, 0.35);
          pointer-events: none;
          animation: wn-hero-float 7s ease-in-out infinite;
        }

        .wn-hero__sparkle--one {
          top: 28%;
          right: 28%;
          animation-delay: -2s;
        }

        .wn-hero__sparkle--two {
          top: 61%;
          right: 15%;
          width: 3px;
          height: 3px;
          animation-delay: -4s;
        }

        .wn-hero__sparkle--three {
          top: 43%;
          right: 43%;
          width: 2px;
          height: 2px;
          animation-delay: -1s;
        }

        @keyframes wn-hero-float {
          0%, 100% {
            transform: translate3d(0, 0, 0);
            opacity: 0.25;
          }
          50% {
            transform: translate3d(5px, -17px, 0);
            opacity: 0.9;
          }
        }

        /* Content placement */

        .wn-hero__content {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 65px 32px 95px;
        }

        .wn-hero__text {
          max-width: 720px;
        }

        .wn-hero__eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          margin-bottom: 22px;
          color: var(--hero-gold);
          font-family: Inter, sans-serif;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        .wn-hero__eyebrow-line {
          display: block;
          width: 32px;
          height: 1px;
          background: #C9A45C;
        }

        .wn-hero__title {
          max-width: 740px;
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(52px, 6.4vw, 86px);
          font-weight: 500;
          line-height: 1.04;
          letter-spacing: -2px;
          text-wrap: balance;
        }

        .wn-hero__title-accent {
          display: block;
          margin-top: 5px;
          color: var(--hero-gold);
          font-style: italic;
          font-weight: 400;
        }

        .wn-hero__description {
          max-width: 470px;
          margin: 23px 0 0;
          color: rgba(255, 255, 255, 0.9);
          font-family: Inter, sans-serif;
          font-size: 14px;
          line-height: 1.85;
        }

        /* Actions */

        .wn-hero__actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 18px;
          margin-top: 30px;
        }

        .wn-hero__primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 13px;
          min-height: 53px;
          padding: 0 24px;
          border: 1px solid #C9A45C;
          border-radius: 2px;
          background: #C9A45C;
          color: #0B1F33;
          font-family: Inter, sans-serif;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
          transition:
            background 0.3s ease,
            border-color 0.3s ease,
            transform 0.3s ease;
        }

        .wn-hero__primary:hover {
          transform: translateY(-3px);
          border-color: #E5CC91;
          background: #E5CC91;
        }

        .wn-hero__primary svg {
          transition: transform 0.3s ease;
        }

        .wn-hero__primary:hover svg {
          transform: translateX(4px);
        }

        .wn-hero__secondary {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          min-height: 48px;
          padding: 0 8px;
          color: #FFFFFF;
          font-family: Inter, sans-serif;
          font-size: 12px;
          font-weight: 500;
          text-decoration: none;
          transition: color 0.25s ease;
        }

        .wn-hero__secondary:hover {
          color: var(--hero-gold);
        }

        .wn-hero__secondary svg {
          color: var(--hero-gold);
          transition: transform 0.25s ease;
        }

        .wn-hero__secondary:hover svg {
          transform: translateX(4px);
        }

        /* Compass ornament */

        .wn-hero__ornament {
          position: absolute;
          top: 17%;
          right: 11%;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 54px;
          height: 54px;
          border: 1px solid rgba(229, 204, 145, 0.48);
          border-radius: 50%;
          color: var(--hero-gold);
          pointer-events: none;
          animation: wn-hero-compass 9s ease-in-out infinite;
        }

        .wn-hero__ornament::before {
          position: absolute;
          inset: 7px;
          border: 1px solid rgba(229, 204, 145, 0.3);
          border-radius: 50%;
          content: "";
        }

        @keyframes wn-hero-compass {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-8px) rotate(10deg);
          }
        }

        /* Bottom strip */

        .wn-hero__bottom {
          position: absolute;
          right: 32px;
          bottom: 25px;
          left: 32px;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1216px;
          margin: 0 auto;
          color: rgba(255, 255, 255, 0.84);
          pointer-events: none;
        }

        .wn-hero__bottom-note,
        .wn-hero__scroll {
          display: flex;
          align-items: center;
          gap: 9px;
          font-family: Inter, sans-serif;
          font-size: 9px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .wn-hero__bottom-note svg,
        .wn-hero__scroll svg {
          flex-shrink: 0;
          color: var(--hero-gold);
        }

        .wn-hero__scroll svg {
          animation: wn-hero-arrow 2s ease-in-out infinite;
        }

        @keyframes wn-hero-arrow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(5px);
          }
        }

        /* Desktop and tablet */

        @media (max-width: 900px) {
          .wn-hero {
            height: calc(100svh - 72px);
            min-height: 600px;
          }

          .wn-hero__content {
            padding: 65px 35px 90px;
          }

          .wn-hero__title {
            font-size: clamp(48px, 8vw, 70px);
          }

          .wn-hero__overlay {
            background:
              linear-gradient(
                90deg,
                rgba(5, 19, 32, 0.78) 0%,
                rgba(5, 19, 32, 0.55) 58%,
                rgba(5, 19, 32, 0.24) 100%
              ),
              linear-gradient(
                0deg,
                rgba(5, 19, 32, 0.55),
                transparent 48%
              );
          }

          .wn-hero__ornament {
            right: 7%;
          }
        }

        /* Mobile */

        @media (max-width: 600px) {
          .wn-hero {
            display: flex;
            align-items: center;
            height: calc(100svh - 66px);
            min-height: 550px;
            max-height: 850px;
          }

          .wn-hero__camera {
            inset: -5%;
          }

          .wn-hero__camera.loaded {
            animation-duration: 35s;
          }

          .wn-hero__overlay {
            background:
              linear-gradient(
                0deg,
                rgba(5, 19, 32, 0.84) 0%,
                rgba(5, 19, 32, 0.48) 48%,
                rgba(5, 19, 32, 0.18) 100%
              ),
              linear-gradient(
                90deg,
                rgba(5, 19, 32, 0.2),
                transparent 75%
              );
          }

          .wn-hero__content {
            padding: 35px 23px 76px;
          }

          .wn-hero__text {
            width: 100%;
            max-width: 480px;
          }

          .wn-hero__eyebrow {
            gap: 8px;
            margin-bottom: 17px;
            font-size: 9px;
            letter-spacing: 2.2px;
          }

          .wn-hero__eyebrow-line {
            width: 23px;
          }

          .wn-hero__title {
            max-width: 430px;
            font-size: clamp(39px, 10.5vw, 54px);
            line-height: 1.1;
            letter-spacing: -1.3px;
          }

          .wn-hero__title-accent {
            margin-top: 3px;
          }

          .wn-hero__description {
            max-width: 360px;
            margin-top: 16px;
            font-size: 12px;
            line-height: 1.75;
          }

          .wn-hero__actions {
            align-items: flex-start;
            flex-direction: column;
            gap: 7px;
            margin-top: 20px;
          }

          .wn-hero__primary {
            min-height: 49px;
            padding: 0 19px;
            font-size: 11px;
          }

          .wn-hero__secondary {
            min-height: 38px;
            padding-left: 1px;
            font-size: 11px;
          }

          .wn-hero__bottom {
            right: 22px;
            bottom: 17px;
            left: 22px;
          }

          .wn-hero__bottom-note,
          .wn-hero__scroll {
            gap: 6px;
            font-size: 8px;
            letter-spacing: 0.9px;
          }

          .wn-hero__bottom-note {
            max-width: 150px;
            line-height: 1.5;
          }

          .wn-hero__scroll {
            text-align: right;
          }

          .wn-hero__scroll svg {
            width: 14px;
            height: 14px;
          }

          .wn-hero__ornament {
            top: 7%;
            right: 7%;
            width: 40px;
            height: 40px;
          }

          .wn-hero__ornament svg {
            width: 18px;
            height: 18px;
          }

          .wn-hero__sparkle--one {
            top: 23%;
            right: 22%;
          }
        }

        @media (max-width: 380px) {
          .wn-hero {
            min-height: 530px;
          }

          .wn-hero__content {
            padding-right: 19px;
            padding-left: 19px;
          }

          .wn-hero__title {
            font-size: clamp(37px, 10.8vw, 43px);
          }

          .wn-hero__description {
            font-size: 11.5px;
          }

          .wn-hero__bottom {
            right: 18px;
            left: 18px;
          }
        }

        /* Short mobile screens */

        @media (max-height: 680px) and (max-width: 600px) {
          .wn-hero {
            height: auto;
            min-height: calc(100svh - 66px);
            max-height: none;
          }

          .wn-hero__content {
            padding-top: 45px;
            padding-bottom: 85px;
          }

          .wn-hero__eyebrow {
            margin-bottom: 12px;
          }

          .wn-hero__title {
            font-size: clamp(36px, 9vw, 44px);
          }

          .wn-hero__description {
            margin-top: 12px;
          }

          .wn-hero__actions {
            margin-top: 15px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-hero *,
          .wn-hero *::before,
          .wn-hero *::after {
            animation: none !important;
            transition: none !important;
          }

          .wn-hero__camera {
            transform: none !important;
          }
        }
      `}</style>

      <section
        className="wn-hero"
        aria-label="WanderNest Travels introduction"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
        onPointerUp={resetPointer}
      >
        <div className="wn-hero__media">
          <div
            className={`wn-hero__camera ${
              imageLoaded ? "loaded" : ""
            }`}
          >
            <picture>
              <source
                media="(max-width: 600px)"
                srcSet="/images/mobile-hero.webp"
              />

              <motion.img
                src="/images/desktop-hero.webp"
                alt=""
                className={`wn-hero__image ${
                  imageLoaded ? "loaded" : ""
                }`}
                style={{
                  x: prefersReducedMotion ? 0 : imageX,
                  y: prefersReducedMotion ? 0 : imageY,
                }}
                fetchPriority="high"
                decoding="async"
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageLoaded(false)}
              />
            </picture>
          </div>
        </div>

        <div className="wn-hero__overlay" />
        <div className="wn-hero__light" />
        <div className="wn-hero__shimmer" />

        <span className="wn-hero__sparkle wn-hero__sparkle--one" />
        <span className="wn-hero__sparkle wn-hero__sparkle--two" />
        <span className="wn-hero__sparkle wn-hero__sparkle--three" />

        <motion.div
          className="wn-hero__ornament"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 1.1,
            delay: prefersReducedMotion ? 0 : 0.65,
          }}
        >
          <Compass size={22} strokeWidth={1.2} />
        </motion.div>

        <div className="wn-hero__content">
          <motion.div
            className="wn-hero__text"
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              className="wn-hero__eyebrow"
              variants={fadeUp}
            >
              <span className="wn-hero__eyebrow-line" />
              YOUR JOURNEY, OUR PASSION
            </motion.div>

            <motion.h1
              className="wn-hero__title"
              variants={fadeUp}
            >
              The world is
              <span className="wn-hero__title-accent">
                yours to explore.
              </span>
            </motion.h1>

            <motion.p
              className="wn-hero__description"
              variants={fadeUp}
            >
              From breathtaking landscapes to unforgettable escapes,
              discover extraordinary destinations and create memories
              that stay with you forever.
            </motion.p>

            <motion.div
              className="wn-hero__actions"
              variants={fadeUp}
            >
              <Link
                to="/destinations"
                className="wn-hero__primary"
              >
                Explore Destinations
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/plan-your-trip"
                className="wn-hero__secondary"
              >
                Plan your journey
                <ArrowRight size={15} />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="wn-hero__bottom"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.8,
            delay: prefersReducedMotion ? 0 : 0.8,
          }}
        >
          <div className="wn-hero__bottom-note">
            <Sparkles size={14} />
            EXPLORE. EXPERIENCE. REMEMBER.
          </div>

          <div className="wn-hero__scroll">
            SCROLL TO DISCOVER
            <ArrowDown size={16} />
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default Hero;
