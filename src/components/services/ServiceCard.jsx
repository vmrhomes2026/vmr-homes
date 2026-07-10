import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import PrimaryButton from "../ui/PrimaryButton";

export default function ServiceCard({
  title,
  description,
  image,
  icon: Icon,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{
        y: -12,
        scale: 1.02,
      }}
      className="group overflow-hidden rounded-3xl bg-white shadow-xl transition-all duration-500 hover:shadow-2xl"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">

        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>

        {/* Icon */}
        <motion.div
          whileHover={{ rotate: 360, scale: 1.1 }}
          transition={{ duration: 0.6 }}
          className="absolute bottom-6 left-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-lg"
        >
          <Icon size={28} />
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-8">

        {/* Gold Accent */}
        <div className="mb-6 h-1 w-20 rounded-full bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-300"></div>

        <h3 className="mb-4 text-2xl font-bold text-secondary transition-colors duration-300 group-hover:text-primary">
          {title}
        </h3>

        <p className="mb-8 leading-7 text-gray-600">
          {description}
        </p>

        <PrimaryButton to="/contact">
          Get Free Quote
          <FaArrowRight className="ml-3" />
        </PrimaryButton>

      </div>
    </motion.div>
  );
}
