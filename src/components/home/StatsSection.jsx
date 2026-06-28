import stats from "../../data/stats";
import StatCard from "./StatCard";

export default function StatsSection() {
  return (
    <section className="bg-gray-100 py-24">
      <div className="container mx-auto px-6 lg:px-12">

        <div className="mb-16 text-center">
          <p className="uppercase tracking-[5px] text-primary">
            Our Achievements
          </p>

          <h2 className="mt-4 text-4xl font-bold text-secondary">
            Trusted by Families Across Hyderabad
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {stats.map((item) => (
            <StatCard
              key={item.id}
              number={item.number}
              suffix={item.suffix}
              title={item.title}
            />
          ))}

        </div>
      </div>
    </section>
  );
}
