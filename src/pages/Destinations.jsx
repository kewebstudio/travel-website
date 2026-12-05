
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  Search,
  MapPin,
  ArrowUpRight,
  Compass,
  Globe2,
  Sparkles,
  X,
} from "lucide-react";

import { destinations } from "../data/destinations";
import DestinationCard from "../components/destinations/DestinationCard";

const filters = [
  { label: "All Destinations", value: "all" },
  { label: "India", value: "domestic" },
  { label: "International", value: "international" },
];

const getDestinationName = (destination) =>
  destination?.name || destination?.title || "Destination";

const getDestinationLocation = (destination) =>
  destination?.location || destination?.country || "";

const getDestinationCategory = (destination) =>
  String(destination?.category || destination?.type || "")
    .toLowerCase()
    .trim();

const normalizeText = (value) =>
  String(value || "").toLowerCase().trim();

const Destinations = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const prefersReducedMotion = useReducedMotion();

  const filteredDestinations = useMemo(() => {
    const search = normalizeText(searchTerm);

    return destinations.filter((destination) => {
      const name = normalizeText(getDestinationName(destination));
      const location = normalizeText(
        getDestinationLocation(destination)
      );

      const matchesSearch =
        !search ||
        name.includes(search) ||
        location.includes(search);

      const category = getDestinationCategory(destination);

      const isDomestic =
        category === "domestic" || category === "india";

      const isInternational =
        category === "international" || category === "abroad";

      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "domestic" && isDomestic) ||
        (activeFilter === "international" && isInternational);

      return matchesSearch && matchesFilter;
    });
  }, [activeFilter, searchTerm]);

  const reveal = {
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 28,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.75,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.09,
      },
    },
  };

  const clearFilters = () => {
    setActiveFilter("all");
    setSearchTerm("");
  };

  return (
    <>
      <style>{`
        .wn-destinations-page {
          width: 100%;
          overflow: hidden;
          background: #FFFFFF;
          color: #182533;
        }

        .wn-destinations-container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 32px;
        }

        /* ---------------------------------------
           CINEMATIC HERO
        --------------------------------------- */

        .wn-destinations-hero {
          position: relative;
          display: flex;
          align-items: center;
          min-height: min(760px, calc(100svh - 90px));
          overflow: hidden;
          background: #0B1F33;
          isolation: isolate;
        }

        .wn-destinations-hero__image {
          position: absolute;
          inset: 0;
          z-index: -2;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 50%;
          animation:
            wnDestReveal 1.5s ease-out both,
            wnDestDrift 25s ease-in-out 1.5s infinite alternate;
          will-change: transform;
        }

        .wn-destinations-hero__overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          background:
            linear-gradient(
              90deg,
              rgba(5,19,32,0.88) 0%,
              rgba(5,19,32,0.64) 43%,
              rgba(5,19,32,0.13) 100%
            ),
            linear-gradient(
              0deg,
              rgba(5,19,32,0.32),
              transparent 55%
            );
        }

        .wn-destinations-hero__content {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 110px 32px;
        }

        .wn-destinations-eyebrow {
          display: flex;
          align-items: center;
          gap: 11px;
          margin-bottom: 23px;
          color: #E5CC91;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 3px;
        }

        .wn-destinations-eyebrow::before {
          width: 34px;
          height: 1px;
          background: #C9A45C;
          content: "";
        }

        .wn-destinations-hero h1 {
          max-width: 780px;
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(58px, 7.5vw, 98px);
          font-weight: 500;
          line-height: 1.04;
          letter-spacing: -2px;
        }

        .wn-destinations-hero h1 span {
          display: block;
          margin-top: 7px;
          color: #E5CC91;
          font-style: italic;
        }

        .wn-destinations-hero__description {
          max-width: 500px;
          margin: 26px 0 0;
          color: rgba(255,255,255,0.86);
          font-size: 13px;
          line-height: 2;
        }

        .wn-destinations-hero__signature {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-top: 39px;
          color: #E5CC91;
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 2.5px;
        }

        .wn-destinations-hero__signature span {
          width: 36px;
          height: 1px;
          background: rgba(229,204,145,0.75);
        }

        .wn-destinations-hero__ornament {
          position: absolute;
          right: 8%;
          bottom: 9%;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 76px;
          height: 76px;
          border: 1px solid rgba(229,204,145,0.55);
          border-radius: 50%;
          color: #E5CC91;
        }

        .wn-destinations-hero__ornament::before {
          position: absolute;
          width: 60px;
          height: 60px;
          border: 1px dashed rgba(229,204,145,0.5);
          border-radius: 50%;
          content: "";
          animation: wnDestRotate 25s linear infinite;
        }

        /* ---------------------------------------
           EDITORIAL INTRO
        --------------------------------------- */

        .wn-destinations-intro {
          padding: 65px 0;
          background: #F7F5F0;
        }

        .wn-destinations-intro__inner {
          display: grid;
          grid-template-columns: 1fr 100px;
          align-items: center;
          gap: 35px;
        }

        .wn-destinations-label {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 15px;
          color: #A27A34;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2.5px;
        }

        .wn-destinations-label::before {
          width: 27px;
          height: 1px;
          background: #C9A45C;
          content: "";
        }

        .wn-destinations-intro h2 {
          max-width: 850px;
          margin: 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(31px, 3.8vw, 46px);
          font-weight: 500;
          line-height: 1.28;
        }

        .wn-destinations-intro p {
          max-width: 760px;
          margin: 15px 0 0;
          color: #6B7280;
          font-size: 12px;
          line-height: 1.95;
        }

        .wn-destinations-intro__icon {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 82px;
          height: 82px;
          border: 1px solid rgba(201,164,92,0.6);
          border-radius: 50%;
          color: #B18A43;
        }

        .wn-destinations-intro__icon::before {
          position: absolute;
          width: 65px;
          height: 65px;
          border: 1px dashed rgba(201,164,92,0.45);
          border-radius: 50%;
          content: "";
          animation: wnDestRotate 28s linear infinite;
        }

        /* ---------------------------------------
           DESTINATION LISTING
        --------------------------------------- */

        .wn-destinations-listing {
          padding: 72px 0 85px;
          background: #FFFFFF;
        }

        .wn-destinations-listing__heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 25px;
          margin-bottom: 32px;
        }

        .wn-destinations-listing__heading h2 {
          margin: 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(33px, 4vw, 46px);
          font-weight: 500;
        }

        .wn-destinations-listing__heading p {
          max-width: 520px;
          margin: 11px 0 0;
          color: #737B83;
          font-size: 12px;
          line-height: 1.85;
        }

        .wn-destinations-count {
          flex-shrink: 0;
          color: #A27A34;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 18px;
          font-style: italic;
        }

        /* ---------------------------------------
           FILTERS AND SEARCH
        --------------------------------------- */

        .wn-destinations-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 32px;
          padding: 14px 0;
          border-top: 1px solid rgba(11,31,51,0.1);
          border-bottom: 1px solid rgba(11,31,51,0.1);
        }

        .wn-destinations-filters {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
        }

        .wn-destinations-filter {
          min-height: 36px;
          padding: 0 15px;
          border: 1px solid transparent;
          border-radius: 30px;
          background: transparent;
          color: #65717D;
          font-family: inherit;
          font-size: 10px;
          font-weight: 600;
          cursor: pointer;
          transition:
            color 0.25s ease,
            background 0.25s ease,
            border-color 0.25s ease,
            transform 0.25s ease;
        }

        .wn-destinations-filter:hover {
          border-color: rgba(201,164,92,0.6);
          color: #0B1F33;
          transform: translateY(-2px);
        }

        .wn-destinations-filter.active {
          border-color: #0B1F33;
          background: #0B1F33;
          color: #FFFFFF;
        }

        .wn-destinations-search {
          display: flex;
          align-items: center;
          flex-shrink: 0;
          gap: 9px;
          width: 235px;
          height: 38px;
          padding: 0 12px;
          border: 1px solid rgba(11,31,51,0.13);
          border-radius: 30px;
          background: #FAFAF9;
          color: #A27A34;
          transition:
            border-color 0.25s ease,
            box-shadow 0.25s ease,
            background 0.25s ease;
        }

        .wn-destinations-search:focus-within {
          border-color: #C9A45C;
          background: #FFFFFF;
          box-shadow: 0 0 0 3px rgba(201,164,92,0.1);
        }

        .wn-destinations-search input {
          width: 100%;
          min-width: 0;
          border: 0;
          outline: none;
          background: transparent;
          color: #0B1F33;
          font-family: inherit;
          font-size: 10px;
        }

        .wn-destinations-search input::placeholder {
          color: #9299A2;
        }

        .wn-destinations-search button {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          border: 0;
          background: transparent;
          color: #9299A2;
          cursor: pointer;
        }

        /* ---------------------------------------
           DESTINATION GRID
        --------------------------------------- */

        .wn-destinations-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 26px;
          align-items: stretch;
        }

        .wn-destinations-grid > * {
          min-width: 0;
        }

        .wn-destination-item {
          min-width: 0;
          height: 100%;
        }

        .wn-destination-item > * {
          height: 100%;
        }

        /* ---------------------------------------
           EMPTY STATE
        --------------------------------------- */

        .wn-destinations-empty {
          padding: 65px 20px;
          border: 1px solid rgba(11,31,51,0.08);
          background: #F7F5F0;
          text-align: center;
        }

        .wn-destinations-empty svg {
          margin-bottom: 14px;
          color: #C9A45C;
        }

        .wn-destinations-empty h3 {
          margin: 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 26px;
          font-weight: 500;
        }

        .wn-destinations-empty p {
          margin: 10px 0 17px;
          color: #6B7280;
          font-size: 11px;
        }

        .wn-destinations-reset {
          padding: 8px 15px;
          border: 1px solid #C9A45C;
          border-radius: 30px;
          background: transparent;
          color: #8D692D;
          font-family: inherit;
          font-size: 10px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .wn-destinations-reset:hover {
          border-color: #0B1F33;
          background: #0B1F33;
          color: #FFFFFF;
        }

        /* ---------------------------------------
           CLOSING SECTION
        --------------------------------------- */

        .wn-destinations-closing {
          position: relative;
          overflow: hidden;
          padding: 76px 22px;
          background: #0B1F33;
          text-align: center;
          isolation: isolate;
        }

        .wn-destinations-closing::before,
        .wn-destinations-closing::after {
          position: absolute;
          z-index: -1;
          width: 300px;
          height: 300px;
          border: 1px solid rgba(201,164,92,0.14);
          border-radius: 50%;
          content: "";
        }

        .wn-destinations-closing::before {
          top: -205px;
          left: -110px;
        }

        .wn-destinations-closing::after {
          right: -110px;
          bottom: -220px;
        }

        .wn-destinations-closing__inner {
          max-width: 740px;
          margin: 0 auto;
        }

        .wn-destinations-closing__eyebrow {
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

        .wn-destinations-closing h2 {
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(32px, 4.5vw, 49px);
          font-weight: 500;
          line-height: 1.25;
        }

        .wn-destinations-closing h2 span {
          color: #E5CC91;
          font-style: italic;
        }

        .wn-destinations-closing p {
          max-width: 550px;
          margin: 16px auto 0;
          color: rgba(255,255,255,0.73);
          font-size: 12px;
          line-height: 1.9;
        }

        .wn-destinations-closing__button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 46px;
          margin-top: 27px;
          padding: 0 22px;
          border: 1px solid #C9A45C;
          background: #C9A45C;
          color: #0B1F33;
          font-size: 10px;
          font-weight: 700;
          text-decoration: none;
          transition:
            background 0.3s ease,
            color 0.3s ease,
            transform 0.3s ease;
        }

        .wn-destinations-closing__button:hover {
          transform: translateY(-3px);
          background: transparent;
          color: #E5CC91;
        }

        /* ---------------------------------------
           ANIMATIONS
        --------------------------------------- */

        @keyframes wnDestReveal {
          from {
            opacity: 0.55;
            transform: scale(1.09);
          }
          to {
            opacity: 1;
            transform: scale(1.02);
          }
        }

        @keyframes wnDestDrift {
          from { transform: scale(1.02); }
          to { transform: scale(1.08); }
        }

        @keyframes wnDestRotate {
          to { transform: rotate(360deg); }
        }

        /* ---------------------------------------
           TABLET
        --------------------------------------- */

        @media (max-width: 1000px) {
          .wn-destinations-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 22px;
          }

          .wn-destinations-controls {
            align-items: flex-start;
            flex-direction: column;
          }

          .wn-destinations-search {
            width: min(100%, 320px);
          }
        }

        /* ---------------------------------------
           MOBILE
        --------------------------------------- */

        @media (max-width: 650px) {
          .wn-destinations-container {
            padding: 0 19px;
          }

          .wn-destinations-hero {
            min-height: min(720px, calc(100svh - 75px));
          }

          .wn-destinations-hero__image {
            object-position: 58% center;
          }

          .wn-destinations-hero__overlay {
            background:
              linear-gradient(
                90deg,
                rgba(5,19,32,0.85),
                rgba(5,19,32,0.34)
              ),
              linear-gradient(
                0deg,
                rgba(5,19,32,0.36),
                transparent 65%
              );
          }

          .wn-destinations-hero__content {
            padding: 80px 21px;
          }

          .wn-destinations-eyebrow {
            font-size: 8px;
            letter-spacing: 2px;
          }

          .wn-destinations-hero h1 {
            font-size: clamp(48px, 12vw, 68px);
            letter-spacing: -1.5px;
          }

          .wn-destinations-hero__description {
            max-width: 390px;
            margin-top: 19px;
            font-size: 11px;
            line-height: 1.9;
          }

          .wn-destinations-hero__signature {
            margin-top: 27px;
            font-size: 8px;
            letter-spacing: 1.8px;
          }

          .wn-destinations-hero__ornament {
            right: 22px;
            bottom: 22px;
            width: 53px;
            height: 53px;
          }

          .wn-destinations-hero__ornament::before {
            width: 42px;
            height: 42px;
          }

          .wn-destinations-intro {
            padding: 43px 0;
          }

          .wn-destinations-intro__inner {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .wn-destinations-intro h2 {
            font-size: 30px;
          }

          .wn-destinations-intro p {
            font-size: 11px;
          }

          .wn-destinations-intro__icon {
            width: 55px;
            height: 55px;
          }

          .wn-destinations-intro__icon::before {
            width: 43px;
            height: 43px;
          }

          .wn-destinations-listing {
            padding: 45px 0 55px;
          }

          .wn-destinations-listing__heading {
            align-items: flex-start;
            flex-direction: column;
            gap: 8px;
            margin-bottom: 22px;
          }

          .wn-destinations-listing__heading h2 {
            font-size: 33px;
          }

          .wn-destinations-listing__heading p {
            font-size: 11px;
          }

          .wn-destinations-controls {
            gap: 13px;
            margin-bottom: 23px;
            padding: 12px 0;
          }

          .wn-destinations-filters {
            width: 100%;
            gap: 5px;
          }

          .wn-destinations-filter {
            flex: 1;
            padding: 0 8px;
            font-size: 9px;
          }

          .wn-destinations-search {
            width: 100%;
            max-width: 100%;
          }

          .wn-destinations-grid {
            grid-template-columns: 1fr;
            gap: 19px;
          }

          .wn-destinations-closing {
            padding: 52px 20px;
          }

          .wn-destinations-closing h2 {
            font-size: 33px;
          }
        }

        @media (max-width: 380px) {
          .wn-destinations-container {
            padding: 0 15px;
          }

          .wn-destinations-hero__content {
            padding-inline: 18px;
          }

          .wn-destinations-filter {
            font-size: 8px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-destinations-page *,
          .wn-destinations-page *::before,
          .wn-destinations-page *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <main className="wn-destinations-page">

        {/* HERO */}
        <section className="wn-destinations-hero">
          <img
            src="/images/desktop-hero.webp"
            alt=""
            className="wn-destinations-hero__image"
            fetchPriority="high"
          />

          <div className="wn-destinations-hero__overlay" />

          <motion.div
            className="wn-destinations-hero__content"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div
              className="wn-destinations-eyebrow"
              variants={reveal}
            >
              EXPLORE THE WORLD WITH WANDERNEST
            </motion.div>

            <motion.h1 variants={reveal}>
              Find your next
              <span> somewhere.</span>
            </motion.h1>

            <motion.p
              className="wn-destinations-hero__description"
              variants={reveal}
            >
              From peaceful escapes to vibrant cities, discover
              destinations that inspire your next journey and
              turn the places you dream about into experiences
              you will always remember.
            </motion.p>

            <motion.div
              className="wn-destinations-hero__signature"
              variants={reveal}
            >
              <span />
              THE WORLD IS YOURS TO EXPLORE
              <span />
            </motion.div>
          </motion.div>

          <div className="wn-destinations-hero__ornament">
            <Compass size={25} />
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="wn-destinations-intro">
          <motion.div
            className="wn-destinations-container wn-destinations-intro__inner"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            <div>
              <motion.div
                className="wn-destinations-label"
                variants={reveal}
              >
                A WORLD OF DISCOVERY
              </motion.div>

              <motion.h2 variants={reveal}>
                There is a world waiting to be explored.
              </motion.h2>

              <motion.p variants={reveal}>
                Every destination has a story of its own.
                Discover beautiful landscapes, fascinating
                cultures, unforgettable food and places that
                make you see the world differently. Find the
                destination that feels like your next adventure.
              </motion.p>
            </div>

            <motion.div
              className="wn-destinations-intro__icon"
              variants={reveal}
            >
              <Globe2 size={25} />
            </motion.div>
          </motion.div>
        </section>

        {/* DESTINATIONS */}
        <section className="wn-destinations-listing">
          <div className="wn-destinations-container">

            <motion.div
              className="wn-destinations-listing__heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={reveal}
            >
              <div>
                <div className="wn-destinations-label">
                  PLACES TO DISCOVER
                </div>

                <h2>Explore Destinations</h2>

                <p>
                  From India's diverse landscapes to remarkable
                  international escapes, explore places worth
                  experiencing.
                </p>
              </div>

              <div className="wn-destinations-count">
                {filteredDestinations.length} destinations
              </div>
            </motion.div>

            {/* FILTERS AND SEARCH */}
            <motion.div
              className="wn-destinations-controls"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={reveal}
            >
              <div className="wn-destinations-filters">
                {filters.map((filter) => (
                  <button
                    key={filter.value}
                    type="button"
                    className={`wn-destinations-filter ${
                      activeFilter === filter.value ? "active" : ""
                    }`}
                    onClick={() => setActiveFilter(filter.value)}
                    aria-pressed={activeFilter === filter.value}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              <label className="wn-destinations-search">
                <Search size={15} />

                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) =>
                    setSearchTerm(event.target.value)
                  }
                  placeholder="Find a destination..."
                  aria-label="Search destinations"
                />

                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm("")}
                    aria-label="Clear search"
                  >
                    <X size={14} />
                  </button>
                )}
              </label>
            </motion.div>

            {/* DESTINATION CARDS */}
            <AnimatePresence mode="wait">
              {filteredDestinations.length > 0 ? (
                <motion.div
                  key={`${activeFilter}-${searchTerm}`}
                  className="wn-destinations-grid"
                  initial="hidden"
                  animate="visible"
                  exit={{
                    opacity: 0,
                    y: prefersReducedMotion ? 0 : 12,
                  }}
                  variants={stagger}
                >
                  {filteredDestinations.map((destination, index) => (
                    <motion.div
                      className="wn-destination-item"
                      key={destination.slug || destination.name || index}
                      variants={reveal}
                      layout
                    >
                      <DestinationCard
                        destination={destination}
                        index={index}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  className="wn-destinations-empty"
                  key="empty"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <MapPin size={29} />

                  <h3>No destinations found</h3>

                  <p>
                    Try another destination name or change your filter.
                  </p>

                  <button
                    type="button"
                    className="wn-destinations-reset"
                    onClick={clearFilters}
                  >
                    Clear filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* CLOSING */}
        <section className="wn-destinations-closing">
          <motion.div
            className="wn-destinations-closing__inner"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div
              className="wn-destinations-closing__eyebrow"
              variants={reveal}
            >
              <Sparkles size={14} />
              YOUR NEXT CHAPTER STARTS SOMEWHERE
            </motion.div>

            <motion.h2 variants={reveal}>
              The world is full of
              <span> beautiful possibilities.</span>
            </motion.h2>

            <motion.p variants={reveal}>
              Whether you dream of a quiet escape, a cultural
              discovery or an unforgettable adventure, there
              is always somewhere new waiting for you.
            </motion.p>

            <motion.div variants={reveal}>
              <Link
                to="/plan-your-trip"
                className="wn-destinations-closing__button"
              >
                Plan Your Journey
                <ArrowUpRight size={16} />
              </Link>
            </motion.div>
          </motion.div>
        </section>
      </main>
    </>
  );
};

export default Destinations;
