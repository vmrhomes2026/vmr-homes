import services from "../../data/services";

import SectionContainer from "../ui/SectionContainer";
import SectionHeader from "../ui/SectionHeader";

import ServiceCard from "./ServiceCard";

export default function ServicesGrid() {
  return (
    <section className="bg-gray-50 py-24">
      <SectionContainer>
        <SectionHeader
          eyebrow="Our Expertise"
          title="Interior Design Services Crafted For Modern Living"
          description="From luxurious home interiors to custom modular kitchens and elegant wardrobes, VMR Homes offers complete interior solutions designed with precision, creativity, and premium craftsmanship."
        />

        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              image={service.image}
              icon={service.icon}
            />
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
