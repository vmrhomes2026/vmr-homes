import AboutHero from "../components/about/AboutHero";
import CompanyStory from "../components/about/CompanyStory";
import MissionVision from "../components/about/MissionVision";
import WhyChooseSection from "../components/about/WhyChooseSection";

export default function About() {
  return (
    <>
      <AboutHero
        title="About VMR Homes"
        subtitle="Crafted with Vision — Built with Soul"
      />

      <CompanyStory />

      <MissionVision />

      <WhyChooseSection />	  

    </>
  );
}
