import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import portfolio from "../../data/portfolio";

import SectionContainer from "../ui/SectionContainer";
import PortfolioFilter from "./PortfolioFilter";
import PortfolioCard from "./PortfolioCard";

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(portfolio.map((item) => item.category)),
    ];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return portfolio;

    return portfolio.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <section className="bg-gray-50 py-24">
      <SectionContainer>

        <PortfolioFilter
          categories={categories}
          active={activeCategory}
          setActive={setActiveCategory}
        />

        <motion.div
          layout
          className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{
                  opacity: 0,
                  scale: 0.8,
                }}
                transition={{ duration: 0.3 }}
              >
                <PortfolioCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </SectionContainer>
    </section>
  );
}
