import SectionContainer from "../ui/SectionContainer";
import PrimaryButton from "../ui/PrimaryButton";

export default function TestimonialsCTA() {
  return (
    <section className="bg-secondary py-24 text-center text-white">

      <SectionContainer>

        <h2 className="text-5xl font-bold">
          Ready to Join Our Happy Clients?
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-300">
          Let VMR Homes transform your home into a luxurious and functional living space.
        </p>

        <div className="mt-10">
          <PrimaryButton to="/contact">
            Book Free Consultation
          </PrimaryButton>
        </div>

      </SectionContainer>

    </section>
  );
}
