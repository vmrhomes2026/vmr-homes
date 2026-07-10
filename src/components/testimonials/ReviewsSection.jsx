import testimonials from "../../data/testimonials";

import SectionContainer from "../ui/SectionContainer";
import SectionHeader from "../ui/SectionHeader";
import ReviewCard from "./ReviewCard";

export default function ReviewsSection() {
  return (
    <section className="bg-gray-50 py-24">

      <SectionContainer>

        <SectionHeader
          eyebrow="Customer Reviews"
          title="Trusted by Families Across Hyderabad"
          description="Our clients are our biggest advocates."
        />

        <div className="grid gap-8 lg:grid-cols-3">

          {testimonials.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
            />
          ))}

        </div>

      </SectionContainer>

    </section>
  );
}
