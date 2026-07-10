import SectionContainer from "../ui/SectionContainer";
import PrimaryButton from "../ui/PrimaryButton";

export default function GalleryCTA() {
  return (
    <section className="bg-secondary py-24 text-white">

      <SectionContainer>

        <div className="mx-auto max-w-4xl text-center">

          <h2 className="text-4xl font-bold md:text-5xl">
            Inspired by Our Work?
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-300">
            Let's transform your home into a luxurious living space with
            elegant interiors crafted especially for you.
          </p>

          <div className="mt-10">
            <PrimaryButton to="/contact">
              Book Free Consultation
            </PrimaryButton>
          </div>

        </div>

      </SectionContainer>

    </section>
  );
}
