
import { motion, useReducedMotion } from "framer-motion";

const TextReveal = ({
  text = "",
  mode = "word",
  delay = 0.2,
  stagger = 0.07,
  duration = 0.7,
  className = "",
  once = true,
  as = "h2",
}) => {
  const shouldReduceMotion = useReducedMotion();

  const Tag = motion[as] || motion.h2;

  const items =
    mode === "character"
      ? Array.from(text)
      : text.split(" ");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : stagger,
        delayChildren: shouldReduceMotion ? 0 : delay,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 35,
      filter: shouldReduceMotion ? "none" : "blur(5px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: shouldReduceMotion ? 0.2 : duration,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <Tag
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once,
        amount: 0.5,
      }}
      aria-label={text}
    >
      {items.map((item, index) => (
        <motion.span
          key={`${item}-${index}`}
          variants={itemVariants}
          aria-hidden="true"
          style={{
            display: "inline-block",
            whiteSpace: "pre",
          }}
        >
          {item === " " ? "\u00A0" : item}

          {mode === "word" && index !== items.length - 1
            ? "\u00A0"
            : ""}
        </motion.span>
      ))}
    </Tag>
  );
};

export default TextReveal;
