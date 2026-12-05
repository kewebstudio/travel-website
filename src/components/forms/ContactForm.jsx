
import { useState } from "react";
import { Send, CheckCircle, LoaderCircle } from "lucide-react";

const ContactForm = ({
  onSubmit,
  destinations = [],
  title = "Let's Plan Your Journey",
  description = "Tell us a little about your travel plans. Our team will get in touch with you.",
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    travelDate: "",
    travelers: "2",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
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

    if (!formData.destination) {
      newErrors.destination = "Please select a destination.";
    }

    if (!formData.travelers || Number(formData.travelers) < 1) {
      newErrors.travelers = "Please enter the number of travellers.";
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
        form: "The enquiry service is not connected yet. Please try again later.",
      });
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      await onSubmit(formData);
      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        destination: "",
        travelDate: "",
        travelers: "2",
        message: "",
      });
    } catch (error) {
      setErrors({
        form: "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <style>{`
        .contact-form {
          width: 100%;
          padding: 38px;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          background: var(--white);
          box-shadow: var(--shadow-md);
        }

        .contact-form__header {
          margin-bottom: 30px;
        }

        .contact-form__title {
          margin-bottom: 12px;
          color: var(--navy);
          font-family: var(--font-heading);
          font-size: clamp(27px, 3vw, 36px);
          font-weight: 500;
          line-height: 1.25;
        }

        .contact-form__description {
          color: var(--text-muted);
          font-size: 14px;
          line-height: 1.8;
        }

        .contact-form__grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 21px;
        }

        .contact-form__field {
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-width: 0;
        }

        .contact-form__field--full {
          grid-column: 1 / -1;
        }

        .contact-form__label {
          color: var(--navy);
          font-size: 13px;
          font-weight: 600;
        }

        .contact-form__label span {
          color: #C65C52;
        }

        .contact-form__input,
        .contact-form__select,
        .contact-form__textarea {
          width: 100%;
          min-height: 49px;
          padding: 12px 14px;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          outline: none;
          background: #FFFEFC;
          color: var(--text-dark);
          font-size: 13px;
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }

        .contact-form__input:focus,
        .contact-form__select:focus,
        .contact-form__textarea:focus {
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(201, 164, 92, 0.12);
        }

        .contact-form__input::placeholder,
        .contact-form__textarea::placeholder {
          color: #9AA0A8;
        }

        .contact-form__select {
          cursor: pointer;
        }

        .contact-form__textarea {
          min-height: 125px;
          resize: vertical;
          line-height: 1.7;
        }

        .contact-form__error {
          color: #C65C52;
          font-size: 11px;
        }

        .contact-form__submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          min-height: 53px;
          margin-top: 25px;
          padding: 14px 24px;
          border: 1px solid var(--gold);
          border-radius: var(--radius-sm);
          background: var(--navy);
          color: var(--white);
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s ease, color 0.3s ease,
            transform 0.3s ease;
        }

        .contact-form__submit:hover:not(:disabled) {
          background: var(--gold);
          color: var(--navy);
          transform: translateY(-2px);
        }

        .contact-form__submit:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .contact-form__submit:focus-visible {
          outline: 2px solid var(--gold);
          outline-offset: 4px;
        }

        .contact-form__form-error {
          margin-top: 15px;
          color: #C65C52;
          font-size: 13px;
        }

        .contact-form__success {
          padding: 45px 20px;
          text-align: center;
        }

        .contact-form__success-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 64px;
          height: 64px;
          margin: 0 auto 20px;
          border-radius: 50%;
          background: var(--ivory);
          color: var(--gold);
        }

        .contact-form__success h3 {
          margin-bottom: 12px;
          color: var(--navy);
          font-family: var(--font-heading);
          font-size: 29px;
          font-weight: 500;
        }

        .contact-form__success p {
          font-size: 14px;
          line-height: 1.8;
        }

        @media (max-width: 600px) {
          .contact-form {
            padding: 25px 18px;
          }

          .contact-form__grid {
            grid-template-columns: 1fr;
            gap: 17px;
          }

          .contact-form__field--full {
            grid-column: auto;
          }

          .contact-form__header {
            margin-bottom: 24px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-form__input,
          .contact-form__select,
          .contact-form__textarea,
          .contact-form__submit {
            transition: none;
          }
        }
      `}</style>

      <div className="contact-form">
        {submitted ? (
          <div className="contact-form__success" role="status">
            <div className="contact-form__success-icon">
              <CheckCircle size={32} />
            </div>

            <h3>Thank You!</h3>

            <p>
              Your enquiry has been submitted successfully.
              We're looking forward to helping you plan your journey.
            </p>
          </div>
        ) : (
          <>
            <div className="contact-form__header">
              <h2 className="contact-form__title">{title}</h2>
              <p className="contact-form__description">
                {description}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="contact-form__grid">
                <div className="contact-form__field">
                  <label className="contact-form__label" htmlFor="contact-name">
                    Full Name <span>*</span>
                  </label>
                  <input
                    id="contact-name"
                    className="contact-form__input"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <span className="contact-form__error">{errors.name}</span>
                  )}
                </div>

                <div className="contact-form__field">
                  <label className="contact-form__label" htmlFor="contact-email">
                    Email Address <span>*</span>
                  </label>
                  <input
                    id="contact-email"
                    className="contact-form__input"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <span className="contact-form__error">{errors.email}</span>
                  )}
                </div>

                <div className="contact-form__field">
                  <label className="contact-form__label" htmlFor="contact-phone">
                    Phone Number <span>*</span>
                  </label>
                  <input
                    id="contact-phone"
                    className="contact-form__input"
                    type="tel"
                    name="phone"
                    placeholder="+91 98765 43210"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    aria-invalid={!!errors.phone}
                  />
                  {errors.phone && (
                    <span className="contact-form__error">{errors.phone}</span>
                  )}
                </div>

                <div className="contact-form__field">
                  <label className="contact-form__label" htmlFor="contact-destination">
                    Preferred Destination <span>*</span>
                  </label>
                  <select
                    id="contact-destination"
                    className="contact-form__select"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    aria-invalid={!!errors.destination}
                  >
                    <option value="">Select destination</option>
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
                  {errors.destination && (
                    <span className="contact-form__error">
                      {errors.destination}
                    </span>
                  )}
                </div>

                <div className="contact-form__field">
                  <label className="contact-form__label" htmlFor="contact-date">
                    Preferred Travel Date
                  </label>
                  <input
                    id="contact-date"
                    className="contact-form__input"
                    type="date"
                    name="travelDate"
                    min={new Date().toLocaleDateString("en-CA")}
                    value={formData.travelDate}
                    onChange={handleChange}
                  />
                </div>

                <div className="contact-form__field">
                  <label className="contact-form__label" htmlFor="contact-travelers">
                    Number of Travellers <span>*</span>
                  </label>
                  <input
                    id="contact-travelers"
                    className="contact-form__input"
                    type="number"
                    name="travelers"
                    min="1"
                    max="100"
                    value={formData.travelers}
                    onChange={handleChange}
                    aria-invalid={!!errors.travelers}
                  />
                  {errors.travelers && (
                    <span className="contact-form__error">
                      {errors.travelers}
                    </span>
                  )}
                </div>

                <div className="contact-form__field contact-form__field--full">
                  <label className="contact-form__label" htmlFor="contact-message">
                    Tell Us About Your Trip
                  </label>
                  <textarea
                    id="contact-message"
                    className="contact-form__textarea"
                    name="message"
                    placeholder="Share your travel preferences, budget, special requests or anything else..."
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {errors.form && (
                <p className="contact-form__form-error" role="alert">
                  {errors.form}
                </p>
              )}

              <button
                type="submit"
                className="contact-form__submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle size={18} className="contact-form__loader" />
                    Sending Enquiry...
                  </>
                ) : (
                  <>
                    Send Enquiry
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

export default ContactForm;
