import processSteps from "../../data/processSteps";

import SectionContainer from "../ui/SectionContainer";
import SectionHeader from "../ui/SectionHeader";

import ProcessStep from "./ProcessStep";

export default function ProcessTimeline() {
  return (
    <section className="bg-white py-24">
      <SectionContainer>

        <SectionHeader
          eyebrow="Our Process"
          title="From Dream To Reality"
          description="Every VMR Homes project follows a well-defined process that ensures exceptional quality, timely delivery, and complete customer satisfaction."
        />

        <div className="relative">

          {/* Desktop Timeline Line */}
          <div className="absolute left-0 right-0 top-8 hidden h-1 bg-primary/20 lg:block"></div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step) => (
              <ProcessStep
                key={step.id}
                number={step.number}
                icon={step.icon}
                title={step.title}
                description={step.description}
              />
            ))}
          </div>

        </div>

      </SectionContainer>
    </section>
  );
}
