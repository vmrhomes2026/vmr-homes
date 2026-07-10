import { motion } from "framer-motion";

export default function BenefitItem({ icon: Icon, title }) {
  return (
    <motion.div
      whileHover={{ x: 8 }}
      className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-md transition duration-300 hover:shadow-lg"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white">
        <Icon size={20} />
      </div>

      <h4 className="text-lg font-semibold text-secondary">
        {title}
      </h4>
    </motion.div>
  );
}
