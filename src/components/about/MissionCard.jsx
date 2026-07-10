import { motion } from "framer-motion";

export default function MissionCard({
  icon: Icon,
  title,
  description,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      className="rounded-3xl bg-white p-10 shadow-lg transition-all duration-300 hover:shadow-2xl"
    >
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary text-white">
        <Icon size={34} />
      </div>

      <h3 className="mb-5 text-2xl font-bold text-secondary">
        {title}
      </h3>

      <p className="leading-8 text-gray-600">
        {description}
      </p>
    </motion.div>
  );
}
