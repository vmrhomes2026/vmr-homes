import AboutHero from "../components/about/AboutHero";
import ServicesIntro from "../components/services/ServicesIntro";
import ServicesGrid from "../components/services/ServicesGrid";
import ProcessTimeline from "../components/services/ProcessTimeline";
import WhyChooseServices from "../components/services/WhyChooseServices";

export default function Services() {
  return (
    <>
      <AboutHero
        title="Our Services"
        subtitle="Luxury Interior Solutions Tailored for Your Home"
      />

      <ServicesIntro />

      <ServicesGrid />

      <ProcessTimeline />

      <WhyChooseServices />
    </>
  );
}
