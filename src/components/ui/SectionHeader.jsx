import { motion } from "framer-motion";
import LuxuryDivider from "./LuxuryDivider";

export default function SectionHeader({
  eyebrow,
  title,
  description,
  center = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: .7 }}
      className={`${center ? "text-center mx-auto" : ""} max-w-4xl mb-16`}
    >
      <p className="uppercase tracking-[6px] text-primary font-semibold">
        {eyebrow}
      </p>

      <h2 className="mt-5 text-4xl md:text-5xl font-bold text-secondary leading-tight">
        {title}
      </h2>

      <LuxuryDivider />

      <p className="mt-8 text-lg leading-8 text-gray-600">
        {description}
      </p>
    </motion.div>
  );
}
