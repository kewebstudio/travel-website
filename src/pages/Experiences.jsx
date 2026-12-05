
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, Compass } from "lucide-react";

import { experiences } from "../data/experiences";

const getName = (item) =>
  item?.title || item?.name || "Travel Experience";

const getImage = (item) => {
  const image =
    item?.image ||
    item?.coverImage ||
    item?.imageUrl ||
    item?.thumbnail ||
    "";

  if (!image) return "";
  return image.startsWith("/") ? image : `/images/${image}`;
};

const getDescription = (item) =>
  item?.description ||
  item?.shortDescription ||
  "Discover beautiful places, enjoy memorable moments and experience a different side of travelling.";

const Experiences = () => {
  const reduceMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.75,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
      },
    },
  };

  return (
    <>
      <style>{`
        .wn-experiences-page {
          width: 100%;
          overflow: hidden;
          background: #F7F5F0;
          color: #182533;
        }

        .wn-exp-container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 32px;
        }

        /* HERO */

        .wn-exp-hero {
          position: relative;
          display: flex;
          align-items: center;
          width: 100%;
          min-height: min(780px, calc(100svh - 90px));
          overflow: hidden;
          isolation: isolate;
          background: #0B1F33;
        }

        .wn-exp-hero__image {
          position: absolute;
          inset: 0;
          z-index: -2;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 48%;
          animation:
            wnExpReveal 1.5s ease-out both,
            wnExpDrift 24s ease-in-out 1.5s infinite alternate;
        }

        .wn-exp-hero__overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          background:
            linear-gradient(
              90deg,
              rgba(5,19,32,0.88),
              rgba(5,19,32,0.63) 45%,
              rgba(5,19,32,0.12)
            ),
            linear-gradient(
              0deg,
              rgba(5,19,32,0.35),
              transparent 55%
            );
        }

        .wn-exp-hero__content {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 100px 32px;
        }

        .wn-exp-eyebrow,
        .wn-exp-label {
          display: flex;
          align-items: center;
          gap: 11px;
          color: #C9A45C;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2.7px;
        }

        .wn-exp-eyebrow {
          margin-bottom: 22px;
          color: #E5CC91;
        }

        .wn-exp-eyebrow::before,
        .wn-exp-label::before {
          width: 30px;
          height: 1px;
          background: #C9A45C;
          content: "";
        }

        .wn-exp-hero h1 {
          max-width: 800px;
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(58px, 7.3vw, 96px);
          font-weight: 500;
          line-height: 1.04;
          letter-spacing: -2px;
        }

        .wn-exp-hero h1 span {
          display: block;
          margin-top: 7px;
          color: #E5CC91;
          font-style: italic;
        }

        .wn-exp-hero__description {
          max-width: 510px;
          margin: 25px 0 0;
          color: rgba(255,255,255,0.87);
          font-size: 13px;
          line-height: 2;
        }

        .wn-exp-hero__bottom {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-top: 38px;
          color: #E5CC91;
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 2.4px;
        }

        .wn-exp-hero__line {
          width: 35px;
          height: 1px;
          background: rgba(229,204,145,0.7);
        }

        /* INTRODUCTION */

        .wn-exp-intro {
          padding: 65px 0;
          background: #F7F5F0;
        }

        .wn-exp-intro__inner {
          display: grid;
          grid-template-columns: 1fr 90px;
          align-items: center;
          gap: 35px;
        }

        .wn-exp-intro h2 {
          max-width: 830px;
          margin: 15px 0 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(30px, 3.5vw, 44px);
          font-weight: 500;
          line-height: 1.28;
        }

        .wn-exp-intro p {
          max-width: 770px;
          margin: 15px 0 0;
          color: #6B7280;
          font-size: 12px;
          line-height: 1.95;
        }

        .wn-exp-intro__mark {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 78px;
          height: 78px;
          border: 1px solid rgba(201,164,92,0.65);
          border-radius: 50%;
          color: #B18A43;
        }

        .wn-exp-intro__mark::before {
          position: absolute;
          width: 62px;
          height: 62px;
          border: 1px dashed rgba(201,164,92,0.45);
          border-radius: 50%;
          content: "";
          animation: wnExpRotate 24s linear infinite;
        }

        /* EXPERIENCE INTRO */

        .wn-exp-showcase {
          padding: 65px 0 80px;
          background: #FFFFFF;
        }

        .wn-exp-showcase__heading {
          max-width: 750px;
          margin-bottom: 38px;
        }

        .wn-exp-showcase__heading h2 {
          margin: 15px 0 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(32px, 4vw, 46px);
          font-weight: 500;
        }

        .wn-exp-showcase__heading p {
          margin: 11px 0 0;
          color: #737B83;
          font-size: 12px;
          line-height: 1.9;
        }

        /* EXPERIENCE GRID */

        .wn-exp-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 28px 23px;
        }

        .wn-exp-card {
          min-width: 0;
          overflow: hidden;
          background: #F7F5F0;
          transition:
            transform 0.4s ease,
            box-shadow 0.4s ease;
        }

        .wn-exp-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 36px rgba(11,31,51,0.1);
        }

        .wn-exp-card__image-wrap {
          position: relative;
          height: 265px;
          overflow: hidden;
          background: #E9E5DC;
        }

        .wn-exp-card__image {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.9s cubic-bezier(.2,.7,.2,1);
        }

        .wn-exp-card:hover .wn-exp-card__image {
          transform: scale(1.07);
        }

        .wn-exp-card__content {
          min-height: 165px;
          padding: 22px 21px 24px;
        }

        .wn-exp-card__content h3 {
          margin: 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 22px;
          font-weight: 500;
          line-height: 1.35;
        }

        .wn-exp-card__content p {
          margin: 11px 0 0;
          color: #737B83;
          font-size: 11px;
          line-height: 1.9;
        }

        .wn-exp-card__divider {
          width: 35px;
          height: 1px;
          margin-top: 18px;
          background: #C9A45C;
          transition: width 0.4s ease;
        }

        .wn-exp-card:hover .wn-exp-card__divider {
          width: 65px;
        }

        /* CLOSING */

        .wn-exp-closing {
          position: relative;
          overflow: hidden;
          padding: 75px 22px;
          background: #0B1F33;
          text-align: center;
          isolation: isolate;
        }

        .wn-exp-closing::before,
        .wn-exp-closing::after {
          position: absolute;
          z-index: -1;
          width: 300px;
          height: 300px;
          border: 1px solid rgba(201,164,92,0.14);
          border-radius: 50%;
          content: "";
        }

        .wn-exp-closing::before {
          top: -200px;
          left: -100px;
        }

        .wn-exp-closing::after {
          right: -100px;
          bottom: -220px;
        }

        .wn-exp-closing__inner {
          max-width: 750px;
          margin: 0 auto;
        }

        .wn-exp-closing__eyebrow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          margin-bottom: 17px;
          color: #E5CC91;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2.5px;
        }

        .wn-exp-closing h2 {
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(32px, 4.5vw, 49px);
          font-weight: 500;
          line-height: 1.25;
        }

        .wn-exp-closing h2 span {
          color: #E5CC91;
          font-style: italic;
        }

        .wn-exp-closing p {
          max-width: 550px;
          margin: 16px auto 0;
          color: rgba(255,255,255,0.73);
          font-size: 12px;
          line-height: 1.9;
        }

        /* MOTION */

        @keyframes wnExpReveal {
          from {
            opacity: 0.5;
            transform: scale(1.09);
          }
          to {
            opacity: 1;
            transform: scale(1.02);
          }
        }

        @keyframes wnExpDrift {
          from { transform: scale(1.02); }
          to { transform: scale(1.08); }
        }

        @keyframes wnExpRotate {
          to { transform: rotate(360deg); }
        }

        /* TABLET */

        @media (max-width: 1000px) {
          .wn-exp-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .wn-exp-card__image-wrap {
            height: 245px;
          }
        }

        /* MOBILE */

        @media (max-width: 650px) {
          .wn-exp-container {
            padding: 0 19px;
          }

          .wn-exp-hero {
            min-height: min(720px, calc(100svh - 75px));
          }

          .wn-exp-hero__image {
            object-position: 59% center;
          }

          .wn-exp-hero__overlay {
            background:
              linear-gradient(
                90deg,
                rgba(5,19,32,0.84),
                rgba(5,19,32,0.34)
              ),
              linear-gradient(
                0deg,
                rgba(5,19,32,0.38),
                transparent 65%
              );
          }

          .wn-exp-hero__content {
            padding: 80px 22px;
          }

          .wn-exp-hero h1 {
            font-size: clamp(47px, 12vw, 67px);
            letter-spacing: -1.5px;
          }

          .wn-exp-hero__description {
            max-width: 390px;
            margin-top: 19px;
            font-size: 11px;
            line-height: 1.9;
          }

          .wn-exp-hero__bottom {
            margin-top: 27px;
            font-size: 8px;
            letter-spacing: 1.7px;
          }

          .wn-exp-intro {
            padding: 43px 0;
          }

          .wn-exp-intro__inner {
            grid-template-columns: 1fr;
            gap: 22px;
          }

          .wn-exp-intro h2 {
            font-size: 30px;
          }

          .wn-exp-intro p {
            font-size: 11px;
          }

          .wn-exp-intro__mark {
            width: 55px;
            height: 55px;
          }

          .wn-exp-intro__mark::before {
            width: 43px;
            height: 43px;
          }

          .wn-exp-showcase {
            padding: 43px 0 52px;
          }

          .wn-exp-showcase__heading {
            margin-bottom: 23px;
          }

          .wn-exp-showcase__heading h2 {
            font-size: 33px;
          }

          .wn-exp-showcase__heading p {
            font-size: 11px;
          }

          .wn-exp-grid {
            grid-template-columns: 1fr;
            gap: 19px;
          }

          .wn-exp-card__image-wrap {
            height: 235px;
          }

          .wn-exp-card__content {
            min-height: auto;
            padding: 18px 18px 21px;
          }

          .wn-exp-card__content h3 {
            font-size: 22px;
          }

          .wn-exp-card__content p {
            font-size: 11px;
          }

          .wn-exp-closing {
            padding: 53px 20px;
          }

          .wn-exp-closing h2 {
            font-size: 33px;
          }
        }

        @media (max-width: 380px) {
          .wn-exp-container {
            padding: 0 15px;
          }

          .wn-exp-hero__content {
            padding-inline: 19px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-experiences-page *,
          .wn-experiences-page *::before,
          .wn-experiences-page *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <main className="wn-experiences-page">

        {/* CINEMATIC HERO */}
        <section className="wn-exp-hero">
          <img
            src="/images/Safari.webp"
            alt=""
            className="wn-exp-hero__image"
            fetchPriority="high"
          />

          <div className="wn-exp-hero__overlay" />

          <motion.div
            className="wn-exp-hero__content"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div
              className="wn-exp-eyebrow"
              variants={reveal}
            >
              TRAVEL YOUR WAY
            </motion.div>

            <motion.h1 variants={reveal}>
              More than places.
              <span>Experiences.</span>
            </motion.h1>

            <motion.p
              className="wn-exp-hero__description"
              variants={reveal}
            >
              Every journey has its own feeling. Discover
              beautiful escapes, cultural discoveries, mountain
              retreats, family holidays and more. Find the
              experiences that make travelling meaningful to you.
            </motion.p>

            <motion.div
              className="wn-exp-hero__bottom"
              variants={reveal}
            >
              <span className="wn-exp-hero__line" />
              FIND YOUR KIND OF JOURNEY
              <span className="wn-exp-hero__line" />
            </motion.div>
          </motion.div>
        </section>

        {/* INTRODUCTION */}
        <section className="wn-exp-intro">
          <motion.div
            className="wn-exp-container wn-exp-intro__inner"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            <div>
              <motion.div
                className="wn-exp-label"
                variants={reveal}
              >
                THE ART OF TRAVELLING
              </motion.div>

              <motion.h2 variants={reveal}>
                Travel is not just about where you go.
                It is about what you experience.
              </motion.h2>

              <motion.p variants={reveal}>
                Some journeys are made for slowing down, some
                for discovering something new, and others for
                sharing special moments with the people you love.
                Discover experiences that make every holiday
                feel a little more special.
              </motion.p>
            </div>

            <motion.div
              className="wn-exp-intro__mark"
              variants={reveal}
            >
              <Compass size={27} />
            </motion.div>
          </motion.div>
        </section>

        {/* EIGHT EXPERIENCE EXPLANATIONS */}
        <section className="wn-exp-showcase">
          <div className="wn-exp-container">

            <motion.div
              className="wn-exp-showcase__heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={reveal}
            >
              <div className="wn-exp-label">
                A WORLD OF POSSIBILITIES
              </div>

              <h2>Discover Experiences</h2>

              <p>
                Every traveller has a different idea of the
                perfect holiday. Explore the experiences that
                bring together beautiful destinations, new
                discoveries and unforgettable moments.
              </p>
            </motion.div>

            <motion.div
              className="wn-exp-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.08 }}
              variants={stagger}
            >
              {experiences.map((experience, index) => {
                const title = getName(experience);
                const image = getImage(experience);
                const description = getDescription(experience);

                return (
                  <motion.article
                    className="wn-exp-card"
                    key={experience.slug || experience.id || title}
                    variants={reveal}
                    whileHover={
                      reduceMotion ? undefined : { y: -5 }
                    }
                  >
                    <div className="wn-exp-card__image-wrap">
                      {image && (
                        <img
                          src={image}
                          alt={title}
                          className="wn-exp-card__image"
                          loading="lazy"
                        />
                      )}
                    </div>

                    <div className="wn-exp-card__content">
                      <h3>{title}</h3>

                      <p>{description}</p>

                      <div className="wn-exp-card__divider" />
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* CLOSING MESSAGE */}
        <section className="wn-exp-closing">
          <motion.div
            className="wn-exp-closing__inner"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div
              className="wn-exp-closing__eyebrow"
              variants={reveal}
            >
              <Sparkles size={14} />
              EVERY JOURNEY IS DIFFERENT
            </motion.div>

            <motion.h2 variants={reveal}>
              Find the experience.
              <span> Create the memory.</span>
            </motion.h2>

            <motion.p variants={reveal}>
              From peaceful escapes to exciting discoveries,
              the best journeys begin with what inspires you.
              Let every journey become a beautiful story worth
              remembering.
            </motion.p>
          </motion.div>
        </section>
      </main>
    </>
  );
};

export default Experiences;
