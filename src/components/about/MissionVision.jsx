import missionVision from "../../data/missionVision";
import MissionCard from "./MissionCard";

export default function MissionVision() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="container mx-auto px-6 lg:px-12">

        <div className="mb-16 text-center">

          <p className="uppercase tracking-[5px] text-primary">
            Our Purpose
          </p>

          <h2 className="mt-4 text-4xl font-bold text-secondary md:text-5xl">
            Building Beautiful Spaces With Passion
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600">
            Every project we undertake is driven by creativity,
            quality, and a commitment to exceeding our customers'
            expectations.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {missionVision.map((item) => (
            <MissionCard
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
