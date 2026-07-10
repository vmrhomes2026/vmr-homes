import testimonials from "../../data/testimonials";
import SectionContainer from "../ui/SectionContainer";
import SectionHeader from "../ui/SectionHeader";

export default function VideoTestimonials() {
  return (
    <section className="bg-white py-24">
      <SectionContainer>

        <SectionHeader
          eyebrow="Video Reviews"
          title="Real Experiences From Our Clients"
          description="Watch our customers share their journey with VMR Homes."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {testimonials.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-3xl bg-gray-100 shadow-xl"
            >
              <video
                controls
                preload="metadata"
                className="w-full rounded-t-3xl"
              >
                <source src={item.video} type="video/mp4" />
              </video>

              <div className="p-6">
                <h3 className="text-xl font-bold">{item.name}</h3>

                <p className="mt-2 text-gray-500">
                  {item.location}
                </p>
              </div>
            </div>
          ))}

        </div>

      </SectionContainer>
    </section>
  );
}
