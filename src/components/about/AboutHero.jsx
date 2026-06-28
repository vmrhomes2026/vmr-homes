import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function AboutHero({
  title = "About Us",
  subtitle = "Crafting Elegant Interiors That Feel Like Home",
  backgroundImage = "/images/hero/hero4.jpeg",
}) {
  return (
    <section
      className="relative flex h-[60vh] min-h-[450px] items-center justify-center overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/60"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 uppercase tracking-[5px] text-yellow-400"
        >
          VMR Homes
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl font-bold md:text-6xl"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mx-auto mt-6 max-w-3xl text-lg text-gray-200"
        >
          {subtitle}
        </motion.p>

        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 flex items-center justify-center gap-2 text-sm"
        >
          <Link
            to="/"
            className="hover:text-yellow-400 transition"
          >
            Home
          </Link>

          <span>/</span>

          <span className="text-yellow-400">
            {title}
          </span>
        </motion.div>

      </div>
    </section>
  );
}
