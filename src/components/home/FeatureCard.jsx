import { motion } from "framer-motion";

export default function FeatureCard({
  icon: Icon,
  title,
  description,
}) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="rounded-2xl bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-2xl"
    >
      <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white">
        <Icon size={28} />
      </div>

      <h3 className="mb-4 text-2xl font-bold text-secondary">
        {title}
      </h3>

      <p className="leading-7 text-gray-600">
        {description}
      </p>
    </motion.div>
  );
}
