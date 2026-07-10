import { motion } from "framer-motion";

export default function ProcessStep({
  number,
  title,
  description,
  icon: Icon,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
      className="relative rounded-3xl bg-white p-8 text-center shadow-xl transition-all duration-300 hover:shadow-2xl"
    >
      {/* Step Number */}
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-xl font-bold text-white shadow-lg">
        {number}
      </div>

      {/* Icon */}
      <div className="mb-6 flex justify-center text-primary">
        <Icon size={34} />
      </div>

      {/* Title */}
      <h3 className="mb-4 text-2xl font-bold text-secondary">
        {title}
      </h3>

      {/* Description */}
      <p className="leading-7 text-gray-600">
        {description}
      </p>
    </motion.div>
  );
}
