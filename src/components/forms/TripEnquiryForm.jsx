
import { useState } from "react";
import { Send, CheckCircle, LoaderCircle, Plane } from "lucide-react";

const TripEnquiryForm = ({
  onSubmit,
  destinations = [],
  title = "Plan Your Perfect Getaway",
  description = "Share your travel preferences and let us create a journey that suits you.",
}) => {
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

  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const today = new Date().toLocaleDateString("en-CA");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
      form: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your full name.";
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
    } else if (!/^[+]?[\d\s()-]{7,20}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (!formData.departureCity.trim()) {
      newErrors.departureCity = "Please enter your departure city.";
    }

    if (!formData.destination) {
      newErrors.destination = "Please select your destination.";
    }

    if (!formData.departureDate) {
      newErrors.departureDate = "Please select a departure date.";
    }

    if (
      formData.departureDate &&
      formData.departureDate < today
    ) {
      newErrors.departureDate = "Departure date cannot be in the past.";
    }

    if (
      formData.returnDate &&
      formData.departureDate &&
      formData.returnDate < formData.departureDate
    ) {
      newErrors.returnDate = "Return date must be after departure.";
    }

    if (
      !formData.travelers ||
      Number(formData.travelers) < 1 ||
      Number(formData.travelers) > 100
    ) {
      newErrors.travelers = "Enter between 1 and 100 travellers.";
    }

    if (!formData.tripType) {
      newErrors.tripType = "Please select your holiday type.";
    }

    return newErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!onSubmit) {
      setErrors({
        form: "The enquiry service is not connected yet.",
      });
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      await onSubmit(formData);
      setSubmitted(true);
      setFormData(initialForm);
    } catch {
      setErrors({
        form: "Unable to submit your enquiry. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldError = (name) =>
    errors[name] ? (
      <span className="trip-enquiry__error" role="alert">
        {errors[name]}
      </span>
    ) : null;

  return (
    <>
      <style>{`
        .trip-enquiry {
          width: 100%;
          padding: 40px;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          background: var(--white);
          box-shadow: var(--shadow-md);
        }

        .trip-enquiry__header {
          margin-bottom: 32px;
        }

        .trip-enquiry__eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 13px;
          color: var(--gold);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .trip-enquiry__title {
          margin-bottom: 12px;
          color: var(--navy);
          font-family: var(--font-heading);
          font-size: clamp(28px, 4vw, 38px);
          font-weight: 500;
          line-height: 1.2;
        }

        .trip-enquiry__description {
          max-width: 580px;
          color: var(--text-muted);
          font-size: 14px;
          line-height: 1.8;
        }

        .trip-enquiry__section {
          margin-bottom: 30px;
        }

        .trip-enquiry__section-title {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
          color: var(--navy);
          font-family: var(--font-heading);
          font-size: 21px;
          font-weight: 500;
        }

        .trip-enquiry__section-number {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: var(--ivory);
          color: var(--gold);
          font-family: var(--font-body);
          font-size: 12px;
          font-weight: 700;
        }

        .trip-enquiry__grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
        }

        .trip-enquiry__field {
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-width: 0;
        }

        .trip-enquiry__field--full {
          grid-column: 1 / -1;
        }

        .trip-enquiry__label {
          color: var(--navy);
          font-size: 13px;
          font-weight: 600;
        }

        .trip-enquiry__required {
          color: #C65C52;
        }

        .trip-enquiry__input,
        .trip-enquiry__select,
        .trip-enquiry__textarea {
          width: 100%;
          min-height: 49px;
          padding: 12px 14px;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          outline: none;
          background: #FFFEFC;
          color: var(--text-dark);
          font-size: 13px;
          transition: border-color 0.25s ease,
            box-shadow 0.25s ease;
        }

        .trip-enquiry__input:focus,
        .trip-enquiry__select:focus,
        .trip-enquiry__textarea:focus {
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(201, 164, 92, 0.12);
        }

        .trip-enquiry__input::placeholder,
        .trip-enquiry__textarea::placeholder {
          color: #9AA0A8;
        }

        .trip-enquiry__select {
          cursor: pointer;
        }

        .trip-enquiry__textarea {
          min-height: 120px;
          resize: vertical;
          line-height: 1.7;
        }

        .trip-enquiry__error {
          color: #C65C52;
          font-size: 11px;
        }

        .trip-enquiry__divider {
          height: 1px;
          margin: 30px 0;
          border: 0;
          background: var(--border-color);
        }

        .trip-enquiry__submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          min-height: 54px;
          margin-top: 10px;
          padding: 14px 24px;
          border: 1px solid var(--gold);
          border-radius: var(--radius-sm);
          background: var(--navy);
          color: var(--white);
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s ease,
            color 0.3s ease, transform 0.3s ease;
        }

        .trip-enquiry__submit:hover:not(:disabled) {
          transform: translateY(-2px);
          background: var(--gold);
          color: var(--navy);
        }

        .trip-enquiry__submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .trip-enquiry__submit:focus-visible {
          outline: 2px solid var(--gold);
          outline-offset: 4px;
        }

        .trip-enquiry__form-error {
          margin: 12px 0;
          color: #C65C52;
          font-size: 13px;
        }

        .trip-enquiry__success {
          padding: 55px 20px;
          text-align: center;
        }

        .trip-enquiry__success-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 68px;
          height: 68px;
          margin: 0 auto 22px;
          border-radius: 50%;
          background: var(--ivory);
          color: var(--gold);
        }

        .trip-enquiry__success h3 {
          margin-bottom: 12px;
          color: var(--navy);
          font-family: var(--font-heading);
          font-size: 30px;
          font-weight: 500;
        }

        .trip-enquiry__success p {
          max-width: 450px;
          margin: 0 auto;
          font-size: 14px;
          line-height: 1.8;
        }

        @media (max-width: 650px) {
          .trip-enquiry {
            padding: 25px 18px;
          }

          .trip-enquiry__grid {
            grid-template-columns: 1fr;
            gap: 17px;
          }

          .trip-enquiry__field--full {
            grid-column: auto;
          }

          .trip-enquiry__header {
            margin-bottom: 25px;
          }

          .trip-enquiry__section-title {
            font-size: 19px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .trip-enquiry__input,
          .trip-enquiry__select,
          .trip-enquiry__textarea,
          .trip-enquiry__submit {
            transition: none;
          }
        }
      `}</style>

      <div className="trip-enquiry">
        {submitted ? (
          <div className="trip-enquiry__success" role="status">
            <div className="trip-enquiry__success-icon">
              <CheckCircle size={34} />
            </div>

            <h3>Your Journey Starts Here!</h3>

            <p>
              Thank you for sharing your travel plans.
              Your enquiry has been submitted successfully.
              We look forward to helping you plan your getaway.
            </p>
          </div>
        ) : (
          <>
            <div className="trip-enquiry__header">
              <span className="trip-enquiry__eyebrow">
                <Plane size={15} />
                Your Next Adventure
              </span>

              <h2 className="trip-enquiry__title">{title}</h2>

              <p className="trip-enquiry__description">
                {description}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <section className="trip-enquiry__section">
                <h3 className="trip-enquiry__section-title">
                  <span className="trip-enquiry__section-number">01</span>
                  Your Details
                </h3>

                <div className="trip-enquiry__grid">
                  <div className="trip-enquiry__field">
                    <label className="trip-enquiry__label" htmlFor="trip-name">
                      Full Name <span className="trip-enquiry__required">*</span>
                    </label>
                    <input
                      id="trip-name"
                      className="trip-enquiry__input"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={!!errors.name}
                    />
                    {fieldError("name")}
                  </div>

                  <div className="trip-enquiry__field">
                    <label className="trip-enquiry__label" htmlFor="trip-email">
                      Email Address <span className="trip-enquiry__required">*</span>
                    </label>
                    <input
                      id="trip-email"
                      className="trip-enquiry__input"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={!!errors.email}
                    />
                    {fieldError("email")}
                  </div>

                  <div className="trip-enquiry__field">
                    <label className="trip-enquiry__label" htmlFor="trip-phone">
                      Phone Number <span className="trip-enquiry__required">*</span>
                    </label>
                    <input
                      id="trip-phone"
                      className="trip-enquiry__input"
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      aria-invalid={!!errors.phone}
                    />
                    {fieldError("phone")}
                  </div>

                  <div className="trip-enquiry__field">
                    <label className="trip-enquiry__label" htmlFor="trip-city">
                      Departure City <span className="trip-enquiry__required">*</span>
                    </label>
                    <input
                      id="trip-city"
                      className="trip-enquiry__input"
                      name="departureCity"
                      type="text"
                      placeholder="Where will you travel from?"
                      value={formData.departureCity}
                      onChange={handleChange}
                      aria-invalid={!!errors.departureCity}
                    />
                    {fieldError("departureCity")}
                  </div>
                </div>
              </section>

              <hr className="trip-enquiry__divider" />

              <section className="trip-enquiry__section">
                <h3 className="trip-enquiry__section-title">
                  <span className="trip-enquiry__section-number">02</span>
                  Your Travel Plans
                </h3>

                <div className="trip-enquiry__grid">
                  <div className="trip-enquiry__field">
                    <label className="trip-enquiry__label" htmlFor="trip-destination">
                      Preferred Destination <span className="trip-enquiry__required">*</span>
                    </label>
                    <select
                      id="trip-destination"
                      className="trip-enquiry__select"
                      name="destination"
                      value={formData.destination}
                      onChange={handleChange}
                      aria-invalid={!!errors.destination}
                    >
                      <option value="">Choose destination</option>
                      {destinations.map((destination) => {
                        const name =
                          typeof destination === "string"
                            ? destination
                            : destination.name;

                        return (
                          <option key={name} value={name}>
                            {name}
                          </option>
                        );
                      })}
                    </select>
                    {fieldError("destination")}
                  </div>

                  <div className="trip-enquiry__field">
                    <label className="trip-enquiry__label" htmlFor="trip-type">
                      Holiday Type <span className="trip-enquiry__required">*</span>
                    </label>
                    <select
                      id="trip-type"
                      className="trip-enquiry__select"
                      name="tripType"
                      value={formData.tripType}
                      onChange={handleChange}
                      aria-invalid={!!errors.tripType}
                    >
                      <option value="">Select holiday type</option>
                      <option value="Family Holiday">Family Holiday</option>
                      <option value="Honeymoon">Honeymoon</option>
                      <option value="Romantic Getaway">Romantic Getaway</option>
                      <option value="Adventure Trip">Adventure Trip</option>
                      <option value="Friends Group">Friends Group</option>
                      <option value="Solo Travel">Solo Travel</option>
                      <option value="Luxury Holiday">Luxury Holiday</option>
                      <option value="Other">Other</option>
                    </select>
                    {fieldError("tripType")}
                  </div>

                  <div className="trip-enquiry__field">
                    <label className="trip-enquiry__label" htmlFor="trip-departure">
                      Departure Date <span className="trip-enquiry__required">*</span>
                    </label>
                    <input
                      id="trip-departure"
                      className="trip-enquiry__input"
                      name="departureDate"
                      type="date"
                      min={today}
                      value={formData.departureDate}
                      onChange={handleChange}
                      aria-invalid={!!errors.departureDate}
                    />
                    {fieldError("departureDate")}
                  </div>

                  <div className="trip-enquiry__field">
                    <label className="trip-enquiry__label" htmlFor="trip-return">
                      Return Date
                    </label>
                    <input
                      id="trip-return"
                      className="trip-enquiry__input"
                      name="returnDate"
                      type="date"
                      min={formData.departureDate || today}
                      value={formData.returnDate}
                      onChange={handleChange}
                      aria-invalid={!!errors.returnDate}
                    />
                    {fieldError("returnDate")}
                  </div>

                  <div className="trip-enquiry__field">
                    <label className="trip-enquiry__label" htmlFor="trip-travelers">
                      Number of Travellers <span className="trip-enquiry__required">*</span>
                    </label>
                    <input
                      id="trip-travelers"
                      className="trip-enquiry__input"
                      name="travelers"
                      type="number"
                      min="1"
                      max="100"
                      value={formData.travelers}
                      onChange={handleChange}
                      aria-invalid={!!errors.travelers}
                    />
                    {fieldError("travelers")}
                  </div>

                  <div className="trip-enquiry__field">
                    <label className="trip-enquiry__label" htmlFor="trip-budget">
                      Approximate Budget (per person)
                    </label>
                    <select
                      id="trip-budget"
                      className="trip-enquiry__select"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                    >
                      <option value="">Select your budget</option>
                      <option value="Below ₹15,000">Below ₹15,000</option>
                      <option value="₹15,000 – ₹30,000">₹15,000 – ₹30,000</option>
                      <option value="₹30,000 – ₹50,000">₹30,000 – ₹50,000</option>
                      <option value="₹50,000 – ₹1,00,000">₹50,000 – ₹1,00,000</option>
                      <option value="Above ₹1,00,000">Above ₹1,00,000</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>

                  <div className="trip-enquiry__field trip-enquiry__field--full">
                    <label className="trip-enquiry__label" htmlFor="trip-accommodation">
                      Accommodation Preference
                    </label>
                    <select
                      id="trip-accommodation"
                      className="trip-enquiry__select"
                      name="accommodation"
                      value={formData.accommodation}
                      onChange={handleChange}
                    >
                      <option value="">Select accommodation preference</option>
                      <option value="Standard Hotel">Standard Hotel</option>
                      <option value="Premium Hotel">Premium Hotel</option>
                      <option value="Luxury Resort">Luxury Resort</option>
                      <option value="Villa or Private Stay">Villa or Private Stay</option>
                      <option value="No Preference">No Preference</option>
                    </select>
                  </div>
                </div>
              </section>

              <hr className="trip-enquiry__divider" />

              <section className="trip-enquiry__section">
                <h3 className="trip-enquiry__section-title">
                  <span className="trip-enquiry__section-number">03</span>
                  Additional Requirements
                </h3>

                <div className="trip-enquiry__field">
                  <label className="trip-enquiry__label" htmlFor="trip-message">
                    Tell Us More About Your Trip
                  </label>
                  <textarea
                    id="trip-message"
                    className="trip-enquiry__textarea"
                    name="message"
                    placeholder="Share your interests, activities, special requests or anything you'd like us to consider..."
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>
              </section>

              {errors.form && (
                <p className="trip-enquiry__form-error" role="alert">
                  {errors.form}
                </p>
              )}

              <button
                type="submit"
                className="trip-enquiry__submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle size={18} />
                    Submitting Your Enquiry...
                  </>
                ) : (
                  <>
                    Submit Trip Enquiry
                    <Send size={17} />
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </>
  );
};

export default TripEnquiryForm;
