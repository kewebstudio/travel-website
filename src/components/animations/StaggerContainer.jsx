
import { motion, useReducedMotion } from "framer-motion";

const StaggerContainer = ({
  children,
  stagger = 0.15,
  delay = 0.1,
  className = "",
  once = true,
  amount = 0.15,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : stagger,
        delayChildren: shouldReduceMotion ? 0 : delay,
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once,
        amount,
      }}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem = ({
  children,
  direction = "up",
  distance = 30,
  duration = 0.7,
  className = "",
}) => {
  const shouldReduceMotion = useReducedMotion();

  const directions = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
    none: {},
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      ...(shouldReduceMotion ? {} : directions[direction]),
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.2 : duration,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={itemVariants}
    >
      {children}
    </motion.div>
  );
};

export default StaggerContainer;
