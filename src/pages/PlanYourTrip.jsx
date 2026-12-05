
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  CalendarDays,
  MapPin,
  Users,
  Plane,
  Sparkles,
  CheckCircle2,
  Send,
} from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  departureCity: "",
  destination: "",
  tripType: "",
  departureDate: "",
  returnDate: "",
  travelers: "2",
  budget: "",
  accommodation: "",
  message: "",
};

const PlanYourTrip = ({ onSubmit }) => {
  const [searchParams] = useSearchParams();
  const prefersReducedMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    ...initialForm,
    destination: searchParams.get("destination") || "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSubmitted(false);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    } else if (!/^[+]?[\d\s()-]{7,18}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (!formData.destination.trim()) {
      newErrors.destination = "Please choose your destination.";
    }

    if (!formData.departureDate) {
      newErrors.departureDate = "Please select a departure date.";
    }

    if (
      formData.returnDate &&
      formData.departureDate &&
      formData.returnDate < formData.departureDate
    ) {
      newErrors.returnDate =
        "Return date cannot be before departure date.";
    }

    if (!formData.travelers || Number(formData.travelers) < 1) {
      newErrors.travelers = "Please enter at least one traveler.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    if (typeof onSubmit !== "function") {
      setErrors({
        submit:
          "The enquiry form is not connected yet. Please try again later.",
      });
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      await onSubmit(formData);
      setSubmitted(true);
      setFormData(initialForm);
    } catch (error) {
      setErrors({
        submit:
          "We couldn't submit your enquiry. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field) =>
    `wn-trip__input ${errors[field] ? "has-error" : ""}`;

  return (
    <>
      <style>{`
        .wn-trip {
          overflow: hidden;
          background: #F7F5F0;
          color: #182533;
        }

        /* Hero */

        .wn-trip__hero {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 340px;
          padding: 70px 22px;
          background:
            linear-gradient(
              rgba(7, 25, 42, 0.82),
              rgba(7, 25, 42, 0.75)
            ),
            url("/images/desktop-hero.webp") center / cover no-repeat;
          text-align: center;
          color: #FFFFFF;
        }

        .wn-trip__hero-content {
          max-width: 700px;
        }

        .wn-trip__eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 16px;
          color: #E5CC91;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.4px;
          text-transform: uppercase;
        }

        .wn-trip__hero h1 {
          margin: 0;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(39px, 6vw, 62px);
          font-weight: 500;
          line-height: 1.15;
        }

        .wn-trip__hero h1 span {
          color: #E5CC91;
          font-style: italic;
        }

        .wn-trip__hero p {
          max-width: 500px;
          margin: 17px auto 0;
          color: rgba(255,255,255,0.78);
          font-size: 13px;
          line-height: 1.9;
        }

        /* Main layout */

        .wn-trip__container {
          display: grid;
          grid-template-columns: 0.8fr 1.5fr;
          gap: 55px;
          max-width: 1160px;
          margin: 0 auto;
          padding: 75px 25px 90px;
          align-items: start;
        }

        /* Left information panel */

        .wn-trip__info {
          position: sticky;
          top: 110px;
        }

        .wn-trip__section-label {
          color: #A27B37;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .wn-trip__info h2 {
          margin: 14px 0 16px;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(29px, 3vw, 38px);
          font-weight: 500;
          line-height: 1.25;
        }

        .wn-trip__info > p {
          color: #6B7280;
          font-size: 13px;
          line-height: 1.9;
        }

        .wn-trip__benefits {
          display: grid;
          gap: 22px;
          margin-top: 35px;
        }

        .wn-trip__benefit {
          display: flex;
          align-items: flex-start;
          gap: 14px;
        }

        .wn-trip__benefit-icon {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border: 1px solid #E5DCC8;
          background: #F0EBDD;
          color: #98743A;
        }

        .wn-trip__benefit h3 {
          margin: 2px 0 5px;
          color: #0B1F33;
          font-size: 12px;
          font-weight: 700;
        }

        .wn-trip__benefit p {
          margin: 0;
          color: #7B838A;
          font-size: 11px;
          line-height: 1.7;
        }

        .wn-trip__back {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 38px;
          color: #98743A;
          font-size: 11px;
          font-weight: 700;
          text-decoration: none;
        }

        /* Form */

        .wn-trip__form-wrap {
          padding: 35px;
          border: 1px solid rgba(11,31,51,0.08);
          background: #FFFFFF;
          box-shadow: 0 15px 45px rgba(11,31,51,0.045);
        }

        .wn-trip__form-heading {
          margin-bottom: 28px;
          padding-bottom: 20px;
          border-bottom: 1px solid #ECEAE5;
        }

        .wn-trip__form-heading h2 {
          margin: 0 0 8px;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 27px;
          font-weight: 500;
        }

        .wn-trip__form-heading p {
          margin: 0;
          color: #7B838A;
          font-size: 11px;
          line-height: 1.7;
        }

        .wn-trip__form-section {
          margin-bottom: 27px;
        }

        .wn-trip__form-section-title {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 17px;
          color: #0B1F33;
          font-size: 12px;
          font-weight: 700;
        }

        .wn-trip__form-section-title svg {
          color: #A27B37;
        }

        .wn-trip__fields {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 17px;
        }

        .wn-trip__field {
          min-width: 0;
        }

        .wn-trip__field.full {
          grid-column: 1 / -1;
        }

        .wn-trip__field label {
          display: block;
          margin-bottom: 8px;
          color: #4D5963;
          font-size: 10px;
          font-weight: 600;
        }

        .wn-trip__field label span {
          color: #B16A54;
        }

        .wn-trip__input {
          display: block;
          width: 100%;
          min-height: 45px;
          padding: 0 13px;
          border: 1px solid #E5E3DE;
          border-radius: 0;
          outline: none;
          background: #FFFFFF;
          color: #182533;
          font-family: inherit;
          font-size: 11px;
          transition: border-color 0.2s ease;
          box-sizing: border-box;
        }

        .wn-trip__input:focus {
          border-color: #B18B4B;
        }

        .wn-trip__input::placeholder {
          color: #A3A8AD;
        }

        .wn-trip__input.has-error {
          border-color: #C56C5C;
        }

        .wn-trip__field select {
          cursor: pointer;
        }

        .wn-trip__field textarea {
          min-height: 105px;
          padding: 13px;
          resize: vertical;
          line-height: 1.7;
        }

        .wn-trip__error {
          display: block;
          margin-top: 6px;
          color: #B65D4E;
          font-size: 10px;
        }

        .wn-trip__submit-error {
          margin: 0 0 16px;
          color: #B65D4E;
          font-size: 11px;
          line-height: 1.6;
        }

        .wn-trip__submit {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          min-height: 50px;
          border: 0;
          background: #0B1F33;
          color: #FFFFFF;
          font-family: inherit;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.4px;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .wn-trip__submit:hover:not(:disabled) {
          background: #263849;
        }

        .wn-trip__submit:disabled {
          cursor: not-allowed;
          opacity: 0.65;
        }

        .wn-trip__form-note {
          margin: 13px 0 0;
          color: #92999F;
          font-size: 10px;
          line-height: 1.7;
          text-align: center;
        }

        /* Success */

        .wn-trip__success {
          padding: 55px 25px;
          text-align: center;
        }

        .wn-trip__success-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 65px;
          height: 65px;
          margin: 0 auto 20px;
          border-radius: 50%;
          background: #EAF2E8;
          color: #54834D;
        }

        .wn-trip__success h2 {
          margin: 0 0 10px;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 30px;
          font-weight: 500;
        }

        .wn-trip__success p {
          max-width: 370px;
          margin: 0 auto 24px;
          color: #727B83;
          font-size: 12px;
          line-height: 1.8;
        }

        .wn-trip__success-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 20px;
          background: #0B1F33;
          color: #FFFFFF;
          font-size: 11px;
          font-weight: 700;
          text-decoration: none;
        }

        /* Responsive */

        @media (max-width: 850px) {
          .wn-trip__container {
            grid-template-columns: 1fr;
            gap: 35px;
            max-width: 680px;
            padding-top: 55px;
          }

          .wn-trip__info {
            position: static;
          }

          .wn-trip__benefits {
            grid-template-columns: repeat(3, 1fr);
            gap: 15px;
          }

          .wn-trip__benefit {
            display: block;
          }

          .wn-trip__benefit-icon {
            margin-bottom: 10px;
          }

          .wn-trip__back {
            margin-top: 22px;
          }
        }

        @media (max-width: 600px) {
          .wn-trip__hero {
            min-height: 300px;
            padding: 55px 20px;
            background-position: center;
          }

          .wn-trip__hero h1 {
            font-size: 40px;
          }

          .wn-trip__container {
            padding: 43px 16px 60px;
            gap: 28px;
          }

          .wn-trip__info h2 {
            font-size: 30px;
          }

          .wn-trip__benefits {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .wn-trip__benefit {
            display: flex;
          }

          .wn-trip__benefit-icon {
            margin: 0;
          }

          .wn-trip__form-wrap {
            padding: 23px 17px;
          }

          .wn-trip__form-heading h2 {
            font-size: 24px;
          }

          .wn-trip__fields {
            grid-template-columns: 1fr;
            gap: 15px;
          }

          .wn-trip__field.full {
            grid-column: auto;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-trip *,
          .wn-trip *::before,
          .wn-trip *::after {
            animation: none !important;
            transition: none !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      <main className="wn-trip">
        {/* Hero */}
        <section className="wn-trip__hero">
          <motion.div
            className="wn-trip__hero-content"
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 22 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.7,
            }}
          >
            <div className="wn-trip__eyebrow">
              <Sparkles size={13} />
              LET'S PLAN SOMETHING BEAUTIFUL
            </div>

            <h1>
              Your Journey,
              <br />
              <span>Starts Here.</span>
            </h1>

            <p>
              Tell us a little about your travel plans.
              We'll use your preferences to help shape
              a journey that feels right for you.
            </p>
          </motion.div>
        </section>

        {/* Main content */}
        <section className="wn-trip__container">
          <aside className="wn-trip__info">
            <span className="wn-trip__section-label">
              PLAN WITH US
            </span>

            <h2>
              Every great journey begins with an idea.
            </h2>

            <p>
              Whether you have a destination in mind or are
              still exploring possibilities, share your
              thoughts with us and let's start planning.
            </p>

            <div className="wn-trip__benefits">
              <div className="wn-trip__benefit">
                <div className="wn-trip__benefit-icon">
                  <MapPin size={19} />
                </div>
                <div>
                  <h3>Your Destination</h3>
                  <p>Choose a place you've always wanted to explore.</p>
                </div>
              </div>

              <div className="wn-trip__benefit">
                <div className="wn-trip__benefit-icon">
                  <Users size={19} />
                </div>
                <div>
                  <h3>Your Travel Style</h3>
                  <p>Share your group size and travel preferences.</p>
                </div>
              </div>

              <div className="wn-trip__benefit">
                <div className="wn-trip__benefit-icon">
                  <CalendarDays size={19} />
                </div>
                <div>
                  <h3>Your Travel Dates</h3>
                  <p>Tell us when you'd love to set off.</p>
                </div>
              </div>
            </div>

            <Link to="/packages" className="wn-trip__back">
              <ArrowLeft size={14} />
              Explore travel packages
            </Link>
          </aside>

          {/* Form */}
          <div className="wn-trip__form-wrap">
            {submitted ? (
              <motion.div
                className="wn-trip__success"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="wn-trip__success-icon">
                  <CheckCircle2 size={32} />
                </div>

                <h2>Your enquiry is submitted!</h2>

                <p>
                  Thank you for sharing your travel plans.
                  Your enquiry has been received successfully.
                </p>

                <Link
                  to="/"
                  className="wn-trip__success-link"
                >
                  Back to Home
                  <ArrowRight size={14} />
                </Link>
              </motion.div>
            ) : (
              <>
                <div className="wn-trip__form-heading">
                  <h2>Plan Your Trip</h2>
                  <p>
                    Share your details below. Fields marked with
                    <span style={{ color: "#B16A54" }}> *</span> are required.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  {/* Personal details */}
                  <div className="wn-trip__form-section">
                    <div className="wn-trip__form-section-title">
                      <Users size={16} />
                      Your Details
                    </div>

                    <div className="wn-trip__fields">
                      <div className="wn-trip__field">
                        <label htmlFor="trip-name">
                          Full Name <span>*</span>
                        </label>
                        <input
                          id="trip-name"
                          className={inputClass("name")}
                          name="name"
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={updateField}
                        />
                        {errors.name && (
                          <span className="wn-trip__error">
                            {errors.name}
                          </span>
                        )}
                      </div>

                      <div className="wn-trip__field">
                        <label htmlFor="trip-email">
                          Email Address <span>*</span>
                        </label>
                        <input
                          id="trip-email"
                          className={inputClass("email")}
                          type="email"
                          name="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={updateField}
                        />
                        {errors.email && (
                          <span className="wn-trip__error">
                            {errors.email}
                          </span>
                        )}
                      </div>

                      <div className="wn-trip__field">
                        <label htmlFor="trip-phone">
                          Phone Number <span>*</span>
                        </label>
                        <input
                          id="trip-phone"
                          className={inputClass("phone")}
                          type="tel"
                          name="phone"
                          placeholder="+91"
                          value={formData.phone}
                          onChange={updateField}
                        />
                        {errors.phone && (
                          <span className="wn-trip__error">
                            {errors.phone}
                          </span>
                        )}
                      </div>

                      <div className="wn-trip__field">
                        <label htmlFor="trip-city">
                          Departure City
                        </label>
                        <input
                          id="trip-city"
                          className={inputClass("departureCity")}
                          name="departureCity"
                          placeholder="Where are you travelling from?"
                          value={formData.departureCity}
                          onChange={updateField}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Destination details */}
                  <div className="wn-trip__form-section">
                    <div className="wn-trip__form-section-title">
                      <Plane size={16} />
                      Your Destination
                    </div>

                    <div className="wn-trip__fields">
                      <div className="wn-trip__field">
                        <label htmlFor="trip-destination">
                          Destination <span>*</span>
                        </label>
                        <select
                          id="trip-destination"
                          className={inputClass("destination")}
                          name="destination"
                          value={formData.destination}
                          onChange={updateField}
                        >
                          <option value="">Choose destination</option>
                          <optgroup label="India">
                            <option value="Kashmir">Kashmir</option>
                            <option value="Kerala">Kerala</option>
                            <option value="Rajasthan">Rajasthan</option>
                            <option value="Goa">Goa</option>
                            <option value="Himachal Pradesh">
                              Himachal Pradesh
                            </option>
                            <option value="Andaman">Andaman</option>
                          </optgroup>
                          <optgroup label="International">
                            <option value="Maldives">Maldives</option>
                            <option value="Bali">Bali</option>
                            <option value="Switzerland">Switzerland</option>
                            <option value="Dubai">Dubai</option>
                            <option value="Thailand">Thailand</option>
                            <option value="Singapore">Singapore</option>
                            <option value="Japan">Japan</option>
                            <option value="Italy">Italy</option>
                          </optgroup>
                          <option value="Other">Other / Not decided</option>
                        </select>
                        {errors.destination && (
                          <span className="wn-trip__error">
                            {errors.destination}
                          </span>
                        )}
                      </div>

                      <div className="wn-trip__field">
                        <label htmlFor="trip-type">
                          Type of Trip
                        </label>
                        <select
                          id="trip-type"
                          className={inputClass("tripType")}
                          name="tripType"
                          value={formData.tripType}
                          onChange={updateField}
                        >
                          <option value="">Select trip type</option>
                          <option value="Family Holiday">
                            Family Holiday
                          </option>
                          <option value="Honeymoon">Honeymoon</option>
                          <option value="Adventure">Adventure</option>
                          <option value="Friends Trip">Friends Trip</option>
                          <option value="Solo Travel">Solo Travel</option>
                          <option value="Luxury Escape">Luxury Escape</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Travel dates */}
                  <div className="wn-trip__form-section">
                    <div className="wn-trip__form-section-title">
                      <CalendarDays size={16} />
                      Travel Details
                    </div>

                    <div className="wn-trip__fields">
                      <div className="wn-trip__field">
                        <label htmlFor="trip-departure">
                          Departure Date <span>*</span>
                        </label>
                        <input
                          id="trip-departure"
                          className={inputClass("departureDate")}
                          type="date"
                          name="departureDate"
                          min={new Date().toISOString().split("T")[0]}
                          value={formData.departureDate}
                          onChange={updateField}
                        />
                        {errors.departureDate && (
                          <span className="wn-trip__error">
                            {errors.departureDate}
                          </span>
                        )}
                      </div>

                      <div className="wn-trip__field">
                        <label htmlFor="trip-return">
                          Return Date
                        </label>
                        <input
                          id="trip-return"
                          className={inputClass("returnDate")}
                          type="date"
                          name="returnDate"
                          min={
                            formData.departureDate ||
                            new Date().toISOString().split("T")[0]
                          }
                          value={formData.returnDate}
                          onChange={updateField}
                        />
                        {errors.returnDate && (
                          <span className="wn-trip__error">
                            {errors.returnDate}
                          </span>
                        )}
                      </div>

                      <div className="wn-trip__field">
                        <label htmlFor="trip-travelers">
                          Number of Travelers <span>*</span>
                        </label>
                        <input
                          id="trip-travelers"
                          className={inputClass("travelers")}
                          type="number"
                          min="1"
                          max="100"
                          name="travelers"
                          value={formData.travelers}
                          onChange={updateField}
                        />
                        {errors.travelers && (
                          <span className="wn-trip__error">
                            {errors.travelers}
                          </span>
                        )}
                      </div>

                      <div className="wn-trip__field">
                        <label htmlFor="trip-budget">
                          Approximate Budget
                        </label>
                        <select
                          id="trip-budget"
                          className={inputClass("budget")}
                          name="budget"
                          value={formData.budget}
                          onChange={updateField}
                        >
                          <option value="">Select your budget</option>
                          <option value="Below ₹25,000">
                            Below ₹25,000
                          </option>
                          <option value="₹25,000 – ₹50,000">
                            ₹25,000 – ₹50,000
                          </option>
                          <option value="₹50,000 – ₹1,00,000">
                            ₹50,000 – ₹1,00,000
                          </option>
                          <option value="₹1,00,000 – ₹2,00,000">
                            ₹1,00,000 – ₹2,00,000
                          </option>
                          <option value="Above ₹2,00,000">
                            Above ₹2,00,000
                          </option>
                          <option value="Flexible">
                            Flexible / Not decided
                          </option>
                        </select>
                      </div>

                      <div className="wn-trip__field full">
                        <label htmlFor="trip-accommodation">
                          Accommodation Preference
                        </label>
                        <select
                          id="trip-accommodation"
                          className={inputClass("accommodation")}
                          name="accommodation"
                          value={formData.accommodation}
                          onChange={updateField}
                        >
                          <option value="">Choose preference</option>
                          <option value="Standard">Standard</option>
                          <option value="Premium">Premium</option>
                          <option value="Luxury">Luxury</option>
                          <option value="No preference">No preference</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="wn-trip__form-section">
                    <div className="wn-trip__form-section-title">
                      <Sparkles size={16} />
                      Tell Us More
                    </div>

                    <div className="wn-trip__field">
                      <label htmlFor="trip-message">
                        Your Preferences or Special Requests
                      </label>
                      <textarea
                        id="trip-message"
                        className={inputClass("message")}
                        name="message"
                        placeholder="Tell us about the experiences, places or activities you'd love to include..."
                        value={formData.message}
                        onChange={updateField}
                      />
                    </div>
                  </div>

                  {errors.submit && (
                    <p className="wn-trip__submit-error" role="alert">
                      {errors.submit}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="wn-trip__submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Travel Enquiry"}
                    <Send size={15} />
                  </button>

                  <p className="wn-trip__form-note">
                    Submitting this form sends your travel enquiry.
                    Your trip is not booked or confirmed at this stage.
                  </p>
                </form>
              </>
            )}
          </div>
        </section>
      </main>
    </>
  );
};

export default PlanYourTrip;
