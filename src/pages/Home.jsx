
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import Hero from "../components/home/Hero";
import AboutPreview from "../components/home/AboutPreview";
import FeaturedDestinations from "../components/home/FeaturedDestinations";
import ExperiencesPreview from "../components/home/ExperiencesPreview";
import PackagesPreview from "../components/home/PackagesPreview";
import EnquiryCTA from "../components/home/EnquiryCTA";

const Home = () => {
  const prefersReducedMotion = useReducedMotion();

  const sectionVariants = {
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 24,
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

  const SectionLink = ({ to, children }) => (
    <div className="wn-home-section-link">
      <Link to={to}>
        {children}
        <ArrowRight size={16} strokeWidth={1.8} />
      </Link>
    </div>
  );

  return (
    <>
      <style>{`
        .wn-home {
          width: 100%;
          overflow: hidden;
          background: #FFFFFF;
        }

        .wn-home-section {
          width: 100%;
          scroll-margin-top: 85px;
        }

        /* Section links */

        .wn-home-section-link {
          display: flex;
          justify-content: center;
          padding: 0 20px 38px;
          background: #FFFFFF;
        }

        .wn-home-section-link a {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #A27A34;
          font-family: Inter, sans-serif;
          font-size: 12px;
          font-weight: 600;
          text-decoration: none;
          transition: gap 0.25s ease, color 0.25s ease;
        }

        .wn-home-section-link a:hover {
          gap: 14px;
          color: #0B1F33;
        }

        .wn-home-section-link svg {
          flex-shrink: 0;
          transition: transform 0.25s ease;
        }

        .wn-home-section-link a:hover svg {
          transform: translateX(3px);
        }

        @media (max-width: 600px) {
          .wn-home-section {
            scroll-margin-top: 70px;
          }

          .wn-home-section-link {
            padding: 0 18px 28px;
          }

          .wn-home-section-link a {
            font-size: 11px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-home *,
          .wn-home *::before,
          .wn-home *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="wn-home">

        {/* 1. Hero */}
        <section className="wn-home-section" id="home">
          <Hero />
        </section>

        {/* 2. About */}
        <motion.section
          className="wn-home-section"
          id="about"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          <AboutPreview />
        </motion.section>

        {/* 3. Featured destinations */}
        <motion.section
          className="wn-home-section"
          id="destinations"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          <FeaturedDestinations />
        </motion.section>

        <SectionLink to="/destinations">
          Explore All Destinations
        </SectionLink>

        {/* 4. Experiences */}
        <motion.section
          className="wn-home-section"
          id="experiences"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          <ExperiencesPreview />
        </motion.section>

        <SectionLink to="/experiences">
          Discover All Experiences
        </SectionLink>

        {/* 5. Packages */}
        <motion.section
          className="wn-home-section"
          id="packages"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          <PackagesPreview />
        </motion.section>

        <SectionLink to="/packages">
          View All Holiday Packages
        </SectionLink>

        {/* 6. Plan your trip */}
        <section
          className="wn-home-section"
          id="plan-your-trip"
        >
          <EnquiryCTA />
        </section>

      </div>
    </>
  );
};

export default Home;
