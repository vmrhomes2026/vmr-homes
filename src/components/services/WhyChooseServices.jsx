import SectionContainer from "../ui/SectionContainer";
import SectionHeader from "../ui/SectionHeader";
import AnimatedCounter from "../ui/AnimatedCounter";
import PrimaryButton from "../ui/PrimaryButton";

import company from "../../data/company";
import serviceBenefits from "../../data/serviceBenefits";

import BenefitItem from "./BenefitItem";

export default function WhyChooseServices() {
  return (
    <section className="bg-gray-50 py-24">
      <SectionContainer>

        <SectionHeader
          eyebrow="Why Choose VMR Homes"
          title="Built Around Quality, Trust & Craftsmanship"
          description="Every project we undertake reflects our commitment to excellence, innovative design, and complete customer satisfaction."
        />

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left Image */}
          <div>
            <img
              src="/images/hero/hero12.jpeg"
              alt="Luxury Interior"
              loading="lazy"
              className="rounded-3xl shadow-2xl"
            />
          </div>

          {/* Right Content */}
          <div>

            <div className="grid gap-4">
              {serviceBenefits.map((item) => (
                <BenefitItem
                  key={item.id}
                  icon={item.icon}
                  title={item.title}
                />
              ))}
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4">

              <AnimatedCounter
                end={company.stats.projects}
                suffix="+"
                label="Projects"
              />

              <AnimatedCounter
                end={company.stats.clients}
                suffix="+"
                label="Clients"
              />

              <AnimatedCounter
                end={company.stats.experience}
                suffix="+"
                label="Years"
              />

            </div>

            <div className="mt-10">
              <PrimaryButton to="/contact">
                Get Free Consultation
              </PrimaryButton>
            </div>

          </div>

        </div>

      </SectionContainer>
    </section>
  );
}
