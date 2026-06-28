import Hero from "../components/home/Hero";
import StatsSection from "../components/home/StatsSection";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Button from "../components/common/Button";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* About Preview */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-6 lg:px-12">

          <div className="max-w-3xl">
            <p className="mb-3 uppercase tracking-[5px] text-primary">
              About VMR Homes
            </p>

            <h2 className="text-4xl font-bold text-secondary md:text-5xl">
              Luxury Interiors Designed Around Your Lifestyle
            </h2>

            <p className="mt-8 text-lg leading-8 text-gray-600">
              At VMR Homes, we specialize in transforming ordinary spaces
              into extraordinary living experiences. From elegant modular
              kitchens and stylish wardrobes to premium living rooms,
              bedrooms, TV units, false ceilings, and pooja units,
              every design is crafted with precision and passion.
            </p>

            <div className="mt-10">
              <Button
                onClick={() => navigate("/about")}
                icon={<FaArrowRight />}
              >
                Learn More
              </Button>
            </div>
          </div>

        </div>
      </section>
      <StatsSection />
      <WhyChooseUs />	  

      {/* Services Preview */}
      <section className="bg-gray-50 py-24">
        <div className="container mx-auto px-6 lg:px-12">

          <div className="mb-14 text-center">

            <p className="uppercase tracking-[5px] text-primary">
              Our Services
            </p>

            <h2 className="mt-4 text-4xl font-bold text-secondary">
              Complete Home Interior Solutions
            </h2>

          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {[
              "Modular Kitchen",
              "Wardrobes",
              "Living Room",
              "Bedroom Interiors",
              "TV Units",
              "False Ceiling",
            ].map((service) => (

              <div
                key={service}
                className="rounded-2xl bg-white p-8 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <h3 className="mb-4 text-2xl font-semibold text-secondary">
                  {service}
                </h3>

                <p className="text-gray-600">
                  Premium quality materials with elegant finishes
                  customized to your home.
                </p>

              </div>

            ))}

          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary py-24 text-center text-white">

        <div className="container mx-auto px-6">

          <h2 className="text-4xl font-bold">
            Let's Design Your Dream Home
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
            Experience luxury interiors crafted with vision,
            built with soul, and tailored exclusively for you.
          </p>

          <div className="mt-10">

            <Button
              variant="light"
              href="tel:+919000318389"
            >
              Book Free Consultation
            </Button>

          </div>

        </div>

      </section>
    </>
  );
}
