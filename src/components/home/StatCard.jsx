import CountUp from "react-countup";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function StatCard({ number, suffix, title }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="rounded-2xl bg-white p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
    >
      <h2 className="text-5xl font-bold text-primary">
        {inView && (
          <CountUp
            end={number}
            duration={2}
          />
        )}
        {suffix}
      </h2>

      <p className="mt-4 text-lg text-gray-600">
        {title}
      </p>
    </motion.div>
  );
}
