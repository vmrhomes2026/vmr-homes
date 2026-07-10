import SectionContainer from "../ui/SectionContainer";

export default function GoogleMap() {
  return (
    <section className="pb-24">
      <SectionContainer>

        <div className="overflow-hidden rounded-3xl shadow-xl">

          <iframe
            title="VMR Homes Location"
            src="https://maps.google.com/maps?q=Kapra%20Hyderabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="500"
            loading="lazy"
            allowFullScreen
          />

        </div>

      </SectionContainer>
    </section>
  );
}
