import { motion } from "framer-motion";

export default function ContactInfoCard({
  icon: Icon,
  title,
  value,
  href,
}) {
  return (
    <motion.a
      whileHover={{ y: -8 }}
      href={href}
      className="block rounded-3xl bg-white p-8 text-center shadow-xl transition hover:shadow-2xl"
    >
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white">
        <Icon size={28} />
      </div>

      <h3 className="mb-3 text-xl font-bold text-secondary">
        {title}
      </h3>

      <p className="text-gray-600 break-words">
        {value}
      </p>
    </motion.a>
  );
}
