import features from "../../data/features";
import FeatureCard from "./FeatureCard";

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-24">
      <div className="container mx-auto px-6 lg:px-12">

        <div className="mb-16 text-center">
          <p className="uppercase tracking-[5px] text-primary">
            Why Choose VMR Homes
          </p>

          <h2 className="mt-4 text-4xl font-bold text-secondary">
            Bringing Luxury Interiors to Life
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600">
            We combine innovative design, quality craftsmanship,
            premium materials, and personalized service to create
            interiors that truly feel like home.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
