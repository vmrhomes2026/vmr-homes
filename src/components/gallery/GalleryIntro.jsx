import SectionContainer from "../ui/SectionContainer";
import SectionHeader from "../ui/SectionHeader";

export default function GalleryIntro() {
  return (
    <section className="py-20 bg-white">
      <SectionContainer>

        <SectionHeader
          eyebrow="Gallery"
          title="Luxury Spaces Designed for Modern Living"
          description="Every image showcases our passion for premium interiors, attention to detail, and commitment to creating elegant homes."
        />

      </SectionContainer>
    </section>
  );
}
