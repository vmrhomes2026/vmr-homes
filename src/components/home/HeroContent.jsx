import { motion } from "framer-motion";
import { FaArrowRight, FaPhoneAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import Button from "../common/Button";

export default function HeroContent() {
  const navigate = useNavigate();

  return (
    <div className="relative z-20 flex min-h-screen items-center">
      <div className="container mx-auto px-6 lg:px-12">

        {/* Small Heading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-lg uppercase tracking-[6px] text-yellow-400"
        >
          Luxury Interior Design
        </motion.p>

        {/* Company Name */}
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="max-w-4xl text-5xl font-extrabold leading-tight text-white md:text-7xl"
        >
          VMR Homes
        </motion.h1>

        {/* Tagline */}
        <motion.h2
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-5 text-2xl font-semibold text-yellow-300 md:text-4xl"
        >
          Crafted with Vision — Built with Soul
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-8 max-w-2xl text-lg leading-8 text-gray-200"
        >
          Transform your home into a masterpiece with bespoke interiors,
          modular kitchens, wardrobes, TV units, false ceilings,
          pooja units, living rooms, and elegant bedroom designs
          crafted exclusively for your lifestyle.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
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

      </div>
    </div>
  );
}
