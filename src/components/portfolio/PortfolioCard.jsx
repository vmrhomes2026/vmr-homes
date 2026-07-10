import { motion } from "framer-motion";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function PortfolioCard({ project }) {
  return (
    <motion.div
      layout
      whileHover={{ y: -10 }}
      className="group overflow-hidden rounded-3xl bg-white shadow-xl"
    >
      <div className="relative h-72 overflow-hidden">

        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        <div className="absolute bottom-6 left-6 right-6 text-white">
          <span className="rounded-full bg-primary px-4 py-1 text-xs">
            {project.category}
          </span>

          <h3 className="mt-4 text-2xl font-bold">
            {project.title}
          </h3>

          <p className="mt-2 flex items-center gap-2 text-sm">
            <FaMapMarkerAlt />
            {project.location}
          </p>
        </div>

      </div>
    </motion.div>
  );
}
