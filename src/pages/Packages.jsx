
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  MapPin,
  Clock3,
  Sparkles,
  X,
  Compass,
  Plane,
  Users,
  CalendarDays,
  Mail,
  Phone,
  User,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

import { packages } from "../data/packages";

const categories = ["All", "Domestic", "International"];

const getPackageTitle = (item) =>
  item.title || item.name || item.destination || "Travel Package";

const getPackageDestination = (item) =>
  item.destination || item.title || item.name || "Your destination";

const getPackageImage = (item) =>
  item.image || item.coverImage || "/images/desktop-hero.webp";

const getPackageHighlights = (item) =>
  Array.isArray(item.highlights) ? item.highlights : [];

const Packages = () => {
  const prefersReducedMotion = useReducedMotion();

  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    travelDate: "",
    travelers: "2",
    message: "",
  });

  const filteredPackages = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return packages.filter((item) => {
      const searchableContent = [
        item.title,
        item.name,
        item.destination,
        item.description,
        item.category,
        ...(Array.isArray(item.highlights) ? item.highlights : []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !search || searchableContent.includes(search);

      const matchesCategory =
        activeCategory === "All" ||
        String(item.category || "").toLowerCase() ===
          activeCategory.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  const clearFilters = () => {
    setSearchTerm("");
    setActiveCategory("All");
  };

  const openEnquiry = (item = null) => {
    setSelectedPackage(item);
    setFormSubmitted(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      travelDate: "",
      travelers: "2",
      message: "",
    });
  };

  const closeEnquiry = () => {
    setSelectedPackage(null);
    setFormSubmitted(false);
  };

  useEffect(() => {
    if (!selectedPackage) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeEnquiry();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPackage]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Connect this handler to your enquiry backend or email service
    // when that integration is ready.
    setFormSubmitted(true);
  };

  const reveal = {
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
      },
    },
  };

  return (
    <>
      <style>{`
        .wn-packages {
          width: 100%;
          overflow: hidden;
          background: #F7F5F0;
          color: #182533;
        }

        .wn-packages *,
        .wn-enquiry-modal * {
          box-sizing: border-box;
        }

        /* HERO */

        .wn-packages__hero {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: min(690px, calc(100svh - 90px));
          padding: 90px 24px;
          overflow: hidden;
          isolation: isolate;
          background: #0B1F33;
          color: #FFFFFF;
          text-align: center;
        }

        .wn-packages__hero-image {
          position: absolute;
          inset: -3%;
          z-index: -3;
          background-image: url("/images/desktop-hero.webp");
          background-position: center 48%;
          background-size: cover;
          animation: wnPackagesDrift 26s ease-in-out infinite alternate;
        }

        .wn-packages__hero::before {
          position: absolute;
          inset: 0;
          z-index: -2;
          content: "";
          background:
            linear-gradient(
              90deg,
              rgba(5,20,34,0.82),
              rgba(5,20,34,0.48),
              rgba(5,20,34,0.72)
            ),
            linear-gradient(
              0deg,
              rgba(5,20,34,0.4),
              transparent 65%
            );
        }

        .wn-packages__hero::after {
          position: absolute;
          inset: 0;
          z-index: -1;
          content: "";
          pointer-events: none;
          background: radial-gradient(
            circle at 50% 40%,
            rgba(229,204,145,0.14),
            transparent 46%
          );
        }

        @keyframes wnPackagesDrift {
          from { transform: scale(1.03); }
          to { transform: scale(1.11) translate3d(-0.5%, -0.5%, 0); }
        }

        .wn-packages__hero-content {
          width: 100%;
          max-width: 780px;
          margin: 0 auto;
        }

        .wn-packages__eyebrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          margin-bottom: 20px;
          color: #E5CC91;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 2.8px;
        }

        .wn-packages__hero h1 {
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(48px, 6.5vw, 76px);
          font-weight: 500;
          line-height: 1.12;
          letter-spacing: -1px;
        }

        .wn-packages__hero h1 span {
          display: block;
          color: #E5CC91;
          font-style: italic;
          font-weight: 400;
        }

        .wn-packages__hero p {
          max-width: 540px;
          margin: 21px auto 0;
          color: rgba(255,255,255,0.83);
          font-size: 13px;
          line-height: 1.95;
        }

        .wn-packages__hero-decoration {
          position: absolute;
          right: 8%;
          bottom: 10%;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 68px;
          height: 68px;
          border: 1px solid rgba(229,204,145,0.55);
          border-radius: 50%;
          color: #E5CC91;
          animation: wnPackagesFloat 7s ease-in-out infinite;
        }

        .wn-packages__hero-decoration::before {
          position: absolute;
          inset: 7px;
          border: 1px dashed rgba(229,204,145,0.45);
          border-radius: 50%;
          content: "";
          animation: wnPackagesRotate 24s linear infinite;
        }

        @keyframes wnPackagesFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }

        @keyframes wnPackagesRotate {
          to { transform: rotate(360deg); }
        }

        /* INTRO */

        .wn-packages__intro {
          max-width: 1000px;
          margin: 0 auto;
          padding: 68px 24px 48px;
          text-align: center;
        }

        .wn-packages__section-label {
          color: #A27B37;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2.6px;
        }

        .wn-packages__intro h2 {
          margin: 13px 0 11px;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(30px, 4vw, 43px);
          font-weight: 500;
          line-height: 1.25;
        }

        .wn-packages__intro p {
          max-width: 650px;
          margin: 0 auto;
          color: #6B7280;
          font-size: 12px;
          line-height: 1.95;
        }

        /* TOOLBAR */

        .wn-packages__toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
          max-width: 1240px;
          margin: 0 auto;
          padding: 20px 28px;
          border-top: 1px solid rgba(11,31,51,0.1);
          border-bottom: 1px solid rgba(11,31,51,0.1);
        }

        .wn-packages__filters {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .wn-packages__filter {
          min-height: 37px;
          padding: 0 17px;
          border: 1px solid #DEDCD5;
          border-radius: 30px;
          background: transparent;
          color: #53606B;
          font-family: inherit;
          font-size: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .wn-packages__filter:hover,
        .wn-packages__filter.active {
          border-color: #0B1F33;
          background: #0B1F33;
          color: #FFFFFF;
        }

        .wn-packages__search {
          display: flex;
          align-items: center;
          gap: 9px;
          width: 245px;
          height: 39px;
          padding: 0 13px;
          border: 1px solid #DEDCD5;
          border-radius: 30px;
          background: #FFFFFF;
          color: #A27B37;
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }

        .wn-packages__search:focus-within {
          border-color: #C9A45C;
          box-shadow: 0 0 0 3px rgba(201,164,92,0.11);
        }

        .wn-packages__search input {
          width: 100%;
          min-width: 0;
          border: 0;
          outline: none;
          background: transparent;
          color: #182533;
          font-family: inherit;
          font-size: 10px;
        }

        .wn-packages__search input::placeholder {
          color: #9299A0;
        }

        .wn-packages__search button {
          display: flex;
          padding: 0;
          border: 0;
          background: transparent;
          color: #7A8289;
          cursor: pointer;
        }

        /* LISTING */

        .wn-packages__listing {
          max-width: 1300px;
          margin: 0 auto;
          padding: 34px 28px 85px;
        }

        .wn-packages__result-line {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 24px;
          color: #727B83;
          font-size: 11px;
        }

        .wn-packages__result-line strong {
          color: #0B1F33;
        }

        .wn-packages__clear {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 6px;
          border: 0;
          background: transparent;
          color: #98743A;
          font-family: inherit;
          font-size: 10px;
          cursor: pointer;
        }

        .wn-packages__grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        /* PACKAGE CARD */

        .wn-package-card {
          display: flex;
          flex-direction: column;
          min-width: 0;
          overflow: hidden;
          border: 1px solid rgba(11,31,51,0.08);
          background: #FFFFFF;
          box-shadow: 0 5px 22px rgba(11,31,51,0.035);
          transition:
            transform 0.4s cubic-bezier(0.2,0.7,0.2,1),
            box-shadow 0.4s ease;
        }

        .wn-package-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 20px 45px rgba(11,31,51,0.12);
        }

        .wn-package-card__image {
          position: relative;
          height: 245px;
          overflow: hidden;
          background: #E7E5DF;
        }

        .wn-package-card__image::after {
          position: absolute;
          inset: 35% 0 0;
          content: "";
          pointer-events: none;
          background: linear-gradient(
            0deg,
            rgba(5,20,34,0.48),
            transparent
          );
        }

        .wn-package-card__image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.9s cubic-bezier(0.2,0.7,0.2,1);
        }

        .wn-package-card:hover .wn-package-card__image img {
          transform: scale(1.08);
        }

        .wn-package-card__category {
          position: absolute;
          top: 15px;
          left: 15px;
          z-index: 1;
          padding: 8px 12px;
          background: rgba(11,31,51,0.91);
          color: #E5CC91;
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .wn-package-card__body {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 22px 21px 20px;
        }

        .wn-package-card__location {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 9px;
          color: #A27B37;
          font-size: 10px;
          font-weight: 600;
        }

        .wn-package-card__title {
          margin: 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 24px;
          font-weight: 500;
          line-height: 1.3;
        }

        .wn-package-card__description {
          display: -webkit-box;
          overflow: hidden;
          margin: 11px 0 0;
          color: #6B7280;
          font-size: 11px;
          line-height: 1.85;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
        }

        .wn-package-card__duration {
          display: flex;
          align-items: center;
          gap: 7px;
          margin-top: 12px;
          color: #777F86;
          font-size: 10px;
        }

        .wn-package-card__divider {
          height: 1px;
          margin: 18px 0;
          background: #ECEAE5;
        }

        .wn-package-card__highlights {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          min-height: 30px;
        }

        .wn-package-card__highlight {
          padding: 7px 9px;
          border: 1px solid #EAE6DC;
          background: #FAF9F6;
          color: #65707A;
          font-size: 9px;
        }

        .wn-package-card__footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-top: auto;
          padding-top: 21px;
        }

        .wn-package-card__price-label {
          display: block;
          margin-bottom: 4px;
          color: #8B9298;
          font-size: 9px;
          letter-spacing: 0.5px;
        }

        .wn-package-card__price {
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 17px;
          font-weight: 600;
        }

        .wn-package-card__enquire {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 39px;
          padding: 0 13px;
          border: 1px solid #C9A45C;
          background: #C9A45C;
          color: #0B1F33;
          font-family: inherit;
          font-size: 10px;
          font-weight: 700;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.25s ease;
        }

        .wn-package-card__enquire:hover {
          border-color: #0B1F33;
          background: #0B1F33;
          color: #FFFFFF;
          transform: translateY(-2px);
        }

        /* EMPTY STATE */

        .wn-packages__empty {
          padding: 65px 20px;
          border: 1px solid #E8E5DD;
          background: #FFFFFF;
          text-align: center;
        }

        .wn-packages__empty-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 55px;
          height: 55px;
          margin: 0 auto 16px;
          border-radius: 50%;
          background: #F4EFE3;
          color: #A27B37;
        }

        .wn-packages__empty h3 {
          margin: 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 24px;
          font-weight: 500;
        }

        .wn-packages__empty p {
          margin: 9px 0 17px;
          color: #727B83;
          font-size: 11px;
        }

        /* BOTTOM ENQUIRY */

        .wn-packages__cta {
          position: relative;
          overflow: hidden;
          padding: 75px 22px;
          background: #0B1F33;
          color: #FFFFFF;
          text-align: center;
          isolation: isolate;
        }

        .wn-packages__cta::before,
        .wn-packages__cta::after {
          position: absolute;
          z-index: -1;
          width: 340px;
          height: 340px;
          border: 1px solid rgba(201,164,92,0.13);
          border-radius: 50%;
          content: "";
        }

        .wn-packages__cta::before {
          top: -240px;
          left: -120px;
        }

        .wn-packages__cta::after {
          right: -120px;
          bottom: -250px;
        }

        .wn-packages__cta h2 {
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(30px, 4vw, 45px);
          font-weight: 500;
        }

        .wn-packages__cta h2 span {
          color: #E5CC91;
          font-style: italic;
        }

        .wn-packages__cta p {
          max-width: 540px;
          margin: 14px auto 0;
          color: rgba(255,255,255,0.73);
          font-size: 12px;
          line-height: 1.9;
        }

        .wn-packages__cta-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 47px;
          margin-top: 27px;
          padding: 0 23px;
          border: 1px solid #C9A45C;
          background: #C9A45C;
          color: #0B1F33;
          font-family: inherit;
          font-size: 10px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .wn-packages__cta-button:hover {
          transform: translateY(-3px);
          background: transparent;
          color: #E5CC91;
        }

        /* ---------------------------------------
           ENQUIRY MODAL
        --------------------------------------- */

        .wn-enquiry-modal {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 22px;
          overflow-y: auto;
          background: rgba(5,16,27,0.76);
          backdrop-filter: blur(9px);
          -webkit-backdrop-filter: blur(9px);
        }

        .wn-enquiry-modal__panel {
          position: relative;
          display: grid;
          grid-template-columns: 0.82fr 1.18fr;
          width: 100%;
          max-width: 900px;
          max-height: min(760px, calc(100svh - 44px));
          overflow: hidden;
          background: #FFFFFF;
          box-shadow: 0 30px 100px rgba(0,0,0,0.3);
        }

        .wn-enquiry-modal__visual {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          min-height: 570px;
          padding: 34px;
          overflow: hidden;
          background: #0B1F33;
          color: #FFFFFF;
          isolation: isolate;
        }

        .wn-enquiry-modal__visual img {
          position: absolute;
          inset: 0;
          z-index: -2;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .wn-enquiry-modal__visual::after {
          position: absolute;
          inset: 0;
          z-index: -1;
          content: "";
          background: linear-gradient(
            0deg,
            rgba(5,19,32,0.95),
            rgba(5,19,32,0.12) 90%
          );
        }

        .wn-enquiry-modal__visual-label {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 13px;
          color: #E5CC91;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .wn-enquiry-modal__visual h3 {
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 34px;
          font-weight: 500;
          line-height: 1.2;
        }

        .wn-enquiry-modal__visual p {
          margin: 12px 0 0;
          color: rgba(255,255,255,0.8);
          font-size: 11px;
          line-height: 1.8;
        }

        .wn-enquiry-modal__form-side {
          position: relative;
          padding: 35px 36px;
          overflow-y: auto;
          overscroll-behavior: contain;
        }

        .wn-enquiry-modal__close {
          position: absolute;
          top: 17px;
          right: 17px;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border: 1px solid #E8E5DD;
          border-radius: 50%;
          background: #FFFFFF;
          color: #0B1F33;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .wn-enquiry-modal__close:hover {
          transform: rotate(90deg);
          border-color: #C9A45C;
          background: #F7F5F0;
        }

        .wn-enquiry-modal__eyebrow {
          margin: 3px 0 9px;
          color: #A27B37;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .wn-enquiry-modal__heading {
          max-width: 400px;
          margin: 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 32px;
          font-weight: 500;
          line-height: 1.2;
        }

        .wn-enquiry-modal__intro {
          margin: 10px 0 20px;
          color: #707982;
          font-size: 11px;
          line-height: 1.8;
        }

        .wn-enquiry-modal__selected {
          display: flex;
          align-items: center;
          gap: 11px;
          margin-bottom: 20px;
          padding: 11px;
          border: 1px solid #EAE6DC;
          background: #FAF9F6;
        }

        .wn-enquiry-modal__selected img {
          width: 58px;
          height: 52px;
          flex-shrink: 0;
          object-fit: cover;
        }

        .wn-enquiry-modal__selected-label {
          display: block;
          margin-bottom: 4px;
          color: #A27B37;
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 1.3px;
        }

        .wn-enquiry-modal__selected strong {
          display: block;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 17px;
          font-weight: 500;
        }

        .wn-enquiry-modal__fields {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px 12px;
        }

        .wn-enquiry-modal__field {
          display: flex;
          flex-direction: column;
          gap: 7px;
          min-width: 0;
        }

        .wn-enquiry-modal__field--full {
          grid-column: 1 / -1;
        }

        .wn-enquiry-modal__field label {
          color: #354454;
          font-size: 10px;
          font-weight: 600;
        }

        .wn-enquiry-modal__field input,
        .wn-enquiry-modal__field select,
        .wn-enquiry-modal__field textarea {
          width: 100%;
          min-height: 42px;
          padding: 10px 11px;
          border: 1px solid #E3E2DE;
          border-radius: 0;
          outline: none;
          background: #FFFFFF;
          color: #182533;
          font-family: inherit;
          font-size: 11px;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .wn-enquiry-modal__field textarea {
          min-height: 78px;
          resize: vertical;
        }

        .wn-enquiry-modal__field input:focus,
        .wn-enquiry-modal__field select:focus,
        .wn-enquiry-modal__field textarea:focus {
          border-color: #C9A45C;
          box-shadow: 0 0 0 3px rgba(201,164,92,0.1);
        }

        .wn-enquiry-modal__submit {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          width: 100%;
          min-height: 46px;
          margin-top: 19px;
          border: 1px solid #0B1F33;
          background: #0B1F33;
          color: #FFFFFF;
          font-family: inherit;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .wn-enquiry-modal__submit:hover {
          border-color: #C9A45C;
          background: #C9A45C;
          color: #0B1F33;
        }

        .wn-enquiry-modal__success {
          display: flex;
          min-height: 440px;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 20px 5px;
          text-align: center;
        }

        .wn-enquiry-modal__success-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 65px;
          height: 65px;
          margin-bottom: 20px;
          border: 1px solid rgba(201,164,92,0.6);
          border-radius: 50%;
          background: #F7F5F0;
          color: #A27B37;
        }

        .wn-enquiry-modal__success h3 {
          margin: 0;
          color: #0B1F33;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 29px;
          font-weight: 500;
        }

        .wn-enquiry-modal__success p {
          max-width: 340px;
          margin: 12px 0 20px;
          color: #707982;
          font-size: 11px;
          line-height: 1.8;
        }

        .wn-enquiry-modal__success button {
          min-height: 42px;
          padding: 0 20px;
          border: 0;
          background: #0B1F33;
          color: #FFFFFF;
          font-family: inherit;
          font-size: 10px;
          font-weight: 700;
          cursor: pointer;
        }

        /* RESPONSIVE */

        @media (max-width: 950px) {
          .wn-packages__grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 19px;
          }

          .wn-enquiry-modal__panel {
            max-width: 760px;
            grid-template-columns: 0.72fr 1.28fr;
          }

          .wn-enquiry-modal__visual {
            padding: 25px;
          }

          .wn-enquiry-modal__form-side {
            padding: 30px 25px;
          }
        }

        @media (max-width: 650px) {
          .wn-packages__hero {
            min-height: min(650px, calc(100svh - 75px));
            padding: 70px 20px;
          }

          .wn-packages__hero-image {
            background-image: url("/images/mobile-hero.webp");
            background-position: center;
          }

          .wn-packages__hero h1 {
            font-size: clamp(40px, 10vw, 52px);
          }

          .wn-packages__hero p {
            max-width: 360px;
            margin-top: 15px;
            font-size: 11px;
          }

          .wn-packages__eyebrow {
            font-size: 8px;
            letter-spacing: 2px;
          }

          .wn-packages__hero-decoration {
            right: 19px;
            bottom: 18px;
            width: 45px;
            height: 45px;
          }

          .wn-packages__intro {
            padding: 44px 20px 30px;
          }

          .wn-packages__intro h2 {
            font-size: 30px;
          }

          .wn-packages__intro p {
            font-size: 11px;
          }

          .wn-packages__toolbar {
            align-items: stretch;
            flex-direction: column;
            gap: 13px;
            padding: 17px 20px;
          }

          .wn-packages__filters {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 6px;
          }

          .wn-packages__filter {
            min-height: 36px;
            padding: 0 5px;
            font-size: 9px;
          }

          .wn-packages__search {
            width: 100%;
          }

          .wn-packages__listing {
            padding: 25px 17px 53px;
          }

          .wn-packages__grid {
            grid-template-columns: 1fr;
            gap: 19px;
          }

          .wn-package-card__image {
            height: 235px;
          }

          .wn-package-card__body {
            padding: 19px;
          }

          .wn-package-card__title {
            font-size: 23px;
          }

          .wn-packages__cta {
            padding: 53px 20px;
          }

          .wn-packages__cta h2 {
            font-size: 31px;
          }

          .wn-enquiry-modal {
            align-items: flex-end;
            padding: 0;
          }

          .wn-enquiry-modal__panel {
            display: block;
            width: 100%;
            max-width: none;
            max-height: 92svh;
            overflow-y: auto;
            animation: wnEnquiryMobileIn 0.35s ease both;
          }

          @keyframes wnEnquiryMobileIn {
            from { opacity: 0; transform: translateY(35px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .wn-enquiry-modal__visual {
            min-height: 155px;
            padding: 22px 24px;
          }

          .wn-enquiry-modal__visual h3 {
            max-width: 300px;
            font-size: 26px;
          }

          .wn-enquiry-modal__visual p {
            max-width: 320px;
            margin-top: 7px;
            font-size: 10px;
          }

          .wn-enquiry-modal__form-side {
            padding: 25px 21px 28px;
            overflow: visible;
          }

          .wn-enquiry-modal__heading {
            font-size: 29px;
          }

          .wn-enquiry-modal__intro {
            margin-bottom: 16px;
          }

          .wn-enquiry-modal__fields {
            gap: 12px 10px;
          }

          .wn-enquiry-modal__field input,
          .wn-enquiry-modal__field select {
            min-height: 41px;
          }

          .wn-enquiry-modal__success {
            min-height: 320px;
          }
        }

        @media (max-width: 370px) {
          .wn-packages__listing {
            padding-right: 14px;
            padding-left: 14px;
          }

          .wn-package-card__footer {
            align-items: flex-start;
            flex-direction: column;
          }

          .wn-package-card__enquire {
            width: 100%;
          }

          .wn-enquiry-modal__fields {
            grid-template-columns: 1fr;
          }

          .wn-enquiry-modal__field--full {
            grid-column: auto;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-packages *,
          .wn-packages *::before,
          .wn-packages *::after,
          .wn-enquiry-modal *,
          .wn-enquiry-modal *::before,
          .wn-enquiry-modal *::after {
            animation: none !important;
            transition: none !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      <div className="wn-packages">

        {/* HERO */}
        <section className="wn-packages__hero">
          <div className="wn-packages__hero-image" />

          <motion.div
            className="wn-packages__hero-content"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div
              className="wn-packages__eyebrow"
              variants={reveal}
            >
              <Sparkles size={13} />
              YOUR NEXT JOURNEY STARTS HERE
            </motion.div>

            <motion.h1 variants={reveal}>
              Discover Our
              <span>Travel Packages</span>
            </motion.h1>

            <motion.p variants={reveal}>
              Thoughtfully curated journeys, inspiring destinations
              and experiences designed around the way you love to travel.
              Find a journey that feels like yours.
            </motion.p>
          </motion.div>

          <motion.div
            className="wn-packages__hero-decoration"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 1,
              delay: prefersReducedMotion ? 0 : 0.5,
            }}
          >
            <Compass size={23} strokeWidth={1.2} />
          </motion.div>
        </section>

        {/* INTRO */}
        <motion.section
          className="wn-packages__intro"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={reveal}
        >
          <span className="wn-packages__section-label">
            FIND YOUR JOURNEY
          </span>

          <h2>Journeys Worth Remembering</h2>

          <p>
            From peaceful escapes to exciting adventures, discover
            destinations and travel experiences designed to make
            every moment memorable. Each journey can be discussed
            and tailored around your preferences, travel dates and plans.
          </p>
        </motion.section>

        {/* FILTERS */}
        <section className="wn-packages__toolbar">
          <div
            className="wn-packages__filters"
            aria-label="Filter packages by region"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`wn-packages__filter ${
                  activeCategory === category ? "active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          <label className="wn-packages__search">
            <Search size={15} />

            <input
              type="search"
              placeholder="Search journeys..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              aria-label="Search travel packages"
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
        </section>

        {/* PACKAGE LIST */}
        <section className="wn-packages__listing">
          <div className="wn-packages__result-line">
            <span>
              <strong>{filteredPackages.length}</strong>{" "}
              {filteredPackages.length === 1 ? "journey" : "journeys"} available
            </span>

            {(searchTerm || activeCategory !== "All") && (
              <button
                type="button"
                className="wn-packages__clear"
                onClick={clearFilters}
              >
                <X size={13} />
                Clear filters
              </button>
            )}
          </div>

          <AnimatePresence mode="wait">
            {filteredPackages.length > 0 ? (
              <motion.div
                key={`${activeCategory}-${searchTerm}`}
                className="wn-packages__grid"
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.35,
                }}
              >
                {filteredPackages.map((item, index) => {
                  const title = getPackageTitle(item);
                  const destination = getPackageDestination(item);
                  const highlights = getPackageHighlights(item);

                  return (
                    <motion.article
                      key={item.slug || item.id || title}
                      className="wn-package-card"
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, y: 24 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.55,
                        delay: prefersReducedMotion ? 0 : (index % 3) * 0.08,
                      }}
                      layout
                    >
                      <div className="wn-package-card__image">
                        <img
                          src={getPackageImage(item)}
                          alt={title}
                          loading="lazy"
                        />

                        {item.category && (
                          <span className="wn-package-card__category">
                            {item.category}
                          </span>
                        )}
                      </div>

                      <div className="wn-package-card__body">
                        <div className="wn-package-card__location">
                          <MapPin size={12} />
                          {destination}
                        </div>

                        <h3 className="wn-package-card__title">
                          {title}
                        </h3>

                        {item.description && (
                          <p className="wn-package-card__description">
                            {item.description}
                          </p>
                        )}

                        {item.duration && (
                          <div className="wn-package-card__duration">
                            <Clock3 size={13} />
                            {item.duration}
                          </div>
                        )}

                        <div className="wn-package-card__divider" />

                        <div className="wn-package-card__highlights">
                          {highlights.map((highlight, highlightIndex) => (
                            <span
                              className="wn-package-card__highlight"
                              key={`${title}-${highlightIndex}`}
                            >
                              {highlight}
                            </span>
                          ))}
                        </div>

                        <div className="wn-package-card__footer">
                          <div>
                            <span className="wn-package-card__price-label">
                              PACKAGE PRICE
                            </span>

                            <span className="wn-package-card__price">
                              {item.priceLabel || "Price on request"}
                            </span>
                          </div>

                          <button
                            type="button"
                            className="wn-package-card__enquire"
                            onClick={() => openEnquiry(item)}
                          >
                            Enquire Now
                            <ArrowUpRight size={15} />
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                className="wn-packages__empty"
                key="empty"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <div className="wn-packages__empty-icon">
                  <Search size={23} />
                </div>

                <h3>No journeys found</h3>

                <p>
                  Try another destination or view all available packages.
                </p>

                <button
                  type="button"
                  className="wn-packages__filter active"
                  onClick={clearFilters}
                >
                  View All Packages
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* ENQUIRY CTA */}
        <motion.section
          className="wn-packages__cta"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.7 }}
        >
          <motion.div
            initial={{
              opacity: 0,
              y: prefersReducedMotion ? 0 : 20,
            }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.6,
            }}
          >
            <div className="wn-packages__eyebrow">
              <Sparkles size={13} />
              LET'S PLAN SOMETHING BEAUTIFUL
            </div>

            <h2>
              Your Journey, <span>Your Way</span>
            </h2>

            <p>
              Have a destination in mind or need help choosing?
              Share your travel plans with us. We can discuss
              the possibilities and help shape a journey around you.
            </p>

            <button
              type="button"
              className="wn-packages__cta-button"
              onClick={() => openEnquiry(null)}
            >
              <MessageCircle size={15} />
              Send an Enquiry
              <ArrowRight size={15} />
            </button>
          </motion.div>
        </motion.section>
      </div>

      {/* ENQUIRY POPUP */}
      <AnimatePresence>
        {selectedPackage !== null && (
          <motion.div
            className="wn-enquiry-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closeEnquiry();
              }
            }}
          >
            <motion.div
              className="wn-enquiry-modal__panel"
              initial={{
                opacity: 0,
                y: prefersReducedMotion ? 0 : 28,
                scale: prefersReducedMotion ? 1 : 0.98,
              }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{
                opacity: 0,
                y: prefersReducedMotion ? 0 : 20,
                scale: prefersReducedMotion ? 1 : 0.98,
              }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="wn-enquiry-heading"
            >
              <div className="wn-enquiry-modal__visual">
                <img
                  src={
                    selectedPackage
                      ? getPackageImage(selectedPackage)
                      : "/images/desktop-hero.webp"
                  }
                  alt=""
                />

                <div>
                  <div className="wn-enquiry-modal__visual-label">
                    <Sparkles size={13} />
                    WANDERNEST TRAVELS
                  </div>

                  <h3>
                    Let's make your next journey unforgettable.
                  </h3>

                  <p>
                    Tell us a little about your plans and the kind
                    of experience you are looking forward to.
                  </p>
                </div>
              </div>

              <div className="wn-enquiry-modal__form-side">
                <button
                  type="button"
                  className="wn-enquiry-modal__close"
                  onClick={closeEnquiry}
                  aria-label="Close enquiry form"
                >
                  <X size={17} />
                </button>

                {!formSubmitted ? (
                  <>
                    <div className="wn-enquiry-modal__eyebrow">
                      TRAVEL ENQUIRY
                    </div>

                    <h2
                      className="wn-enquiry-modal__heading"
                      id="wn-enquiry-heading"
                    >
                      Tell us about your trip.
                    </h2>

                    <p className="wn-enquiry-modal__intro">
                      Share your details below. We'll use your
                      preferences to understand the journey you have in mind.
                    </p>

                    {selectedPackage && (
                      <div className="wn-enquiry-modal__selected">
                        <img
                          src={getPackageImage(selectedPackage)}
                          alt=""
                        />

                        <div>
                          <span className="wn-enquiry-modal__selected-label">
                            YOUR SELECTED PACKAGE
                          </span>

                          <strong>
                            {getPackageTitle(selectedPackage)}
                          </strong>
                        </div>
                      </div>
                    )}

                    <form onSubmit={handleSubmit}>
                      <div className="wn-enquiry-modal__fields">
                        <div className="wn-enquiry-modal__field wn-enquiry-modal__field--full">
                          <label htmlFor="wn-enquiry-name">
                            Your Name *
                          </label>

                          <input
                            id="wn-enquiry-name"
                            name="name"
                            type="text"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleInputChange}
                            autoComplete="name"
                            required
                          />
                        </div>

                        <div className="wn-enquiry-modal__field">
                          <label htmlFor="wn-enquiry-email">
                            Email Address *
                          </label>

                          <input
                            id="wn-enquiry-email"
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={handleInputChange}
                            autoComplete="email"
                            required
                          />
                        </div>

                        <div className="wn-enquiry-modal__field">
                          <label htmlFor="wn-enquiry-phone">
                            Phone Number *
                          </label>

                          <input
                            id="wn-enquiry-phone"
                            name="phone"
                            type="tel"
                            placeholder="Your contact number"
                            value={formData.phone}
                            onChange={handleInputChange}
                            autoComplete="tel"
                            required
                          />
                        </div>

                        <div className="wn-enquiry-modal__field">
                          <label htmlFor="wn-enquiry-date">
                            Preferred Travel Date
                          </label>

                          <input
                            id="wn-enquiry-date"
                            name="travelDate"
                            type="date"
                            min={new Date().toISOString().split("T")[0]}
                            value={formData.travelDate}
                            onChange={handleInputChange}
                          />
                        </div>

                        <div className="wn-enquiry-modal__field">
                          <label htmlFor="wn-enquiry-travelers">
                            Number of Travellers
                          </label>

                          <select
                            id="wn-enquiry-travelers"
                            name="travelers"
                            value={formData.travelers}
                            onChange={handleInputChange}
                          >
                            {["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"].map(
                              (number) => (
                                <option key={number} value={number}>
                                  {number} {number === "1" ? "Traveller" : "Travellers"}
                                </option>
                              )
                            )}
                          </select>
                        </div>

                        <div className="wn-enquiry-modal__field wn-enquiry-modal__field--full">
                          <label htmlFor="wn-enquiry-message">
                            Tell us about your plans
                          </label>

                          <textarea
                            id="wn-enquiry-message"
                            name="message"
                            placeholder="Your interests, preferences, budget or anything you'd like us to know..."
                            value={formData.message}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="wn-enquiry-modal__submit"
                      >
                        Submit Enquiry
                        <ArrowRight size={16} />
                      </button>
                    </form>
                  </>
                ) : (
                  <motion.div
                    className="wn-enquiry-modal__success"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="wn-enquiry-modal__success-icon">
                      <CheckCircle2 size={30} />
                    </div>

                    <h3>Thank you!</h3>

                    <p>
                      Your details have been entered in this enquiry form.
                      The form still needs to be connected to an email
                      service or backend before enquiries can be delivered
                      to WanderNest Travels.
                    </p>

                    <button
                      type="button"
                      onClick={closeEnquiry}
                    >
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
};

export default Packages;
