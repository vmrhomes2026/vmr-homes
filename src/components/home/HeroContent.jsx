import { motion } from "framer-motion";
import { FaArrowRight, FaPhoneAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import Button from "../common/Button";

export default function HeroContent() {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-6 lg:px-12">
      <div className="max-w-3xl min-h-[75vh] flex flex-col justify-center">

        {/* Luxury Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="uppercase tracking-[8px] text-primary text-sm md:text-base font-medium"
        >
          Luxury Interior Design
        </motion.p>

        {/* Company Name */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-5 font-heading font-bold leading-tight"
        >
          <span
            className="
              text-5xl
              md:text-6xl
              lg:text-7xl
              bg-gradient-to-r
              from-yellow-300
              via-yellow-500
              to-amber-700
              bg-clip-text
              text-transparent
            "
          >
            VMR
          </span>

          <span
            className="ml-3 text-4xl md:text-5xl lg:text-6xl font-medium"
            style={{ color: "#E9DFC8" }}
          >
            Homes
          </span>
        </motion.h1>

        {/* Elegant Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-3 mt-8"
        >
          <div className="w-14 h-px bg-primary"></div>

          <div className="w-2 h-2 rounded-full bg-primary"></div>

          <div className="w-14 h-px bg-primary"></div>
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-8"
        >
          <h2
            className="font-heading text-2xl md:text-4xl leading-tight"
            style={{ color: "#DDD2BC" }}
          >
            Crafted with Vision
          </h2>

          <h2 className="font-heading text-2xl md:text-4xl text-primary mt-2">
            Built with Soul
          </h2>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 max-w-2xl text-lg leading-8 text-gray-400"
        >
          Transform your home into timeless interiors with bespoke designs,
          modular kitchens, luxurious wardrobes, TV units, elegant false
          ceilings, handcrafted pooja units, and sophisticated living spaces
          that perfectly blend comfort, functionality, and enduring beauty.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-10 flex flex-wrap gap-5"
        >
          <Button
            onClick={() => navigate("/portfolio")}
            icon={<FaArrowRight />}
          >
            Explore Portfolio
          </Button>

          <Button
            variant="secondary"
            href="tel:+919000318389"
            icon={<FaPhoneAlt />}
          >
            Call Now
          </Button>
        </motion.div>

        {/* Premium Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 grid grid-cols-3 max-w-xl gap-8"
        >
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-primary">
              60+
            </h3>

            <p className="mt-2 text-sm uppercase tracking-wider text-gray-400">
              Projects
            </p>
          </div>

          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-primary">
              60+
            </h3>

            <p className="mt-2 text-sm uppercase tracking-wider text-gray-400">
              Happy Clients
            </p>
          </div>

          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-primary">
              4+
            </h3>

            <p className="mt-2 text-sm uppercase tracking-wider text-gray-400">
              Years Experience
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
