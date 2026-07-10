import { motion } from "framer-motion";

export default function AboutFeatureCard({
  icon: Icon,
  title,
  description,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
      whileHover={{
        y: -12,
        scale: 1.03,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-gray-100
        bg-white
        p-8
        shadow-lg
        transition-all
        duration-500
        hover:border-yellow-400
        hover:bg-gradient-to-br
        hover:from-white
        hover:via-yellow-50
        hover:to-amber-50
        hover:shadow-2xl
      "
    >
      {/* Luxury Gold Accent */}
      <div className="mb-8 h-1 w-20 rounded-full bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-300"></div>

      {/* Icon */}
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-lg">

        <motion.div
          whileHover={{
            rotate: 360,
            scale: 1.15,
          }}
          transition={{
            duration: 0.6,
          }}
        >
          <Icon size={28} />
        </motion.div>

      </div>

      {/* Title */}
      <h3 className="mb-4 text-2xl font-bold text-secondary transition-colors duration-300 group-hover:text-primary">
        {title}
      </h3>

      {/* Description */}
      <p className="leading-8 text-gray-600">
        {description}
      </p>

      {/* Decorative Corner Glow */}
      <div
        className="
          absolute
          -right-16
          -top-16
          h-40
          w-40
          rounded-full
          bg-yellow-300
          opacity-0
          blur-3xl
          transition-opacity
          duration-500
          group-hover:opacity-20
        "
      ></div>
    </motion.div>
  );
}
