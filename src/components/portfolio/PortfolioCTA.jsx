import SectionContainer from "../ui/SectionContainer";
import PrimaryButton from "../ui/PrimaryButton";
import company from "../../data/company";

export default function PortfolioCTA() {
  return (
    <section className="relative overflow-hidden bg-secondary py-24 text-white">

      <div className="absolute inset-0">
        <img
          src="/images/hero/hero11.jpeg"
          alt="Luxury Interior"
          className="h-full w-full object-cover opacity-20"
        />
      </div>

      <SectionContainer className="relative z-10">

        <div className="mx-auto max-w-4xl text-center">

          <p className="uppercase tracking-[6px] text-primary font-semibold">
            Let's Build Your Dream Home
          </p>

          <h2 className="mt-6 text-4xl font-bold md:text-5xl">
            Ready To Transform Your Home?
          </h2>

          <p className="mt-6 text-lg text-gray-300 leading-8">
            From concept to completion, VMR Homes delivers premium
            interiors crafted with precision, elegance, and passion.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">

            <PrimaryButton to="/contact">
              Request Free Consultation
            </PrimaryButton>

            <a
              href={`tel:${company.phone}`}
              className="rounded-full border border-white px-8 py-4 font-semibold transition hover:bg-white hover:text-secondary"
            >
              {company.phone}
            </a>

          </div>

        </div>

      </SectionContainer>

    </section>
  );
}
