import { motion } from "framer-motion";

export default function GalleryCard({ image }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="group overflow-hidden rounded-2xl shadow-xl"
    >
      <img
        src={image}
        alt="VMR Homes Interior"
        loading="lazy"
        className="h-80 w-full object-cover transition duration-700 group-hover:scale-110"
      />
    </motion.div>
  );
}
