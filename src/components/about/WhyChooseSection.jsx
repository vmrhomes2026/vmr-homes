import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

import aboutFeatures from "../../data/aboutFeatures";
import AboutFeatureCard from "./AboutFeatureCard";

export default function WhyChooseSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#fcfbf8] to-white py-24"
    >
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(#B68D40 1px, transparent 1px)",
            backgroundSize: "35px 35px",
          }}
        />
      </div>

      <div className="relative container mx-auto px-6 lg:px-12">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-16 max-w-4xl text-center"
        >
          <p className="uppercase tracking-[6px] text-primary font-semibold">
            Why Choose VMR Homes
          </p>

          <h2 className="mt-5 text-4xl font-bold leading-tight text-secondary md:text-5xl">
            Luxury Interior Solutions
            <br />
            Designed Around Your Lifestyle
          </h2>

          {/* Luxury Divider */}

          <div className="mt-8 flex items-center justify-center">

            <div className="h-[2px] w-20 bg-yellow-500"></div>

            <div className="mx-3 h-3 w-3 rounded-full bg-yellow-500"></div>

            <div className="h-[2px] w-20 bg-yellow-500"></div>

          </div>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-600">
            At VMR Homes, we transform ordinary spaces into elegant living
            environments using innovative designs, premium materials, expert
            craftsmanship, and complete transparency throughout every stage of
            the project.
          </p>
        </motion.div>

        {/* Achievement Counters */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 grid gap-8 md:grid-cols-3"
        >
          {/* Projects */}

          <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
            <h3 className="text-5xl font-bold text-primary">
              {inView && <CountUp end={60} duration={2} />}+
            </h3>

            <p className="mt-3 text-gray-600">
              Projects Completed
            </p>
          </div>

          {/* Clients */}

          <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
            <h3 className="text-5xl font-bold text-primary">
              {inView && <CountUp end={60} duration={2} />}+
            </h3>

            <p className="mt-3 text-gray-600">
              Happy Families
            </p>
          </div>

          {/* Experience */}

          <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
            <h3 className="text-5xl font-bold text-primary">
              {inView && <CountUp end={4} duration={2} />}+
            </h3>

            <p className="mt-3 text-gray-600">
              Years of Experience
            </p>
          </div>
        </motion.div>

        {/* Feature Cards */}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {aboutFeatures.map((item) => (
            <AboutFeatureCard
              key={item.id}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
