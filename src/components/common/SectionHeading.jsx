
import { motion, useReducedMotion } from "framer-motion";

const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
  titleClassName = "",
  descriptionClassName = "",
  animate = true,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const headingContent = (
    <>
      {eyebrow && (
        <span className="section-heading__eyebrow">
          {eyebrow}
        </span>
      )}

      <h2 className={`section-heading__title ${titleClassName}`}>
        {title}
      </h2>

      {description && (
        <p
          className={`section-heading__description ${descriptionClassName}`}
        >
          {description}
        </p>
      )}
    </>
  );

  if (!animate || shouldReduceMotion) {
    return (
      <div
        className={`section-heading section-heading--${align} ${className}`}
      >
        {headingContent}
      </div>
    );
  }

  return (
    <motion.div
      className={`section-heading section-heading--${align} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {headingContent}
    </motion.div>
  );
};

export default SectionHeading;
