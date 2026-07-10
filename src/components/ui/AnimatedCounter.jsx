import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export default function AnimatedCounter({
  end,
  suffix,
  label,
}) {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });

  return (
    <div
      ref={ref}
      className="rounded-3xl bg-white p-8 text-center shadow-lg"
    >
      <h3 className="text-5xl font-bold text-primary">

        {inView && (
          <CountUp
            end={end}
            duration={2}
          />
        )}

        {suffix}

      </h3>

      <p className="mt-3 text-gray-600">
        {label}
      </p>

    </div>
  );
}
