import { motion } from "framer-motion";

export default function Button({
  children,
  variant = "primary",
  onClick,
  href,
  className = "",
  icon,
  target = "_self",
}) {
  const baseStyle =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm md:text-base font-medium transition-all duration-300";

  const variants = {
    primary:
      "bg-primary text-white hover:bg-yellow-700 shadow-lg hover:shadow-xl",

    secondary:
      "border-2 border-white text-white hover:bg-white hover:text-black",

    dark:
      "bg-secondary text-white hover:bg-black",

    light:
      "bg-white text-secondary hover:bg-gray-100",

    outline:
      "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  };

  const content = (
    <motion.span
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {icon}

      {children}
    </motion.span>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel="noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      className="outline-none"
    >
      {content}
    </button>
  );
}
