
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  Plane,
  Sparkles,
} from "lucide-react";

const navItems = [
  { label: "Home", path: "/" },
  {
    label: "Destinations",
    children: [
      { label: "Explore All", path: "/destinations" },
      { label: "India", path: "/destinations?type=domestic" },
      { label: "International", path: "/destinations?type=international" },
    ],
  },
  {
    label: "Experiences",
    children: [
      { label: "Beach & Island Escapes", path: "/experiences?category=beach" },
      { label: "Adventure & Wildlife", path: "/experiences?category=adventure" },
      { label: "Family Holidays", path: "/experiences?category=family" },
      { label: "Cultural Experiences", path: "/experiences?category=culture" },
      { label: "Luxury Stays", path: "/experiences?category=luxury" },
      { label: "Nature & Mountains", path: "/experiences?category=nature" },
      { label: "Water Adventures", path: "/experiences?category=water" },
      { label: "City Exploration", path: "/experiences?category=city" },
    ],
  },
  { label: "Packages", path: "/packages" },
  { label: "About Us", path: "/about" },
  { label: "Contact", path: "/contact" },
];

function MobileMenu({ isOpen, onClose, logo = "/images/logo.png" }) {
  const location = useLocation();
  const [expandedMenu, setExpandedMenu] = useState("");

  useEffect(() => {
    onClose();
    setExpandedMenu("");
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  const toggleMenu = (label) => {
    setExpandedMenu((current) => (current === label ? "" : label));
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="wn-mobile-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <header className="wn-mobile-menu__header">
            <Link
              to="/"
              className="wn-mobile-menu__brand"
              onClick={onClose}
              aria-label="WanderNest Travels home"
            >
              <img src={logo} alt="WanderNest Travels" />
            </Link>

            <button
              type="button"
              className="wn-mobile-menu__close"
              onClick={onClose}
              aria-label="Close menu"
            >
              <span>Close</span>
              <X size={19} strokeWidth={1.6} />
            </button>
          </header>

          <div className="wn-mobile-menu__body">
            <motion.div
              className="wn-mobile-menu__intro"
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: { staggerChildren: 0.08 },
                },
              }}
            >
              <motion.div
                className="wn-mobile-menu__eyebrow"
                variants={itemVariants}
              >
                <Sparkles size={13} />
                <span>EXPLORE WANDERNEST</span>
              </motion.div>

              <motion.h2 variants={itemVariants}>
                A world of journeys.
                <br />
                <span>One beautiful beginning.</span>
              </motion.h2>
            </motion.div>

            <nav className="wn-mobile-menu__nav">
              {navItems.map((item) => (
                <motion.div
                  className="wn-mobile-menu__item"
                  key={item.label}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        className={`wn-mobile-menu__link ${
                          expandedMenu === item.label ? "expanded" : ""
                        }`}
                        onClick={() => toggleMenu(item.label)}
                        aria-expanded={expandedMenu === item.label}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          size={18}
                          className="wn-mobile-menu__chevron"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {expandedMenu === item.label && (
                          <motion.div
                            className="wn-mobile-menu__submenu"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.label}
                                to={child.path}
                                onClick={onClose}
                                className="wn-mobile-menu__sub-link"
                              >
                                {child.label}
                                <ArrowUpRight size={14} />
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={item.path}
                      onClick={onClose}
                      className="wn-mobile-menu__link"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        size={17}
                        className="wn-mobile-menu__arrow"
                      />
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>

            <motion.div
              className="wn-mobile-menu__footer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.3 }}
            >
              <div className="wn-mobile-menu__footer-copy">
                <span>Your next chapter awaits.</span>
                <p>Let's make it unforgettable.</p>
              </div>

              <Link
                to="/plan-your-trip"
                onClick={onClose}
                className="wn-mobile-menu__cta"
              >
                <Plane size={16} />
                <span>Plan Your Trip</span>
                <ArrowRight size={17} />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      )}

      <style>{`
        .wn-mobile-menu {
          position: fixed;
          inset: 0;
          z-index: 9999;
          width: 100%;
          height: 100%;
          height: 100dvh;
          overflow-x: hidden;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
          background: #FFFFFF;
          color: #182533;
          padding: 0 25px;
          isolation: isolate;
        }

        .wn-mobile-menu__header {
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #EAE7DF;
          background: #FFFFFF;
        }

        .wn-mobile-menu__brand {
          display: flex;
          align-items: center;
          width: 165px;
          height: 62px;
        }

        .wn-mobile-menu__brand img {
          display: block;
          width: 100%;
          height: 58px;
          object-fit: contain;
          object-position: left center;
        }

        .wn-mobile-menu__close {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 10px 0 10px 10px;
          border: 0;
          background: transparent;
          color: #263849;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          font-family: Inter, sans-serif;
          font-size: 10px;
          cursor: pointer;
        }

        .wn-mobile-menu__body {
          width: 100%;
          max-width: 560px;
          margin: 0 auto;
          padding: 30px 0 24px;
          background: #FFFFFF;
        }

        .wn-mobile-menu__intro {
          margin-bottom: 23px;
        }

        .wn-mobile-menu__eyebrow {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
          color: #A98542;
          font-family: Inter, sans-serif;
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 2px;
        }

        .wn-mobile-menu__intro h2 {
          margin: 0;
          color: #0B1F33;
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(25px, 7vw, 34px);
          line-height: 1.22;
          font-weight: 400;
          letter-spacing: -0.6px;
        }

        .wn-mobile-menu__intro h2 span {
          color: #A98542;
          font-style: italic;
        }

        .wn-mobile-menu__nav {
          border-top: 1px solid #EAE7DF;
        }

        .wn-mobile-menu__item {
          border-bottom: 1px solid #EAE7DF;
        }

        .wn-mobile-menu__link {
          width: 100%;
          min-height: 49px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 8px 2px;
          border: 0;
          background: transparent;
          color: #182533;
          text-align: left;
          text-decoration: none;
          font-family: "Playfair Display", Georgia, serif;
          font-size: 22px;
          font-weight: 400;
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .wn-mobile-menu__link:hover,
        .wn-mobile-menu__link.expanded {
          color: #A98542;
        }

        .wn-mobile-menu__arrow {
          color: #A98542;
          opacity: 0;
          transition: opacity 0.2s ease;
        }

        .wn-mobile-menu__link:hover .wn-mobile-menu__arrow {
          opacity: 1;
        }

        .wn-mobile-menu__chevron {
          flex-shrink: 0;
          color: #A98542;
          transition: transform 0.25s ease;
        }

        .wn-mobile-menu__link.expanded .wn-mobile-menu__chevron {
          transform: rotate(180deg);
        }

        .wn-mobile-menu__submenu {
          overflow: hidden;
          padding: 0 2px 12px;
        }

        .wn-mobile-menu__sub-link {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          padding: 9px 0;
          color: #65717B;
          text-decoration: none;
          font-family: Inter, sans-serif;
          font-size: 12px;
          transition: color 0.2s ease;
        }

        .wn-mobile-menu__sub-link svg {
          color: #A98542;
          opacity: 0.75;
        }

        .wn-mobile-menu__sub-link:hover {
          color: #A98542;
        }

        .wn-mobile-menu__footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding-top: 20px;
        }

        .wn-mobile-menu__footer-copy span {
          color: #0B1F33;
          font-family: "Playfair Display", Georgia, serif;
          font-size: 17px;
        }

        .wn-mobile-menu__footer-copy p {
          margin: 4px 0 0;
          color: #7A858D;
          font-family: Inter, sans-serif;
          font-size: 10px;
        }

        .wn-mobile-menu__cta {
          min-height: 43px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 0 13px;
          background: #C9A45C;
          color: #0B1F33;
          text-decoration: none;
          white-space: nowrap;
          font-family: Inter, sans-serif;
          font-size: 11px;
          font-weight: 600;
          transition: background 0.2s ease;
        }

        .wn-mobile-menu__cta:hover {
          background: #E5CC91;
        }

        @media (max-width: 390px) {
          .wn-mobile-menu {
            padding: 0 20px;
          }

          .wn-mobile-menu__brand {
            width: 150px;
          }

          .wn-mobile-menu__intro h2 {
            font-size: 27px;
          }

          .wn-mobile-menu__link {
            min-height: 46px;
            font-size: 21px;
          }

          .wn-mobile-menu__footer {
            align-items: flex-start;
            flex-direction: column;
            gap: 13px;
          }

          .wn-mobile-menu__cta {
            width: 100%;
          }
        }

        @media (max-height: 680px) {
          .wn-mobile-menu__body {
            padding-top: 19px;
          }

          .wn-mobile-menu__intro {
            margin-bottom: 15px;
          }

          .wn-mobile-menu__intro h2 {
            font-size: 25px;
          }

          .wn-mobile-menu__link {
            min-height: 42px;
            font-size: 20px;
          }

          .wn-mobile-menu__footer {
            padding-top: 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-mobile-menu *,
          .wn-mobile-menu *::before,
          .wn-mobile-menu *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </AnimatePresence>
  );
}

export default MobileMenu;
