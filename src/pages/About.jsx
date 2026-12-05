
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, useState } from "react";
import {
  Compass,
  Heart,
  Globe2,
  Sparkles,
  MessageCircle,
  MapPinned,
  Plane,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  MoveUpRight,
  Sun,
  Mountain,
  Star,
} from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Personalised Planning",
    description:
      "Every traveller has different interests. We believe travel plans should reflect what matters to you.",
    detail: "Your interests shape the journey.",
  },
  {
    icon: Compass,
    title: "Thoughtful Choices",
    description:
      "We focus on destinations, experiences and travel options that make sense for your journey.",
    detail: "Considered details, meaningful choices.",
  },
  {
    icon: Globe2,
    title: "A World of Possibilities",
    description:
      "From relaxing escapes to exciting explorations, we help you discover journeys worth considering.",
    detail: "There is always somewhere new.",
  },
  {
    icon: Sparkles,
    title: "Meaningful Experiences",
    description:
      "The best journeys are about more than places. They are about the moments and memories along the way.",
    detail: "Make room for unforgettable moments.",
  },
];

const planningSteps = [
  {
    icon: MessageCircle,
    title: "Tell Us Your Plans",
    description:
      "Share your preferred destination, travel dates, interests and the kind of holiday you have in mind.",
  },
  {
    icon: MapPinned,
    title: "Explore Possibilities",
    description:
      "We help you consider suitable destinations, experiences and travel arrangements.",
  },
  {
    icon: Plane,
    title: "Shape Your Journey",
    description:
      "Review the proposed travel options and refine the details around your preferences.",
  },
  {
    icon: CheckCircle2,
    title: "Get Ready to Explore",
    description:
      "Once your arrangements are confirmed, you can look forward to your upcoming getaway.",
  },
];

const destinations = [
  {
    image: "/images/Kashmir.webp",
    name: "Kashmir",
    caption: "Mountains & quiet escapes",
  },
  {
    image: "/images/Bali.webp",
    name: "Bali",
    caption: "Island moments",
  },
  {
    image: "/images/Italy-1.webp",
    name: "Italy",
    caption: "Culture & discovery",
  },
];

const About = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeValue, setActiveValue] = useState(null);

  const storyRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start end", "end start"],
  });

  const storyImageY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ["0%", "0%"] : ["5%", "-5%"]
  );

  const reveal = {
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 28,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.13,
      },
    },
  };

  const imageReveal = {
    hidden: {
      opacity: 0,
      scale: prefersReducedMotion ? 1 : 1.07,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: prefersReducedMotion ? 0 : 1.1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <>
      <style>{`
        .wn-about {
          --about-navy: #0B1F33;
          --about-deep: #071827;
          --about-gold: #C9A45C;
          --about-light-gold: #E5CC91;
          --about-ivory: #F7F5F0;
          --about-text: #182533;
          --about-muted: #6B7280;

          width: 100%;
          overflow: hidden;
          background: #FFFFFF;
          color: var(--about-text);
        }

        .wn-about *,
        .wn-about *::before,
        .wn-about *::after {
          box-sizing: border-box;
        }

        .wn-about__container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding-inline: 32px;
        }

        /* HERO */

        .wn-about-hero {
          position: relative;
          display: flex;
          align-items: center;
          min-height: min(650px, calc(100svh - 82px));
          overflow: hidden;
          isolation: isolate;
          background: var(--about-deep);
          color: #FFFFFF;
        }

        .wn-about-hero__media {
          position: absolute;
          inset: -4%;
          z-index: -3;
          overflow: hidden;
        }

        .wn-about-hero__media img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transform: scale(1.06);
          animation: wn-about-hero-drift 32s ease-in-out infinite alternate;
        }

        @keyframes wn-about-hero-drift {
          0% {
            transform: scale(1.06) translate3d(0, 0, 0);
          }
          100% {
            transform: scale(1.15) translate3d(-0.5%, -0.5%, 0);
          }
        }

        .wn-about-hero__overlay {
          position: absolute;
          inset: 0;
          z-index: -2;
          background:
            linear-gradient(
              90deg,
              rgba(5, 20, 34, 0.88) 0%,
              rgba(5, 20, 34, 0.68) 44%,
              rgba(5, 20, 34, 0.24) 100%
            ),
            linear-gradient(
              0deg,
              rgba(5, 20, 34, 0.45),
              transparent 55%
            );
        }

        .wn-about-hero__glow {
          position: absolute;
          inset: -20%;
          z-index: -1;
          pointer-events: none;
          background:
            radial-gradient(
              ellipse at 76% 35%,
              rgba(229, 204, 145, 0.19),
              transparent 34%
            ),
            radial-gradient(
              ellipse at 12% 80%,
              rgba(65, 137, 153, 0.13),
              transparent 35%
            );
          animation: wn-about-glow 16s ease-in-out infinite alternate;
        }

        @keyframes wn-about-glow {
          from {
            transform: translate3d(-2%, 1%, 0);
            opacity: 0.55;
          }
          to {
            transform: translate3d(2%, -2%, 0);
            opacity: 1;
          }
        }

        .wn-about-hero__shimmer {
          position: absolute;
          inset: 0;
          z-index: -1;
          overflow: hidden;
          pointer-events: none;
        }

        .wn-about-hero__shimmer::after {
          position: absolute;
          top: -40%;
          left: -50%;
          width: 30%;
          height: 180%;
          content: "";
          transform: rotate(22deg);
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 240, 207, 0.08),
            transparent
          );
          animation: wn-about-shimmer 17s ease-in-out infinite;
        }

        @keyframes wn-about-shimmer {
          0%, 45% {
            left: -50%;
            opacity: 0;
          }
          55% {
            opacity: 1;
          }
          100% {
            left: 125%;
            opacity: 0;
          }
        }

        .wn-about-hero__content {
          position: relative;
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 95px 32px 110px;
        }

        .wn-about-hero__copy {
          max-width: 690px;
        }

        .wn-about-hero__eyebrow,
        .wn-about-label {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--about-gold);
          font-family: Inter, sans-serif;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.8px;
          text-transform: uppercase;
        }

        .wn-about-hero__eyebrow {
          margin-bottom: 22px;
          color: var(--about-light-gold);
        }

        .wn-about-hero__eyebrow::before,
        .wn-about-label::before {
          width: 29px;
          height: 1px;
          flex-shrink: 0;
          background: var(--about-gold);
          content: "";
        }

        .wn-about-hero__title {
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(47px, 6.5vw, 79px);
          font-weight: 500;
          line-height: 1.08;
          letter-spacing: -1.6px;
          text-wrap: balance;
        }

        .wn-about-hero__title span {
          display: block;
          margin-top: 4px;
          color: var(--about-light-gold);
          font-style: italic;
          font-weight: 400;
        }

        .wn-about-hero__description {
          max-width: 490px;
          margin: 23px 0 0;
          color: rgba(255,255,255,0.83);
          font-family: Inter, sans-serif;
          font-size: 14px;
          line-height: 1.9;
        }

        .wn-about-hero__ornament {
          position: absolute;
          top: 23%;
          right: 11%;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 61px;
          height: 61px;
          border: 1px solid rgba(229,204,145,0.48);
          border-radius: 50%;
          color: var(--about-light-gold);
          animation: wn-about-compass 9s ease-in-out infinite;
        }

        .wn-about-hero__ornament::before {
          position: absolute;
          inset: 8px;
          border: 1px solid rgba(229,204,145,0.28);
          border-radius: 50%;
          content: "";
        }

        @keyframes wn-about-compass {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-9px) rotate(12deg);
          }
        }

        /* STORY */

        .wn-about-story {
          padding: 100px 0;
          background: #FFFFFF;
        }

        .wn-about-story__grid {
          display: grid;
          grid-template-columns: 1.02fr 0.98fr;
          align-items: center;
          gap: 80px;
        }

        .wn-about-story__visual {
          position: relative;
          min-width: 0;
          padding: 0 25px 25px 0;
        }

        .wn-about-story__image-wrap {
          position: relative;
          overflow: hidden;
          aspect-ratio: 5 / 4;
          background: var(--about-ivory);
        }

        .wn-about-story__image-wrap::after {
          position: absolute;
          inset: 0;
          border: 1px solid rgba(255,255,255,0.15);
          content: "";
          pointer-events: none;
        }

        .wn-about-story__image {
          display: block;
          width: 100%;
          height: 112%;
          object-fit: cover;
          transition: transform 1s cubic-bezier(0.2,0.7,0.2,1);
        }

        .wn-about-story__visual:hover .wn-about-story__image {
          transform: scale(1.045);
        }

        .wn-about-story__frame {
          position: absolute;
          right: 0;
          bottom: 0;
          width: 75%;
          height: 75%;
          border-right: 1px solid var(--about-gold);
          border-bottom: 1px solid var(--about-gold);
          pointer-events: none;
        }

        .wn-about-story__floating {
          position: absolute;
          right: -12px;
          top: 14%;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 54px;
          height: 54px;
          border: 1px solid rgba(201,164,92,0.65);
          border-radius: 50%;
          background: #FFFFFF;
          color: var(--about-gold);
          box-shadow: 0 8px 25px rgba(11,31,51,0.08);
          animation: wn-about-float 6s ease-in-out infinite;
        }

        @keyframes wn-about-float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-9px);
          }
        }

        .wn-about-story__content {
          max-width: 520px;
        }

        .wn-about-label {
          margin-bottom: 15px;
          letter-spacing: 2.3px;
        }

        .wn-about-heading {
          margin: 0;
          color: var(--about-navy);
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(34px, 4vw, 49px);
          font-weight: 500;
          line-height: 1.2;
          letter-spacing: -0.5px;
        }

        .wn-about-heading span {
          color: #B28A45;
          font-style: italic;
        }

        .wn-about-paragraph {
          margin: 19px 0 0;
          color: var(--about-muted);
          font-family: Inter, sans-serif;
          font-size: 13px;
          line-height: 1.95;
        }

        .wn-about-story__note {
          display: flex;
          align-items: flex-start;
          gap: 13px;
          margin-top: 26px;
          padding: 17px 19px;
          border-left: 2px solid var(--about-gold);
          background: var(--about-ivory);
        }

        .wn-about-story__note svg {
          flex-shrink: 0;
          margin-top: 3px;
          color: var(--about-gold);
        }

        .wn-about-story__note p {
          margin: 0;
          color: #263849;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 16px;
          font-style: italic;
          line-height: 1.65;
        }

        /* DESTINATION STRIP */

        .wn-about-discover {
          position: relative;
          padding: 78px 0 86px;
          overflow: hidden;
          background: var(--about-navy);
          color: #FFFFFF;
        }

        .wn-about-discover::before {
          position: absolute;
          top: -170px;
          right: -100px;
          width: 430px;
          height: 430px;
          border: 1px solid rgba(229,204,145,0.12);
          border-radius: 50%;
          content: "";
          box-shadow:
            0 0 0 35px rgba(229,204,145,0.025),
            0 0 0 75px rgba(229,204,145,0.02);
          pointer-events: none;
        }

        .wn-about-discover__heading {
          position: relative;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 25px;
          margin-bottom: 32px;
        }

        .wn-about-discover .wn-about-label {
          color: var(--about-light-gold);
        }

        .wn-about-discover .wn-about-heading {
          color: #FFFFFF;
        }

        .wn-about-discover__heading p {
          max-width: 330px;
          margin: 0 0 4px;
          color: rgba(255,255,255,0.65);
          font-family: Inter, sans-serif;
          font-size: 12px;
          line-height: 1.8;
        }

        .wn-about-discover__grid {
          position: relative;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .wn-about-place {
          position: relative;
          min-width: 0;
          overflow: hidden;
          aspect-ratio: 4 / 3;
          background: #263849;
        }

        .wn-about-place__image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.9s cubic-bezier(0.2,0.7,0.2,1);
        }

        .wn-about-place:hover .wn-about-place__image {
          transform: scale(1.09);
        }

        .wn-about-place::after {
          position: absolute;
          inset: 25% 0 0;
          content: "";
          background: linear-gradient(
            0deg,
            rgba(5,20,34,0.88),
            transparent
          );
        }

        .wn-about-place__caption {
          position: absolute;
          right: 19px;
          bottom: 18px;
          left: 19px;
          z-index: 1;
        }

        .wn-about-place__caption span {
          display: block;
          margin-bottom: 5px;
          color: var(--about-light-gold);
          font-family: Inter, sans-serif;
          font-size: 9px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .wn-about-place__caption h3 {
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 25px;
          font-weight: 500;
        }

        /* VALUES */

        .wn-about-philosophy {
          padding: 95px 0;
          background: var(--about-ivory);
        }

        .wn-about-philosophy__heading {
          max-width: 680px;
          margin: 0 auto 43px;
          text-align: center;
        }

        .wn-about-philosophy__heading .wn-about-label {
          justify-content: center;
        }

        .wn-about-philosophy__heading .wn-about-heading {
          font-size: clamp(32px, 4vw, 45px);
        }

        .wn-about-philosophy__heading > p {
          max-width: 530px;
          margin: 14px auto 0;
          color: var(--about-muted);
          font-family: Inter, sans-serif;
          font-size: 13px;
          line-height: 1.85;
        }

        .wn-about-philosophy__grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 17px;
        }

        .wn-about-value {
          position: relative;
          display: flex;
          flex-direction: column;
          min-height: 265px;
          padding: 27px 22px 24px;
          overflow: hidden;
          border: 1px solid rgba(11,31,51,0.09);
          background: #FFFFFF;
          transition:
            transform 0.35s ease,
            box-shadow 0.35s ease,
            border-color 0.35s ease;
        }

        .wn-about-value::after {
          position: absolute;
          right: -35px;
          bottom: -55px;
          width: 120px;
          height: 120px;
          border: 1px solid rgba(201,164,92,0.13);
          border-radius: 50%;
          content: "";
          transition: transform 0.5s ease;
        }

        .wn-about-value:hover {
          transform: translateY(-7px);
          border-color: rgba(201,164,92,0.55);
          box-shadow: 0 17px 35px rgba(11,31,51,0.08);
        }

        .wn-about-value:hover::after {
          transform: scale(1.5);
        }

        .wn-about-value__icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          margin-bottom: 23px;
          border: 1px solid rgba(201,164,92,0.55);
          border-radius: 50%;
          background: #FBF8F1;
          color: #B28A45;
          transition:
            background 0.3s ease,
            color 0.3s ease,
            transform 0.3s ease;
        }

        .wn-about-value:hover .wn-about-value__icon {
          transform: rotate(-8deg);
          background: var(--about-navy);
          color: var(--about-light-gold);
        }

        .wn-about-value h3 {
          margin: 0;
          color: var(--about-navy);
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 20px;
          font-weight: 500;
          line-height: 1.3;
        }

        .wn-about-value p {
          margin: 11px 0 0;
          color: var(--about-muted);
          font-family: Inter, sans-serif;
          font-size: 11.5px;
          line-height: 1.8;
        }

        .wn-about-value__detail {
          margin-top: auto;
          padding-top: 18px;
          color: #A27B37;
          font-family: Inter, sans-serif;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.3px;
        }

        /* PROCESS */

        .wn-about-process {
          padding: 100px 0;
          background: #FFFFFF;
        }

        .wn-about-process__heading {
          max-width: 690px;
          margin-bottom: 48px;
        }

        .wn-about-process__heading > p {
          max-width: 520px;
          margin: 14px 0 0;
          color: var(--about-muted);
          font-family: Inter, sans-serif;
          font-size: 13px;
          line-height: 1.85;
        }

        .wn-about-process__grid {
          position: relative;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 25px;
        }

        .wn-about-process__grid::before {
          position: absolute;
          top: 31px;
          right: 8%;
          left: 8%;
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(201,164,92,0.65),
            rgba(201,164,92,0.65),
            transparent
          );
          content: "";
        }

        .wn-about-step {
          position: relative;
          z-index: 1;
          min-width: 0;
          padding-top: 4px;
        }

        .wn-about-step__icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 62px;
          height: 62px;
          margin-bottom: 25px;
          border: 1px solid rgba(201,164,92,0.6);
          border-radius: 50%;
          background: #FFFFFF;
          color: #A27B37;
          box-shadow: 0 0 0 8px #FFFFFF;
          transition:
            background 0.3s ease,
            color 0.3s ease,
            transform 0.35s ease;
        }

        .wn-about-step:hover .wn-about-step__icon {
          transform: translateY(-5px) rotate(-8deg);
          background: var(--about-navy);
          color: var(--about-light-gold);
        }

        .wn-about-step h3 {
          margin: 0;
          color: var(--about-navy);
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: 20px;
          font-weight: 500;
          line-height: 1.3;
        }

        .wn-about-step p {
          margin: 11px 0 0;
          color: var(--about-muted);
          font-family: Inter, sans-serif;
          font-size: 11.5px;
          line-height: 1.85;
        }

        /* CLOSING */

        .wn-about-closing {
          position: relative;
          padding: 83px 24px;
          overflow: hidden;
          isolation: isolate;
          background: var(--about-navy);
          color: #FFFFFF;
          text-align: center;
        }

        .wn-about-closing::before,
        .wn-about-closing::after {
          position: absolute;
          z-index: -1;
          width: 350px;
          height: 350px;
          border: 1px solid rgba(229,204,145,0.12);
          border-radius: 50%;
          content: "";
          pointer-events: none;
        }

        .wn-about-closing::before {
          top: -210px;
          left: -100px;
          box-shadow:
            0 0 0 30px rgba(229,204,145,0.025),
            0 0 0 65px rgba(229,204,145,0.02);
        }

        .wn-about-closing::after {
          right: -130px;
          bottom: -240px;
          box-shadow:
            0 0 0 30px rgba(229,204,145,0.025),
            0 0 0 65px rgba(229,204,145,0.02);
        }

        .wn-about-closing__content {
          position: relative;
          max-width: 720px;
          margin: 0 auto;
        }

        .wn-about-closing__eyebrow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          margin-bottom: 17px;
          color: var(--about-light-gold);
          font-family: Inter, sans-serif;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
        }

        .wn-about-closing h2 {
          margin: 0;
          color: #FFFFFF;
          font-family: var(--font-heading, "Playfair Display", Georgia, serif);
          font-size: clamp(34px, 4.5vw, 51px);
          font-weight: 500;
          line-height: 1.2;
        }

        .wn-about-closing h2 span {
          display: block;
          color: var(--about-light-gold);
          font-style: italic;
        }

        .wn-about-closing p {
          max-width: 500px;
          margin: 17px auto 27px;
          color: rgba(255,255,255,0.72);
          font-family: Inter, sans-serif;
          font-size: 13px;
          line-height: 1.85;
        }

        .wn-about-closing__button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          min-height: 51px;
          padding: 0 24px;
          border: 1px solid var(--about-gold);
          background: var(--about-gold);
          color: var(--about-navy);
          font-family: Inter, sans-serif;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
          transition:
            background 0.3s ease,
            transform 0.3s ease,
            border-color 0.3s ease;
        }

        .wn-about-closing__button:hover {
          transform: translateY(-3px);
          border-color: var(--about-light-gold);
          background: var(--about-light-gold);
        }

        .wn-about-closing__button svg {
          transition: transform 0.25s ease;
        }

        .wn-about-closing__button:hover svg {
          transform: translateX(4px);
        }

        /* TABLET */

        @media (max-width: 950px) {
          .wn-about-story__grid {
            gap: 45px;
          }

          .wn-about-philosophy__grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .wn-about-value {
            min-height: 235px;
          }

          .wn-about-process__grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            row-gap: 38px;
          }

          .wn-about-process__grid::before {
            display: none;
          }
        }

        /* MOBILE */

        @media (max-width: 650px) {
          .wn-about__container {
            padding-inline: 21px;
          }

          .wn-about-hero {
            min-height: min(570px, calc(100svh - 66px));
          }

          .wn-about-hero__media {
            inset: -3%;
          }

          .wn-about-hero__media img {
            object-position: 57% center;
          }

          .wn-about-hero__overlay {
            background:
              linear-gradient(
                0deg,
                rgba(5,20,34,0.82),
                rgba(5,20,34,0.45) 58%,
                rgba(5,20,34,0.22)
              );
          }

          .wn-about-hero__content {
            padding: 65px 22px 75px;
          }

          .wn-about-hero__eyebrow {
            margin-bottom: 17px;
            font-size: 9px;
            letter-spacing: 2px;
          }

          .wn-about-hero__title {
            font-size: clamp(39px, 10.5vw, 54px);
            line-height: 1.12;
            letter-spacing: -1px;
          }

          .wn-about-hero__description {
            max-width: 365px;
            margin-top: 17px;
            font-size: 12px;
            line-height: 1.8;
          }

          .wn-about-hero__ornament {
            top: 8%;
            right: 7%;
            width: 42px;
            height: 42px;
          }

          .wn-about-hero__ornament svg {
            width: 19px;
            height: 19px;
          }

          .wn-about-story {
            padding: 58px 0;
          }

          .wn-about-story__grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .wn-about-story__visual {
            padding: 0 14px 14px 0;
          }

          .wn-about-story__image-wrap {
            aspect-ratio: 16 / 10;
          }

          .wn-about-story__floating {
            right: -7px;
            width: 43px;
            height: 43px;
          }

          .wn-about-story__floating svg {
            width: 18px;
            height: 18px;
          }

          .wn-about-label {
            margin-bottom: 12px;
            font-size: 9px;
            letter-spacing: 2px;
          }

          .wn-about-heading {
            font-size: clamp(31px, 8.5vw, 40px);
          }

          .wn-about-paragraph {
            margin-top: 13px;
            font-size: 12px;
            line-height: 1.85;
          }

          .wn-about-story__note {
            gap: 10px;
            margin-top: 18px;
            padding: 14px;
          }

          .wn-about-story__note p {
            font-size: 14px;
          }

          .wn-about-discover {
            padding: 59px 0 63px;
          }

          .wn-about-discover__heading {
            display: block;
            margin-bottom: 23px;
          }

          .wn-about-discover .wn-about-heading {
            font-size: 32px;
          }

          .wn-about-discover__heading p {
            margin-top: 12px;
            font-size: 11px;
          }

          .wn-about-discover__grid {
            grid-template-columns: 1fr;
            gap: 13px;
          }

          .wn-about-place {
            aspect-ratio: 16 / 9;
          }

          .wn-about-place__caption {
            right: 16px;
            bottom: 14px;
            left: 16px;
          }

          .wn-about-place__caption h3 {
            font-size: 23px;
          }

          .wn-about-philosophy {
            padding: 61px 0;
          }

          .wn-about-philosophy__heading {
            margin-bottom: 27px;
          }

          .wn-about-philosophy__heading .wn-about-heading {
            font-size: 32px;
          }

          .wn-about-philosophy__heading > p {
            margin-top: 11px;
            font-size: 12px;
          }

          .wn-about-philosophy__grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 11px;
          }

          .wn-about-value {
            min-height: 245px;
            padding: 19px 14px;
          }

          .wn-about-value__icon {
            width: 40px;
            height: 40px;
            margin-bottom: 16px;
          }

          .wn-about-value__icon svg {
            width: 17px;
            height: 17px;
          }

          .wn-about-value h3 {
            font-size: 17px;
          }

          .wn-about-value p {
            font-size: 10.5px;
            line-height: 1.75;
          }

          .wn-about-value__detail {
            padding-top: 14px;
            font-size: 9px;
          }

          .wn-about-process {
            padding: 63px 0;
          }

          .wn-about-process__heading {
            margin-bottom: 31px;
          }

          .wn-about-process__heading .wn-about-heading {
            font-size: 32px;
          }

          .wn-about-process__heading > p {
            font-size: 12px;
          }

          .wn-about-process__grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 28px 17px;
          }

          .wn-about-step__icon {
            width: 51px;
            height: 51px;
            margin-bottom: 17px;
            box-shadow: 0 0 0 5px #FFFFFF;
          }

          .wn-about-step__icon svg {
            width: 19px;
            height: 19px;
          }

          .wn-about-step h3 {
            font-size: 18px;
          }

          .wn-about-step p {
            font-size: 10.5px;
            line-height: 1.75;
          }

          .wn-about-closing {
            padding: 62px 21px;
          }

          .wn-about-closing__eyebrow {
            font-size: 9px;
            letter-spacing: 1.8px;
          }

          .wn-about-closing h2 {
            font-size: 34px;
          }

          .wn-about-closing p {
            margin: 13px auto 22px;
            font-size: 12px;
          }
        }

        @media (max-width: 380px) {
          .wn-about__container {
            padding-inline: 17px;
          }

          .wn-about-hero {
            min-height: 490px;
          }

          .wn-about-hero__content {
            padding-inline: 19px;
          }

          .wn-about-hero__title {
            font-size: 39px;
          }

          .wn-about-philosophy__grid {
            grid-template-columns: 1fr;
          }

          .wn-about-value {
            display: grid;
            grid-template-columns: 42px minmax(0, 1fr);
            column-gap: 12px;
            min-height: auto;
            padding: 17px;
          }

          .wn-about-value__icon {
            grid-row: 1 / 3;
            margin: 0;
          }

          .wn-about-value h3 {
            align-self: center;
          }

          .wn-about-value p {
            grid-column: 2;
            margin-top: 6px;
          }

          .wn-about-value__detail {
            grid-column: 2;
          }

          .wn-about-process__grid {
            gap: 25px 13px;
          }

          .wn-about-step h3 {
            font-size: 16px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wn-about *,
          .wn-about *::before,
          .wn-about *::after {
            animation: none !important;
            transition: none !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      <div className="wn-about">

        {/* CINEMATIC HERO */}
        <section className="wn-about-hero">
          <div className="wn-about-hero__media">
            <img
              src="/images/about-2.webp"
              alt=""
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <div className="wn-about-hero__overlay" />
          <div className="wn-about-hero__glow" />
          <div className="wn-about-hero__shimmer" />

          <motion.div
            className="wn-about-hero__ornament"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 1,
              delay: prefersReducedMotion ? 0 : 0.5,
            }}
          >
            <Compass size={25} strokeWidth={1.2} />
          </motion.div>

          <motion.div
            className="wn-about-hero__content"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <div className="wn-about-hero__copy">
              <motion.div
                className="wn-about-hero__eyebrow"
                variants={reveal}
              >
                <Sparkles size={13} />
                GET TO KNOW US
              </motion.div>

              <motion.h1
                className="wn-about-hero__title"
                variants={reveal}
              >
                The thinking behind
                <span>every journey.</span>
              </motion.h1>

              <motion.p
                className="wn-about-hero__description"
                variants={reveal}
              >
                Discover the ideas, values and thoughtful approach
                that shape the WanderNest travel experience.
              </motion.p>
            </div>
          </motion.div>
        </section>

        {/* OUR STORY */}
        <section className="wn-about-story" ref={storyRef}>
          <div className="wn-about__container wn-about-story__grid">
            <motion.div
              className="wn-about-story__visual"
              variants={imageReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="wn-about-story__image-wrap">
                <motion.img
                  src="/images/about.webp"
                  alt="Planning and exploring travel possibilities"
                  className="wn-about-story__image"
                  style={{ y: storyImageY }}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="wn-about-story__frame" />

              <div className="wn-about-story__floating">
                <Sparkles size={22} strokeWidth={1.4} />
              </div>
            </motion.div>

            <motion.div
              className="wn-about-story__content"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
            >
              <motion.div
                className="wn-about-label"
                variants={reveal}
              >
                OUR STORY
              </motion.div>

              <motion.h2
                className="wn-about-heading"
                variants={reveal}
              >
                Travel should feel
                <span> personal.</span>
              </motion.h2>

              <motion.p
                className="wn-about-paragraph"
                variants={reveal}
              >
                Choosing a destination is only the beginning.
                The experiences you look forward to, the people
                you travel with and the details that make a trip
                yours are just as important.
              </motion.p>

              <motion.p
                className="wn-about-paragraph"
                variants={reveal}
              >
                WanderNest Travels is built around this idea:
                helping travellers explore possibilities and
                bring their holiday plans together with greater
                clarity and care.
              </motion.p>

              <motion.div
                className="wn-about-story__note"
                variants={reveal}
              >
                <Sparkles size={19} />
                <p>
                  Every traveller has a different idea of the
                  perfect journey. That is where planning begins.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* DESTINATIONS THAT INSPIRE */}
        <section className="wn-about-discover">
          <div className="wn-about__container">
            <motion.div
              className="wn-about-discover__heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
            >
              <div>
                <motion.div
                  className="wn-about-label"
                  variants={reveal}
                >
                  THE WORLD IS WAITING
                </motion.div>

                <motion.h2
                  className="wn-about-heading"
                  variants={reveal}
                >
                  Find a place that
                  <span> moves you.</span>
                </motion.h2>
              </div>

              <motion.p variants={reveal}>
                From peaceful landscapes to vibrant cultures,
                there are countless ways to experience the world.
              </motion.p>
            </motion.div>

            <motion.div
              className="wn-about-discover__grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger}
            >
              {destinations.map((destination) => (
                <motion.div
                  className="wn-about-place"
                  key={destination.name}
                  variants={reveal}
                >
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="wn-about-place__image"
                    loading="lazy"
                  />

                  <div className="wn-about-place__caption">
                    <span>{destination.caption}</span>
                    <h3>{destination.name}</h3>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* OUR VALUES */}
        <section className="wn-about-philosophy">
          <div className="wn-about__container">
            <motion.div
              className="wn-about-philosophy__heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
            >
              <motion.div
                className="wn-about-label"
                variants={reveal}
              >
                WHAT GUIDES US
              </motion.div>

              <motion.h2
                className="wn-about-heading"
                variants={reveal}
              >
                The values behind
                <span> the experience.</span>
              </motion.h2>

              <motion.p variants={reveal}>
                The way we approach travel planning is shaped by
                a few simple principles that put the traveller
                and their experience first.
              </motion.p>
            </motion.div>

            <motion.div
              className="wn-about-philosophy__grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              variants={stagger}
            >
              {values.map((value, index) => {
                const Icon = value.icon;
                const isActive = activeValue === index;

                return (
                  <motion.article
                    className="wn-about-value"
                    key={value.title}
                    variants={reveal}
                    onHoverStart={() => setActiveValue(index)}
                    onHoverEnd={() => setActiveValue(null)}
                  >
                    <div className="wn-about-value__icon">
                      <Icon size={20} strokeWidth={1.6} />
                    </div>

                    <h3>{value.title}</h3>
                    <p>{value.description}</p>

                    <AnimatePresence mode="wait">
                      <motion.div
                        className="wn-about-value__detail"
                        key={isActive ? "active" : "rest"}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                      >
                        {value.detail}
                      </motion.div>
                    </AnimatePresence>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* HOW WE PLAN */}
        <section className="wn-about-process">
          <div className="wn-about__container">
            <motion.div
              className="wn-about-process__heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
            >
              <motion.div
                className="wn-about-label"
                variants={reveal}
              >
                FROM IDEA TO ITINERARY
              </motion.div>

              <motion.h2
                className="wn-about-heading"
                variants={reveal}
              >
                Your journey, made
                <span> easier to plan.</span>
              </motion.h2>

              <motion.p variants={reveal}>
                A clear, collaborative approach helps turn your
                travel ideas into a journey you can look forward to.
              </motion.p>
            </motion.div>

            <motion.div
              className="wn-about-process__grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              variants={stagger}
            >
              {planningSteps.map((step) => {
                const Icon = step.icon;

                return (
                  <motion.article
                    className="wn-about-step"
                    key={step.title}
                    variants={reveal}
                  >
                    <div className="wn-about-step__icon">
                      <Icon size={22} strokeWidth={1.5} />
                    </div>

                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* CLOSING CTA */}
        <section className="wn-about-closing">
          <motion.div
            className="wn-about-closing__content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={stagger}
          >
            <motion.div
              className="wn-about-closing__eyebrow"
              variants={reveal}
            >
              <Star size={13} />
              YOUR NEXT CHAPTER STARTS HERE
              <Star size={13} />
            </motion.div>

            <motion.h2 variants={reveal}>
              Have a destination
              <span>in mind?</span>
            </motion.h2>

            <motion.p variants={reveal}>
              Share your travel ideas with us and take the first
              step towards planning your next getaway.
            </motion.p>

            <motion.div variants={reveal}>
              <Link
                to="/plan-your-trip"
                className="wn-about-closing__button"
              >
                Plan Your Trip
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.div>
        </section>

      </div>
    </>
  );
};

export default About;
