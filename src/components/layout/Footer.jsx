
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Camera,
  Send,
} from "lucide-react";

const Footer = ({
  logo = "/images/logo.png",
  email = "info@wandernesttravels.com",
  phone = "+91 00000 00000",
}) => {
  const currentYear = new Date().getFullYear();

  const destinations = [
    { label: "Kashmir", path: "/destinations/kashmir" },
    { label: "Kerala", path: "/destinations/kerala" },
    { label: "Rajasthan", path: "/destinations/rajasthan" },
    { label: "Maldives", path: "/destinations/maldives" },
    { label: "Bali", path: "/destinations/bali" },
    { label: "Switzerland", path: "/destinations/switzerland" },
  ];

  const quickLinks = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "All Destinations", path: "/destinations" },
    { label: "Experiences", path: "/experiences" },
    { label: "Travel Packages", path: "/packages" },
    { label: "Contact Us", path: "/contact" },
    { label: "Plan Your Trip", path: "/plan-your-trip" },
    { label: "FAQs", path: "/faq" },
  ];

  const socialLinks = [
    {
      label: "Instagram",
      href: "https://www.instagram.com/",
      type: "instagram",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/",
      type: "facebook",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/",
      type: "linkedin",
    },
  ];

  const renderSocialIcon = (type) => {
    if (type === "instagram") {
      return <Camera size={16} strokeWidth={1.8} />;
    }

    if (type === "facebook") {
      return <span className="wn-footer__brand-letter">f</span>;
    }

    if (type === "linkedin") {
      return <span className="wn-footer__brand-letter linkedin">in</span>;
    }

    return null;
  };

  return (
    <>
      <footer className="wn-footer">
        <div className="wn-footer__main">
          <div className="wn-footer__brand">
            <Link to="/" className="wn-footer__logo">
              <img src={logo} alt="WanderNest Travels" />
            </Link>

            <p className="wn-footer__description">
              Discover extraordinary places, meaningful experiences and
              unforgettable journeys. Let WanderNest Travels help you
              turn your travel dreams into beautiful memories.
            </p>

            <div className="wn-footer__socials">
              {socialLinks.map(({ label, href, type }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wn-footer__social"
                  aria-label={label}
                  title={label}
                >
                  {renderSocialIcon(type)}
                </a>
              ))}
            </div>
          </div>

          <div className="wn-footer__column wn-footer__destinations">
            <h3>Explore</h3>
            <div className="wn-footer__links">
              {destinations.map((destination) => (
                <Link
                  key={destination.label}
                  to={destination.path}
                  className="wn-footer__link"
                >
                  {destination.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="wn-footer__column wn-footer__quick">
            <h3>Quick Links</h3>
            <div className="wn-footer__links">
              {quickLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.path}
                  className="wn-footer__link"
                >
                  {link.label}
                  <ArrowUpRight size={12} />
                </Link>
              ))}
            </div>
          </div>

          <div className="wn-footer__column wn-footer__contact-column">
            <h3>Get In Touch</h3>

            <div className="wn-footer__contact-list">
              <div className="wn-footer__contact">
                <MapPin size={17} className="wn-footer__contact-icon" />
                <span>Your next adventure starts here.</span>
              </div>

              <div className="wn-footer__contact">
                <Phone size={17} className="wn-footer__contact-icon" />
                <a href={`tel:${phone.replace(/\s/g, "")}`}>
                  {phone}
                </a>
              </div>

              <div className="wn-footer__contact">
                <Mail size={17} className="wn-footer__contact-icon" />
                <a href={`mailto:${email}`}>
                  {email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="wn-footer__newsletter">
          <div>
            <h3>Travel inspiration, delivered.</h3>
            <p>
              Get destination ideas and travel inspiration in your inbox.
            </p>
          </div>

          <form
            className="wn-footer__newsletter-form"
            onSubmit={(event) => event.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              aria-label="Email address for newsletter"
              required
            />

            <button type="submit">
              Subscribe
              <Send size={14} />
            </button>
          </form>
        </div>

        <div className="wn-footer__bottom">
          <p className="wn-footer__copyright">
            © {currentYear} WanderNest Travels. All rights reserved.
          </p>

          <div className="wn-footer__legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </footer>

      <style>{`
        .wn-footer {
          position: relative;
          overflow: hidden;
          background: var(--navy, #0B1F33);
          color: #FFFFFF;
        }

        .wn-footer__main {
          display: grid;
          grid-template-columns: 1.35fr 0.9fr 0.9fr 1.1fr;
          gap: 55px;
          max-width: 1280px;
          margin: 0 auto;
          padding: 76px 32px 62px;
        }

        .wn-footer__brand {
          max-width: 310px;
        }

        .wn-footer__logo {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 22px;
          padding: 9px 13px;
          background: #F7F5F0;
          border-radius: 5px;
          text-decoration: none;
        }

        .wn-footer__logo img {
          display: block;
          width: 185px;
          max-height: 65px;
          object-fit: contain;
          object-position: center;
        }

        .wn-footer__description {
          margin: 0;
          color: rgba(255,255,255,0.68);
          font-size: 13px;
          line-height: 1.9;
        }

        .wn-footer__socials {
          display: flex;
          gap: 11px;
          margin-top: 25px;
        }

        .wn-footer__social {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 39px;
          height: 39px;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 50%;
          color: #FFFFFF;
          text-decoration: none;
          transition: all 0.25s ease;
        }

        .wn-footer__social:hover {
          border-color: var(--gold, #C9A45C);
          background: var(--gold, #C9A45C);
          color: var(--navy, #0B1F33);
          transform: translateY(-3px);
        }

        .wn-footer__brand-letter {
          font-family: Arial, sans-serif;
          font-size: 21px;
          font-weight: 700;
          line-height: 1;
        }

        .wn-footer__brand-letter.linkedin {
          font-size: 14px;
        }

        .wn-footer__column h3 {
          margin: 5px 0 25px;
          color: var(--gold, #C9A45C);
          font-family: var(--font-heading, "Playfair Display", serif);
          font-size: 19px;
          font-weight: 500;
        }

        .wn-footer__links {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .wn-footer__link {
          display: inline-flex;
          align-items: center;
          width: fit-content;
          gap: 6px;
          color: rgba(255,255,255,0.7);
          font-size: 13px;
          text-decoration: none;
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .wn-footer__link:hover {
          color: var(--gold, #C9A45C);
          transform: translateX(4px);
        }

        .wn-footer__contact-list {
          display: flex;
          flex-direction: column;
          gap: 19px;
        }

        .wn-footer__contact {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          color: rgba(255,255,255,0.72);
          font-size: 13px;
          line-height: 1.7;
          text-decoration: none;
          overflow-wrap: anywhere;
        }

        .wn-footer__contact-icon {
          flex-shrink: 0;
          margin-top: 2px;
          color: var(--gold, #C9A45C);
        }

        .wn-footer__contact a {
          color: inherit;
          text-decoration: none;
        }

        .wn-footer__contact a:hover {
          color: var(--gold, #C9A45C);
        }

        .wn-footer__newsletter {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
          max-width: 1280px;
          margin: 0 auto;
          padding: 27px 32px;
          border-top: 1px solid rgba(255,255,255,0.13);
          border-bottom: 1px solid rgba(255,255,255,0.13);
        }

        .wn-footer__newsletter h3 {
          margin: 0 0 7px;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", serif);
          font-size: 22px;
          font-weight: 500;
        }

        .wn-footer__newsletter p {
          margin: 0;
          color: rgba(255,255,255,0.6);
          font-size: 12px;
          line-height: 1.6;
        }

        .wn-footer__newsletter-form {
          display: flex;
          width: min(100%, 420px);
          min-height: 48px;
          border: 1px solid rgba(255,255,255,0.25);
        }

        .wn-footer__newsletter-form input {
          flex: 1;
          min-width: 0;
          padding: 0 15px;
          border: none;
          outline: none;
          background: transparent;
          color: #FFFFFF;
          font: inherit;
          font-size: 13px;
        }

        .wn-footer__newsletter-form input::placeholder {
          color: rgba(255,255,255,0.5);
        }

        .wn-footer__newsletter-form button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 0 18px;
          border: none;
          background: var(--gold, #C9A45C);
          color: var(--navy, #0B1F33);
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .wn-footer__newsletter-form button:hover {
          background: #E5CC91;
        }

        .wn-footer__bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          max-width: 1280px;
          margin: 0 auto;
          padding: 23px 32px;
        }

        .wn-footer__copyright {
          margin: 0;
          color: rgba(255,255,255,0.55);
          font-size: 11px;
          line-height: 1.7;
        }

        .wn-footer__legal {
          display: flex;
          flex-wrap: wrap;
          gap: 22px;
        }

        .wn-footer__legal a {
          color: rgba(255,255,255,0.6);
          font-size: 11px;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .wn-footer__legal a:hover {
          color: var(--gold, #C9A45C);
        }

        @media (max-width: 1050px) {
          .wn-footer__main {
            grid-template-columns: 1.2fr 1fr 1fr;
            gap: 40px;
          }

          .wn-footer__contact-column {
            grid-column: 2 / 4;
          }
        }

        /* Mobile footer */

        @media (max-width: 700px) {
          .wn-footer__main {
            display: flex;
            flex-direction: column;
            gap: 25px;
            padding: 35px 22px 25px;
          }

          .wn-footer__brand {
            max-width: 100%;
          }

          .wn-footer__logo {
            margin-bottom: 13px;
            padding: 7px 10px;
          }

          .wn-footer__logo img {
            width: 145px;
            max-height: 48px;
          }

          .wn-footer__description {
            max-width: 340px;
            font-size: 12px;
            line-height: 1.7;
          }

          .wn-footer__socials {
            gap: 9px;
            margin-top: 15px;
          }

          .wn-footer__social {
            width: 34px;
            height: 34px;
          }

          .wn-footer__destinations {
            display: none;
          }

          .wn-footer__column h3 {
            margin: 0 0 13px;
            font-size: 16px;
          }

          .wn-footer__quick .wn-footer__links {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px 18px;
          }

          .wn-footer__link {
            font-size: 12px;
          }

          .wn-footer__contact-column {
            grid-column: auto;
          }

          .wn-footer__contact-list {
            gap: 11px;
          }

          .wn-footer__contact {
            gap: 9px;
            font-size: 12px;
          }

          .wn-footer__contact-icon {
            width: 15px;
            height: 15px;
          }

          .wn-footer__newsletter {
            display: none;
          }

          .wn-footer__bottom {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
            padding: 16px 22px 20px;
            border-top: 1px solid rgba(255,255,255,0.13);
          }

          .wn-footer__copyright {
            font-size: 10px;
          }

          .wn-footer__legal {
            gap: 17px;
          }

          .wn-footer__legal a {
            font-size: 10px;
          }
        }

        @media (max-width: 380px) {
          .wn-footer__main {
            padding-right: 18px;
            padding-left: 18px;
            gap: 22px;
          }

          .wn-footer__bottom {
            padding-right: 18px;
            padding-left: 18px;
          }

          .wn-footer__quick .wn-footer__links {
            gap: 11px 12px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-footer *,
          .wn-footer *::before,
          .wn-footer *::after {
            transition: none !important;
            animation: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default Footer;
