import AnimatedCounter from "../ui/AnimatedCounter";
import SectionContainer from "../ui/SectionContainer";
import SectionHeader from "../ui/SectionHeader";
import company from "../../data/company";

export default function ClientStats() {
  return (
    <section className="bg-white py-24">
      <SectionContainer>
        <SectionHeader
          eyebrow="Our Achievements"
          title="Trusted by Families Across Hyderabad"
          description="Every completed project reflects our commitment to quality and customer satisfaction."
        />

        <div className="grid gap-8 text-center md:grid-cols-3">
          <AnimatedCounter
            end={company.stats.projects}
            suffix="+"
            label="Projects Completed"
          />

          <AnimatedCounter
            end={company.stats.clients}
            suffix="+"
            label="Happy Clients"
          />

          <AnimatedCounter
            end={company.stats.experience}
            suffix="+"
            label="Years Experience"
          />
        </div>
      </SectionContainer>
    </section>
  );
}
