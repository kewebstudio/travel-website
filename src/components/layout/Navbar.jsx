
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Compass,
  CheckCircle2,
} from "lucide-react";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Destinations", path: "/destinations" },
  { label: "Experiences", path: "/experiences" },
  { label: "Packages", path: "/packages" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  destination: "",
  travelDate: "",
  travelers: "2",
  message: "",
};

export default function Navbar() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  const [menuOpen, setMenuOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState(initialForm);

  const closeMenu = () => setMenuOpen(false);
  const closeForm = () => setFormOpen(false);

  const openForm = () => {
    setMenuOpen(false);
    setSubmitted(false);
    setFormData(initialForm);
    setFormOpen(true);
  };

  useEffect(() => {
    setMenuOpen(false);
    setFormOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen && !formOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setFormOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, formOpen]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <style>{`
        .wn-navbar,
        .wn-navbar *,
        .wn-mobile-menu,
        .wn-mobile-menu *,
        .wn-trip-modal,
        .wn-trip-modal * {
          box-sizing: border-box;
        }

        /* NAVBAR */

        .wn-navbar {
          position: sticky;
          top: 0;
          z-index: 1000;
          width: 100%;
          height: 82px;
          background: rgba(255,255,255,.97);
          border-bottom: 1px solid rgba(201,164,92,.22);
          box-shadow: 0 5px 24px rgba(11,31,51,.045);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }

        .wn-navbar__inner {
          width: min(100% - 72px, 1360px);
          height: 100%;
          margin: auto;
          display: flex;
          align-items: center;
          gap: 28px;
        }

        .wn-navbar__logo {
          display: inline-flex;
          align-items: center;
          flex-shrink: 0;
          text-decoration: none;
        }

        .wn-navbar__logo img {
          display: block;
          width: 190px;
          max-height: 58px;
          object-fit: contain;
        }

        .wn-navbar__links {
          display: flex;
          align-items: center;
          gap: clamp(17px, 2.15vw, 32px);
          height: 100%;
          margin-left: auto;
        }

        .wn-navbar__link {
          position: relative;
          display: inline-flex;
          align-items: center;
          height: 100%;
          color: #263849;
          font-family: var(--font-body, Inter, sans-serif);
          font-size: 13px;
          font-weight: 600;
          text-decoration: none;
          white-space: nowrap;
          transition: color .25s ease;
        }

        .wn-navbar__link::after {
          position: absolute;
          right: 0;
          bottom: 22px;
          left: 0;
          height: 2px;
          background: #C9A45C;
          content: "";
          transform: scaleX(0);
          transform-origin: left;
          transition: transform .3s ease;
        }

        .wn-navbar__link:hover,
        .wn-navbar__link.active {
          color: #A27B37;
        }

        .wn-navbar__link:hover::after,
        .wn-navbar__link.active::after {
          transform: scaleX(1);
        }

        .wn-navbar__cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          flex-shrink: 0;
          min-height: 47px;
          padding: 0 21px;
          border: 1px solid #C9A45C;
          background: #0B1F33;
          color: #FFFFFF;
          font-family: var(--font-body, Inter, sans-serif);
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: all .3s ease;
        }

        .wn-navbar__cta:hover {
          transform: translateY(-2px);
          background: #C9A45C;
          color: #0B1F33;
        }

        .wn-navbar__toggle {
          display: none;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          padding: 0;
          border: 1px solid rgba(11,31,51,.15);
          background: #FFFFFF;
          color: #0B1F33;
          cursor: pointer;
        }

        /* MOBILE MENU */

        .wn-mobile-menu {
          position: fixed;
          inset: 0;
          z-index: 2000;
          display: flex;
          flex-direction: column;
          width: 100%;
          height: 100vh;
          height: 100dvh;
          padding: env(safe-area-inset-top) 25px
            calc(18px + env(safe-area-inset-bottom));
          overflow-y: auto;
          background:
            radial-gradient(circle at 90% 12%, rgba(201,164,92,.12), transparent 34%),
            #0B1F33;
          color: #FFFFFF;
        }

        .wn-mobile-menu__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-shrink: 0;
          min-height: 68px;
          margin: 0 -25px;
          padding: 0 25px;
          background: #FFFFFF;
        }

        .wn-mobile-menu__logo img {
          display: block;
          width: 155px;
          max-height: 46px;
          object-fit: contain;
        }

        .wn-mobile-menu__toggle {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          padding: 0;
          border: 1px solid rgba(11,31,51,.15);
          background: #FFFFFF;
          color: #0B1F33;
          cursor: pointer;
        }

        .wn-mobile-menu__intro {
          padding: 28px 0 21px;
        }

        .wn-mobile-menu__eyebrow {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 10px;
          color: #E5CC91;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.7px;
        }

        .wn-mobile-menu__intro h2 {
          max-width: 310px;
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 30px;
          font-weight: 500;
          line-height: 1.2;
        }

        .wn-mobile-menu__intro h2 span {
          color: #E5CC91;
          font-style: italic;
        }

        .wn-mobile-menu__links {
          display: flex;
          flex-direction: column;
          border-top: 1px solid rgba(229,204,145,.2);
        }

        .wn-mobile-menu__link {
          display: flex;
          align-items: center;
          min-height: 53px;
          border-bottom: 1px solid rgba(229,204,145,.13);
          color: rgba(255,255,255,.88);
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 21px;
          font-weight: 500;
          text-decoration: none;
          transition: color .2s ease, padding .2s ease;
        }

        .wn-mobile-menu__link.active,
        .wn-mobile-menu__link:hover {
          padding-left: 5px;
          color: #E5CC91;
        }

        .wn-mobile-menu__footer {
          margin-top: auto;
          padding-top: 24px;
        }

        .wn-mobile-menu__footer p {
          margin: 0 0 13px;
          color: rgba(255,255,255,.72);
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 18px;
          font-style: italic;
        }

        .wn-mobile-menu__plan {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          min-height: 50px;
          padding: 0 17px;
          border: 1px solid #C9A45C;
          background: #C9A45C;
          color: #0B1F33;
          font-family: inherit;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
        }

        .wn-mobile-menu__note {
          margin-top: 14px;
          color: rgba(255,255,255,.4);
          font-size: 10px;
          letter-spacing: 1.8px;
          text-align: center;
        }

        /* TRIP MODAL - DESKTOP */

        .wn-trip-modal {
          position: fixed;
          inset: 0;
          z-index: 3000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          overflow: hidden;
          background: rgba(4,15,26,.78);
          backdrop-filter: blur(9px);
          -webkit-backdrop-filter: blur(9px);
        }

        .wn-trip-modal__panel {
          display: grid;
          grid-template-columns: .9fr 1.1fr;
          width: 100%;
          max-width: 980px;
          max-height: calc(100vh - 40px);
          max-height: calc(100dvh - 40px);
          overflow: hidden;
          background: #FFFFFF;
          box-shadow: 0 25px 80px rgba(0,0,0,.28);
        }

        .wn-trip-modal__visual {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          min-height: 570px;
          padding: 38px;
          overflow: hidden;
          background: #0B1F33;
          color: #FFFFFF;
          isolation: isolate;
        }

        .wn-trip-modal__visual img {
          position: absolute;
          inset: 0;
          z-index: -2;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }

        .wn-trip-modal__visual::after {
          position: absolute;
          inset: 0;
          z-index: -1;
          content: "";
          background: linear-gradient(
            0deg,
            rgba(5,19,32,.94),
            rgba(5,19,32,.05) 85%
          );
        }

        .wn-trip-modal__visual-label {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 14px;
          color: #E5CC91;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.8px;
        }

        .wn-trip-modal__visual h3 {
          max-width: 390px;
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 38px;
          font-weight: 500;
          line-height: 1.2;
        }

        .wn-trip-modal__visual p {
          margin: 14px 0 0;
          color: rgba(255,255,255,.82);
          font-size: 14px;
          line-height: 1.8;
        }

        .wn-trip-modal__form-side {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-width: 0;
          padding: 35px 38px;
          overflow: hidden;
        }

        .wn-trip-modal__close {
          position: absolute;
          top: 17px;
          right: 17px;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border: 1px solid #E8E5DD;
          border-radius: 50%;
          background: #FFFFFF;
          color: #0B1F33;
          cursor: pointer;
        }

        .wn-trip-modal__eyebrow {
          margin: 0 0 8px;
          color: #A27B37;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.8px;
        }

        .wn-trip-modal__heading {
          margin: 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 34px;
          font-weight: 500;
          line-height: 1.2;
        }

        .wn-trip-modal__description {
          margin: 9px 0 22px;
          color: #707982;
          font-size: 13px;
          line-height: 1.65;
        }

        .wn-trip-modal__fields {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 15px 13px;
        }

        .wn-trip-modal__field {
          display: flex;
          flex-direction: column;
          gap: 6px;
          min-width: 0;
        }

        .wn-trip-modal__field--full {
          grid-column: 1 / -1;
        }

        .wn-trip-modal__field label {
          color: #354454;
          font-size: 12px;
          font-weight: 600;
        }

        .wn-trip-modal__field input,
        .wn-trip-modal__field select,
        .wn-trip-modal__field textarea {
          display: block;
          width: 100%;
          min-height: 45px;
          padding: 10px 12px;
          border: 1px solid #E3E2DE;
          border-radius: 0;
          outline: none;
          background: #FFFFFF;
          color: #182533;
          font-family: inherit;
          font-size: 14px;
        }

        .wn-trip-modal__field textarea {
          min-height: 72px;
          resize: none;
        }

        .wn-trip-modal__field input:focus,
        .wn-trip-modal__field select:focus,
        .wn-trip-modal__field textarea:focus {
          border-color: #C9A45C;
          box-shadow: 0 0 0 3px rgba(201,164,92,.1);
        }

        .wn-trip-modal__submit {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          width: 100%;
          min-height: 49px;
          margin-top: 19px;
          border: 1px solid #0B1F33;
          background: #0B1F33;
          color: #FFFFFF;
          font-family: inherit;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
        }

        .wn-trip-modal__success {
          display: flex;
          min-height: 300px;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 20px;
          text-align: center;
        }

        .wn-trip-modal__success-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 66px;
          height: 66px;
          margin-bottom: 18px;
          border: 1px solid rgba(201,164,92,.6);
          border-radius: 50%;
          background: #F7F5F0;
          color: #A27B37;
        }

        .wn-trip-modal__success h3 {
          margin: 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 32px;
          font-weight: 500;
        }

        .wn-trip-modal__success p {
          max-width: 340px;
          margin: 12px 0 20px;
          color: #707982;
          font-size: 13px;
          line-height: 1.8;
        }

        .wn-trip-modal__success button {
          min-height: 43px;
          padding: 0 25px;
          border: 0;
          background: #0B1F33;
          color: #FFFFFF;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
        }

        /* TABLET */

        @media (max-width: 1100px) {
          .wn-navbar__inner {
            width: calc(100% - 42px);
            gap: 18px;
          }

          .wn-navbar__logo img {
            width: 165px;
          }

          .wn-navbar__links {
            gap: 17px;
          }

          .wn-navbar__link {
            font-size: 12px;
          }

          .wn-trip-modal__form-side {
            padding: 28px;
          }
        }

        /* MOBILE NAVBAR */

        @media (max-width: 900px) {
          .wn-navbar {
            height: 70px;
          }

          .wn-navbar__inner {
            width: calc(100% - 36px);
            justify-content: space-between;
          }

          .wn-navbar__links,
          .wn-navbar__desktop-cta {
            display: none;
          }

          .wn-navbar__logo img {
            width: 155px;
            max-height: 50px;
          }

          .wn-navbar__toggle {
            display: flex;
          }

          /* FULL-SCREEN MOBILE FORM */

          .wn-trip-modal {
            align-items: stretch;
            justify-content: center;
            padding: 0;
          }

          .wn-trip-modal__panel {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            grid-template-rows: 165px minmax(0, 1fr);
            width: 100%;
            max-width: 560px;
            height: 100%;
            height: 100dvh;
            max-height: none;
            min-height: 0;
            overflow: hidden;
          }

          /* IMAGE REMAINS LARGE AND VISIBLE */

          .wn-trip-modal__visual {
            min-height: 0;
            justify-content: flex-end;
            padding: 16px 22px;
          }

          .wn-trip-modal__visual img {
            object-position: center 48%;
          }

          .wn-trip-modal__visual::after {
            background: linear-gradient(
              0deg,
              rgba(5,19,32,.9),
              rgba(5,19,32,.03) 95%
            );
          }

          .wn-trip-modal__visual-label {
            margin-bottom: 7px;
            font-size: 11px;
          }

          .wn-trip-modal__visual h3 {
            max-width: 380px;
            font-size: 29px;
            line-height: 1.13;
          }

          .wn-trip-modal__visual p {
            display: none;
          }

          /* FORM CONTENT GETS THE REMAINING SCREEN HEIGHT */

          .wn-trip-modal__form-side {
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            min-height: 0;
            padding: 12px 22px 14px;
            overflow: hidden;
          }

          .wn-trip-modal__close {
            top: 12px;
            right: 15px;
            width: 36px;
            height: 36px;
          }

          .wn-trip-modal__eyebrow {
            margin-bottom: 4px;
            font-size: 10px;
          }

          .wn-trip-modal__heading {
            font-size: 31px;
            line-height: 1.12;
          }

          .wn-trip-modal__description {
            max-width: 390px;
            margin: 5px 0 11px;
            font-size: 12px;
            line-height: 1.45;
          }

          .wn-trip-modal__form-side form {
            display: flex;
            flex: 1;
            flex-direction: column;
            min-height: 0;
          }

          /* FIVE CLEAR ROWS: NAME / EMAIL+PHONE / DESTINATION /
             DATE+TRAVELLERS / ADDITIONAL DETAILS */

          .wn-trip-modal__fields {
            display: grid;
            flex: 1;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-template-rows:
              minmax(0, 1fr)
              minmax(0, 1fr)
              minmax(0, 1fr)
              minmax(0, 1fr)
              minmax(0, 1.15fr);
            align-content: stretch;
            gap: 7px 10px;
            min-height: 0;
          }

          .wn-trip-modal__field {
            justify-content: center;
            gap: 4px;
            min-height: 0;
          }

          .wn-trip-modal__field label {
            font-size: 11px;
            line-height: 1.2;
          }

          .wn-trip-modal__field input,
          .wn-trip-modal__field select {
            width: 100%;
            height: 39px;
            min-height: 39px;
            padding: 7px 9px;
            font-size: 13px;
          }

          .wn-trip-modal__field textarea {
            width: 100%;
            height: 100%;
            min-height: 0;
            padding: 8px 9px;
            font-size: 13px;
            line-height: 1.35;
          }

          .wn-trip-modal__submit {
            flex-shrink: 0;
            min-height: 44px;
            margin-top: 9px;
            font-size: 13px;
          }

          .wn-trip-modal__success {
            flex: 1;
            min-height: 0;
          }
        }

        /* SMALL PHONES */

        @media (max-width: 480px) {
          .wn-navbar {
            height: 66px;
          }

          .wn-navbar__inner {
            width: calc(100% - 30px);
          }

          .wn-navbar__logo img {
            width: 148px;
          }

          .wn-navbar__toggle {
            width: 42px;
            height: 42px;
          }

          .wn-mobile-menu {
            padding-right: 20px;
            padding-left: 20px;
          }

          .wn-mobile-menu__header {
            margin-right: -20px;
            margin-left: -20px;
            padding-right: 20px;
            padding-left: 20px;
          }

          .wn-mobile-menu__intro h2 {
            font-size: 28px;
          }

          .wn-mobile-menu__link {
            min-height: 49px;
            font-size: 20px;
          }

          .wn-trip-modal__visual {
            padding-right: 19px;
            padding-left: 19px;
          }

          .wn-trip-modal__form-side {
            padding-right: 17px;
            padding-left: 17px;
          }
        }

        /* SHORTER MOBILE SCREENS */

        @media (max-width: 900px) and (max-height: 680px) {
          .wn-trip-modal__panel {
            grid-template-rows: 125px minmax(0, 1fr);
          }

          .wn-trip-modal__visual {
            padding-top: 9px;
            padding-bottom: 10px;
          }

          .wn-trip-modal__visual h3 {
            font-size: 25px;
          }

          .wn-trip-modal__form-side {
            padding-top: 7px;
            padding-bottom: 8px;
          }

          .wn-trip-modal__heading {
            font-size: 27px;
          }

          .wn-trip-modal__description {
            margin: 3px 0 6px;
            font-size: 11px;
          }

          .wn-trip-modal__fields {
            gap: 4px 9px;
          }

          .wn-trip-modal__field input,
          .wn-trip-modal__field select {
            height: 34px;
            min-height: 34px;
          }

          .wn-trip-modal__submit {
            min-height: 39px;
            margin-top: 6px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-navbar *,
          .wn-mobile-menu *,
          .wn-trip-modal * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* NAVBAR */}

      <header className="wn-navbar">
        <div className="wn-navbar__inner">
          <Link
            to="/"
            className="wn-navbar__logo"
            aria-label="WanderNest Travels Home"
            onClick={closeMenu}
          >
            <img src="/images/logo.png" alt="WanderNest Travels" />
          </Link>

          <nav className="wn-navbar__links" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `wn-navbar__link ${isActive ? "active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="wn-navbar__cta wn-navbar__desktop-cta"
            onClick={openForm}
          >
            Plan Your Trip
            <ArrowUpRight size={17} />
          </button>

          {/* HAMBURGER TOGGLE */}

          <button
            type="button"
            className="wn-navbar__toggle"
            onClick={() => {
              setFormOpen(false);
              setMenuOpen((open) => !open);
            }}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="wn-mobile-navigation"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* MOBILE NAVIGATION */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="wn-mobile-navigation"
            className="wn-mobile-menu"
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 25 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
          >
            <div className="wn-mobile-menu__header">
              <Link
                to="/"
                className="wn-mobile-menu__logo"
                onClick={closeMenu}
              >
                <img src="/images/logo.png" alt="WanderNest Travels" />
              </Link>

              <button
                type="button"
                className="wn-mobile-menu__toggle"
                onClick={closeMenu}
                aria-label="Close mobile menu"
              >
                <X size={22} />
              </button>
            </div>

            <div className="wn-mobile-menu__intro">
              <div className="wn-mobile-menu__eyebrow">
                <Sparkles size={14} />
                EXPLORE WANDERNEST
              </div>

              <h2>
                A world of journeys.
                <span> One beautiful beginning.</span>
              </h2>
            </div>

            <nav
              className="wn-mobile-menu__links"
              aria-label="Mobile navigation"
            >
              {navItems.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: reduceMotion ? 0 : -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.22,
                    delay: reduceMotion ? 0 : index * 0.045,
                  }}
                >
                  <NavLink
                    to={item.path}
                    end={item.path === "/"}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `wn-mobile-menu__link ${isActive ? "active" : ""}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="wn-mobile-menu__footer">
              <p>Your next chapter awaits.</p>

              <button
                type="button"
                className="wn-mobile-menu__plan"
                onClick={openForm}
              >
                Plan Your Trip
                <ArrowUpRight size={18} />
              </button>

              <div className="wn-mobile-menu__note">
                WANDERNEST TRAVELS
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PLAN YOUR TRIP FORM */}

      <AnimatePresence>
        {formOpen && (
          <motion.div
            className="wn-trip-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeForm();
            }}
          >
            <motion.div
              className="wn-trip-modal__panel"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
              transition={{ duration: reduceMotion ? 0 : 0.28 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="wn-trip-heading"
            >
              {/* IMAGE */}

              <div className="wn-trip-modal__visual">
                <img src="/images/desktop-hero.webp" alt="" />

                <div>
                  <div className="wn-trip-modal__visual-label">
                    <Compass size={17} />
                    WANDERNEST TRAVELS
                  </div>

                  <h3>Some journeys stay with you forever.</h3>

                  <p>
                    Tell us what you have in mind. Let's start
                    planning an experience worth remembering.
                  </p>
                </div>
              </div>

              {/* FORM */}

              <div className="wn-trip-modal__form-side">
                <button
                  type="button"
                  className="wn-trip-modal__close"
                  onClick={closeForm}
                  aria-label="Close trip enquiry"
                >
                  <X size={20} />
                </button>

                {!submitted ? (
                  <>
                    <div className="wn-trip-modal__eyebrow">
                      YOUR JOURNEY BEGINS HERE
                    </div>

                    <h2
                      className="wn-trip-modal__heading"
                      id="wn-trip-heading"
                    >
                      Plan your trip.
                    </h2>

                    <p className="wn-trip-modal__description">
                      Share a few details about your travel plans.
                      We'll help you plan the rest.
                    </p>

                    <form onSubmit={handleSubmit}>
                      <div className="wn-trip-modal__fields">
                        <div className="wn-trip-modal__field wn-trip-modal__field--full">
                          <label htmlFor="wn-trip-name">Full Name *</label>
                          <input
                            id="wn-trip-name"
                            name="name"
                            type="text"
                            placeholder="Your name"
                            value={formData.name}
                            onChange={handleChange}
                            autoComplete="name"
                            required
                          />
                        </div>

                        <div className="wn-trip-modal__field">
                          <label htmlFor="wn-trip-email">
                            Email Address *
                          </label>
                          <input
                            id="wn-trip-email"
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            autoComplete="email"
                            required
                          />
                        </div>

                        <div className="wn-trip-modal__field">
                          <label htmlFor="wn-trip-phone">
                            Phone Number *
                          </label>
                          <input
                            id="wn-trip-phone"
                            name="phone"
                            type="tel"
                            placeholder="Your phone number"
                            value={formData.phone}
                            onChange={handleChange}
                            autoComplete="tel"
                            required
                          />
                        </div>

                        <div className="wn-trip-modal__field wn-trip-modal__field--full">
                          <label htmlFor="wn-trip-destination">
                            Preferred Destination
                          </label>
                          <input
                            id="wn-trip-destination"
                            name="destination"
                            type="text"
                            placeholder="Where would you like to go?"
                            value={formData.destination}
                            onChange={handleChange}
                          />
                        </div>

                        <div className="wn-trip-modal__field">
                          <label htmlFor="wn-trip-date">Travel Date</label>
                          <input
                            id="wn-trip-date"
                            name="travelDate"
                            type="date"
                            value={formData.travelDate}
                            onChange={handleChange}
                          />
                        </div>

                        <div className="wn-trip-modal__field">
                          <label htmlFor="wn-trip-travelers">Travellers</label>
                          <select
                            id="wn-trip-travelers"
                            name="travelers"
                            value={formData.travelers}
                            onChange={handleChange}
                          >
                            {[
                              "1", "2", "3", "4", "5",
                              "6", "7", "8", "9", "10+",
                            ].map((number) => (
                              <option key={number} value={number}>
                                {number} {number === "1" ? "Person" : "People"}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="wn-trip-modal__field wn-trip-modal__field--full">
                          <label htmlFor="wn-trip-message">
                            Additional Details
                          </label>
                          <textarea
                            id="wn-trip-message"
                            name="message"
                            placeholder="Interests, budget or special requests..."
                            value={formData.message}
                            onChange={handleChange}
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="wn-trip-modal__submit"
                      >
                        Send Trip Enquiry
                        <ArrowRight size={18} />
                      </button>
                    </form>
                  </>
                ) : (
                  <motion.div
                    className="wn-trip-modal__success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="wn-trip-modal__success-icon">
                      <CheckCircle2 size={30} />
                    </div>

                    <h3>Thank you!</h3>

                    <p>
                      Your form has been completed. Connect an email
                      service or backend to deliver this enquiry to
                      WanderNest Travels.
                    </p>

                    <button type="button" onClick={closeForm}>
                      Close
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
