import SectionContainer from "../ui/SectionContainer";
import SectionHeader from "../ui/SectionHeader";

export default function PortfolioIntro() {
  return (
    <section className="py-20 bg-white">
      <SectionContainer>

        <SectionHeader
          eyebrow="Our Work"
          title="Spaces Crafted with Vision & Built with Soul"
          description="Every project reflects our commitment to luxury, quality, and thoughtful design. Explore a selection of our completed interiors across Hyderabad."
        />

      </SectionContainer>
    </section>
  );
}
