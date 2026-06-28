import { motion } from "framer-motion";
import {
  FaHome,
  FaAward,
  FaUsers,
} from "react-icons/fa";

export default function CompanyStory() {
  return (
    <section className="bg-white py-24">
      <div className="container mx-auto px-6 lg:px-12">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="/images/hero/hero13.jpeg"
              alt="VMR Homes Completed Interior Project"
              className="h-[550px] w-full rounded-3xl object-cover shadow-2xl"
	      loading="lazy"
            />

            {/* Experience Card */}
            <div className="absolute -bottom-8 -right-8 rounded-2xl bg-primary p-8 text-white shadow-xl">
              <h2 className="text-4xl font-bold">4+</h2>
              <p>Years Experience</p>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="uppercase tracking-[5px] text-primary">
              Our Story
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight text-secondary md:text-5xl">
              Transforming Houses Into Beautiful Homes
            </h2>

            <p className="mt-8 text-lg leading-8 text-gray-600">
              At <strong>VMR Homes</strong>, we believe every home should
              reflect the personality and lifestyle of its owner.
              We specialize in creating luxurious, functional, and
              timeless interiors that combine aesthetics with comfort.
            </p>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              Whether it's a modular kitchen, elegant wardrobes,
              TV units, false ceilings, pooja units, bedrooms,
              or complete home interiors, our experienced team
              delivers exceptional craftsmanship with attention
              to every detail.
            </p>

            {/* Highlights */}
            <div className="mt-12 grid gap-6 sm:grid-cols-3">

              <div className="text-center">
                <FaHome className="mx-auto text-4xl text-primary" />
                <h3 className="mt-3 font-semibold">
                  Luxury Designs
                </h3>
              </div>

              <div className="text-center">
                <FaAward className="mx-auto text-4xl text-primary" />
                <h3 className="mt-3 font-semibold">
                  Premium Quality
                </h3>
              </div>

              <div className="text-center">
                <FaUsers className="mx-auto text-4xl text-primary" />
                <h3 className="mt-3 font-semibold">
                  Happy Families
                </h3>
              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
