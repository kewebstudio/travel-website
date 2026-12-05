
import { motion, useReducedMotion } from "framer-motion";

const Reveal = ({
  children,
  direction = "up",
  delay = 0,
  duration = 0.8,
  distance = 35,
  once = true,
  className = "",
  amount = 0.2,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const directions = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
    none: {},
  };

  const initial = shouldReduceMotion
    ? { opacity: 0 }
    : {
        opacity: 0,
        ...directions[direction],
      };

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once,
        amount,
      }}
      transition={{
        duration: shouldReduceMotion ? 0.2 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
