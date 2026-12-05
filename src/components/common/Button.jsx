
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Button = ({
  children,
  to,
  href,
  onClick,
  variant = "primary",
  size = "medium",
  showArrow = false,
  className = "",
  type = "button",
  disabled = false,
  ...props
}) => {
  const buttonClass = [
    "wn-button",
    `wn-button--${variant}`,
    `wn-button--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
      {showArrow && <ArrowRight size={18} aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        className={buttonClass}
        onClick={onClick}
        {...props}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={buttonClass}
        onClick={onClick}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={buttonClass}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {content}
    </button>
  );
};

export default Button;
