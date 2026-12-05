
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Search,
  Plus,
  Minus,
  MessageCircle,
  ArrowRight,
  HelpCircle,
  Compass,
} from "lucide-react";

const faqCategories = [
  "All Questions",
  "General",
  "Planning Your Trip",
  "Packages",
  "Bookings & Payments",
];

const faqData = [
  {
    category: "General",
    question: "What is WanderNest Travels?",
    answer:
      "WanderNest Travels helps travellers explore destinations and discover holiday possibilities. You can browse destinations, explore travel experiences and send an enquiry to discuss your travel plans.",
  },
  {
    category: "General",
    question: "Which destinations can I explore?",
    answer:
      "You can explore destinations across India and internationally, including Kashmir, Kerala, Rajasthan, Goa, Himachal Pradesh, Andaman, Maldives, Bali, Switzerland, Dubai, Thailand, Singapore, Japan and Italy.",
  },
  {
    category: "General",
    question: "Can I get help choosing a destination?",
    answer:
      "Yes. Share your interests, preferred travel dates and the kind of holiday you have in mind through our enquiry form. You can use these details to start a conversation about suitable destinations.",
  },
  {
    category: "Planning Your Trip",
    question: "How do I start planning a trip?",
    answer:
      "Start by exploring our destinations or experiences. Once you have an idea, visit the Plan Your Trip page and share your travel requirements through the enquiry form.",
  },
  {
    category: "Planning Your Trip",
    question: "Can I request a customised holiday?",
    answer:
      "You can submit your preferred destination, dates, number of travellers and other requirements. Your enquiry will help establish what kind of trip you are looking for.",
  },
  {
    category: "Planning Your Trip",
    question: "What details should I provide in my enquiry?",
    answer:
      "Include your name, contact details, departure city, preferred destination, approximate travel dates, number of travellers and any important preferences. A more detailed enquiry helps clarify your requirements.",
  },
  {
    category: "Planning Your Trip",
    question: "Can I plan a family or group holiday?",
    answer:
      "You can mention the number of travellers and whether the trip is for family, friends or a group when submitting your enquiry. This helps communicate your travel requirements.",
  },
  {
    category: "Packages",
    question: "What types of holiday packages are available?",
    answer:
      "Explore the packages listed on our website to discover different destination options. Package details and inclusions should be confirmed as part of your enquiry.",
  },
  {
    category: "Packages",
    question: "Are package prices displayed on the website?",
    answer:
      "Package pricing may be available on request. Submit an enquiry with your destination, travel dates and group size to discuss the relevant details.",
  },
  {
    category: "Packages",
    question: "Can I request changes to a package?",
    answer:
      "You can mention your preferred changes in your enquiry. Any adjustments will need to be discussed and confirmed before making a booking.",
  },
  {
    category: "Bookings & Payments",
    question: "How do I enquire about a booking?",
    answer:
      "Visit the Contact or Plan Your Trip page and submit your requirements. Include your preferred destination and travel dates so your enquiry has the necessary context.",
  },
  {
    category: "Bookings & Payments",
    question: "When is my trip booking confirmed?",
    answer:
      "Submitting an enquiry does not itself confirm a booking. Confirmation should only be considered final once the relevant travel arrangements and booking details have been communicated and agreed.",
  },
  {
    category: "Bookings & Payments",
    question: "What payment methods are accepted?",
    answer:
      "Please confirm the available payment methods and payment instructions directly with WanderNest Travels before making a payment.",
  },
  {
    category: "Bookings & Payments",
    question: "What is the cancellation or refund policy?",
    answer:
      "Cancellation and refund terms can depend on the travel arrangements and booking conditions. Please request the applicable terms before confirming any booking.",
  },
];

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [searchTerm, setSearchTerm] = useState("");
  const [openQuestion, setOpenQuestion] = useState(null);

  const prefersReducedMotion = useReducedMotion();

  const filteredFAQs = useMemo(() => {
    return faqData.filter((faq) => {
      const matchesCategory =
        activeCategory === "All Questions" ||
        faq.category === activeCategory;

      const query = searchTerm.toLowerCase().trim();

      const matchesSearch =
        !query ||
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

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

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setOpenQuestion(null);
  };

  return (
    <>
      <style>{`
        .wn-faq-page {
          overflow: hidden;
          background: #FFFFFF;
          color: #182533;
        }

        .wn-faq-container {
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
          padding-inline: 32px;
        }

        /* Hero */

        .wn-faq-hero {
          position: relative;
          display: flex;
          align-items: center;
          min-height: 300px;
          overflow: hidden;
          background: #0B1F33;
          isolation: isolate;
        }

        .wn-faq-hero__image {
          position: absolute;
          inset: 0;
          z-index: -2;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }

        .wn-faq-hero__overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(
            90deg,
            rgba(5, 19, 32, 0.9),
            rgba(5, 19, 32, 0.4)
          );
        }

        .wn-faq-hero__content {
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
          padding: 55px 32px;
        }

        .wn-faq-eyebrow {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 13px;
          color: #E5CC91;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.7px;
          text-transform: uppercase;
        }

        .wn-faq-eyebrow::before {
          width: 27px;
          height: 1px;
          background: #C9A45C;
          content: "";
        }

        .wn-faq-hero h1 {
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(43px, 7vw, 68px);
          font-weight: 500;
          line-height: 1.15;
        }

        .wn-faq-hero h1 span {
          color: #E5CC91;
          font-style: italic;
        }

        .wn-faq-hero p {
          max-width: 490px;
          margin: 13px 0 0;
          color: rgba(255,255,255,0.8);
          font-size: 13px;
          line-height: 1.85;
        }

        /* FAQ section */

        .wn-faq-content {
          padding: 65px 0 75px;
          background: #F7F5F0;
        }

        .wn-faq-heading {
          margin-bottom: 27px;
          text-align: center;
        }

        .wn-faq-label {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          margin-bottom: 12px;
          color: #B18A43;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
        }

        .wn-faq-label::before,
        .wn-faq-label::after {
          width: 23px;
          height: 1px;
          background: #C9A45C;
          content: "";
        }

        .wn-faq-heading h2 {
          margin: 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(29px, 4vw, 40px);
          font-weight: 500;
        }

        .wn-faq-heading p {
          max-width: 530px;
          margin: 10px auto 0;
          color: #6B7280;
          font-size: 12px;
          line-height: 1.8;
        }

        /* Search */

        .wn-faq-search {
          display: flex;
          align-items: center;
          gap: 11px;
          width: 100%;
          max-width: 540px;
          min-height: 49px;
          margin: 0 auto 25px;
          padding: 0 16px;
          border: 1px solid rgba(11,31,51,0.1);
          background: #FFFFFF;
          color: #B18A43;
        }

        .wn-faq-search input {
          width: 100%;
          min-width: 0;
          border: 0;
          outline: none;
          background: transparent;
          color: #0B1F33;
          font-family: inherit;
          font-size: 12px;
        }

        .wn-faq-search input::placeholder {
          color: #9299A2;
        }

        /* Category filters */

        .wn-faq-categories {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 30px;
        }

        .wn-faq-category {
          min-height: 37px;
          padding: 0 15px;
          border: 1px solid rgba(11,31,51,0.12);
          background: #FFFFFF;
          color: #596574;
          font-family: inherit;
          font-size: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .wn-faq-category:hover {
          border-color: #C9A45C;
          color: #0B1F33;
        }

        .wn-faq-category.active {
          border-color: #0B1F33;
          background: #0B1F33;
          color: #FFFFFF;
        }

        /* Accordion */

        .wn-faq-list {
          max-width: 850px;
          margin: 0 auto;
        }

        .wn-faq-item {
          margin-bottom: 11px;
          border: 1px solid rgba(11,31,51,0.09);
          background: #FFFFFF;
        }

        .wn-faq-question {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          width: 100%;
          min-height: 67px;
          padding: 17px 20px;
          border: 0;
          background: transparent;
          color: #0B1F33;
          font-family: inherit;
          text-align: left;
          cursor: pointer;
        }

        .wn-faq-question__text {
          display: flex;
          align-items: center;
          gap: 13px;
          font-size: 13px;
          font-weight: 600;
          line-height: 1.6;
        }

        .wn-faq-question__number {
          color: #B18A43;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 16px;
          font-weight: 500;
        }

        .wn-faq-question__icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 29px;
          height: 29px;
          border: 1px solid rgba(201,164,92,0.5);
          border-radius: 50%;
          color: #B18A43;
          transition: background 0.2s ease;
        }

        .wn-faq-item.open .wn-faq-question__icon {
          background: #0B1F33;
          border-color: #0B1F33;
          color: #E5CC91;
        }

        .wn-faq-answer {
          overflow: hidden;
        }

        .wn-faq-answer__inner {
          padding: 0 60px 21px 52px;
          color: #6B7280;
          font-size: 12px;
          line-height: 1.9;
        }

        .wn-faq-answer__category {
          display: inline-block;
          margin-bottom: 8px;
          color: #B18A43;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1.4px;
          text-transform: uppercase;
        }

        /* Empty state */

        .wn-faq-empty {
          padding: 50px 20px;
          border: 1px solid rgba(11,31,51,0.08);
          background: #FFFFFF;
          text-align: center;
        }

        .wn-faq-empty svg {
          margin-bottom: 12px;
          color: #C9A45C;
        }

        .wn-faq-empty h3 {
          margin: 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 24px;
          font-weight: 500;
        }

        .wn-faq-empty p {
          margin: 8px 0 16px;
          color: #6B7280;
          font-size: 12px;
        }

        .wn-faq-empty button {
          border: 0;
          background: none;
          color: #A27A34;
          font-family: inherit;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }

        /* Contact CTA */

        .wn-faq-contact {
          padding: 62px 20px;
          background: #0B1F33;
          text-align: center;
        }

        .wn-faq-contact__inner {
          max-width: 650px;
          margin: 0 auto;
        }

        .wn-faq-contact__icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          margin: 0 auto 17px;
          border: 1px solid rgba(229,204,145,0.55);
          border-radius: 50%;
          color: #E5CC91;
        }

        .wn-faq-contact h2 {
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(29px, 4vw, 40px);
          font-weight: 500;
        }

        .wn-faq-contact h2 span {
          color: #E5CC91;
          font-style: italic;
        }

        .wn-faq-contact p {
          margin: 12px 0 22px;
          color: rgba(255,255,255,0.72);
          font-size: 12px;
          line-height: 1.8;
        }

        .wn-faq-contact__button {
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

        .wn-faq-contact__button:hover {
          transform: translateY(-3px);
          background: #E5CC91;
        }

        @media (max-width: 600px) {
          .wn-faq-container {
            padding-inline: 20px;
          }

          .wn-faq-hero {
            min-height: 270px;
          }

          .wn-faq-hero__content {
            padding: 45px 20px;
          }

          .wn-faq-hero h1 {
            font-size: clamp(40px, 11vw, 52px);
          }

          .wn-faq-hero p {
            font-size: 12px;
          }

          .wn-faq-content {
            padding: 45px 0 52px;
          }

          .wn-faq-heading h2 {
            font-size: 31px;
          }

          .wn-faq-search {
            min-height: 45px;
          }

          .wn-faq-categories {
            justify-content: flex-start;
            flex-wrap: nowrap;
            overflow-x: auto;
            padding-bottom: 8px;
            scrollbar-width: thin;
          }

          .wn-faq-category {
            flex-shrink: 0;
          }

          .wn-faq-question {
            min-height: 63px;
            padding: 14px;
          }

          .wn-faq-question__text {
            gap: 9px;
            font-size: 12px;
          }

          .wn-faq-question__number {
            font-size: 14px;
          }

          .wn-faq-answer__inner {
            padding: 0 17px 19px 37px;
            font-size: 11px;
          }

          .wn-faq-contact {
            padding: 47px 20px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-faq-page *,
          .wn-faq-page *::before,
          .wn-faq-page *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <main className="wn-faq-page">
        {/* Hero */}
        <section className="wn-faq-hero">
          <img
            src="/images/about-2.webp"
            alt=""
            className="wn-faq-hero__image"
            fetchPriority="high"
          />

          <div className="wn-faq-hero__overlay" />

          <motion.div
            className="wn-faq-hero__content"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: prefersReducedMotion ? 0 : 0.13,
                },
              },
            }}
          >
            <motion.div className="wn-faq-eyebrow" variants={reveal}>
              HERE TO HELP
            </motion.div>

            <motion.h1 variants={reveal}>
              Frequently Asked
              <span> Questions.</span>
            </motion.h1>

            <motion.p variants={reveal}>
              Find helpful information about exploring destinations,
              planning your holiday and making travel enquiries.
            </motion.p>
          </motion.div>
        </section>

        {/* FAQ content */}
        <section className="wn-faq-content">
          <div className="wn-faq-container">
            <motion.div
              className="wn-faq-heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={reveal}
            >
              <div className="wn-faq-label">GOOD TO KNOW</div>
              <h2>How Can We Help?</h2>
              <p>
                Browse the questions below or search for something
                specific. We're here to make your travel planning clearer.
              </p>
            </motion.div>

            {/* Search */}
            <label className="wn-faq-search">
              <Search size={17} />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => {
                  setSearchTerm(event.target.value);
                  setOpenQuestion(null);
                }}
                placeholder="Search for a question..."
                aria-label="Search frequently asked questions"
              />
            </label>

            {/* Categories */}
            <div className="wn-faq-categories">
              {faqCategories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={`wn-faq-category ${
                    activeCategory === category ? "active" : ""
                  }`}
                  onClick={() => handleCategoryChange(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Questions */}
            <div className="wn-faq-list">
              {filteredFAQs.length > 0 ? (
                filteredFAQs.map((faq, index) => {
                  const isOpen = openQuestion === faq.question;

                  return (
                    <motion.div
                      className={`wn-faq-item ${isOpen ? "open" : ""}`}
                      key={faq.question}
                      initial={{
                        opacity: 0,
                        y: prefersReducedMotion ? 0 : 12,
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                      }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.35,
                        delay: prefersReducedMotion ? 0 : index * 0.025,
                      }}
                    >
                      <button
                        type="button"
                        className="wn-faq-question"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenQuestion(isOpen ? null : faq.question)
                        }
                      >
                        <span className="wn-faq-question__text">
                          <span className="wn-faq-question__number">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {faq.question}
                        </span>

                        <span className="wn-faq-question__icon">
                          {isOpen ? (
                            <Minus size={15} />
                          ) : (
                            <Plus size={15} />
                          )}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            className="wn-faq-answer"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.25,
                            }}
                          >
                            <div className="wn-faq-answer__inner">
                              <span className="wn-faq-answer__category">
                                {faq.category}
                              </span>
                              <div>{faq.answer}</div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })
              ) : (
                <div className="wn-faq-empty">
                  <HelpCircle size={28} />
                  <h3>No matching questions</h3>
                  <p>
                    Try another search or select a different category.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm("");
                      setActiveCategory("All Questions");
                      setOpenQuestion(null);
                    }}
                  >
                    Clear search and filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="wn-faq-contact">
          <motion.div
            className="wn-faq-contact__inner"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
          >
            <div className="wn-faq-contact__icon">
              <MessageCircle size={22} />
            </div>

            <h2>
              Still have <span>questions?</span>
            </h2>

            <p>
              Can't find what you're looking for? Send us your
              question and let's talk about your next journey.
            </p>

            <Link
              to="/contact"
              className="wn-faq-contact__button"
            >
              Contact Us
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </section>
      </main>
    </>
  );
};

export default FAQ;
