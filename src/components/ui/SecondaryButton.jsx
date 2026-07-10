import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function SecondaryButton({
  to = "/",
  children,
  className = "",
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2 }}
    >
      <Link
        to={to}
        className={`
          inline-flex
          items-center
          justify-center
          rounded-full
          border-2
          border-primary
          bg-transparent
          px-8
          py-4
          text-base
          font-semibold
          text-primary
          transition-all
          duration-300
          hover:bg-primary
          hover:text-white
          hover:shadow-xl
          ${className}
        `}
      >
        {children}
      </Link>
    </motion.div>
  );
}
