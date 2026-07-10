import PortfolioHero from "../components/portfolio/PortfolioHero";
import PortfolioIntro from "../components/portfolio/PortfolioIntro";
import PortfolioGrid from "../components/portfolio/PortfolioGrid";
import PortfolioCTA from "../components/portfolio/PortfolioCTA";

export default function Portfolio() {
  return (
    <>
      <PortfolioHero />

      <PortfolioIntro />

      <PortfolioGrid />

      <PortfolioCTA />
    </>
  );
}
