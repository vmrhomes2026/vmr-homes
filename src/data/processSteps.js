import {
  FaComments,
  FaDraftingCompass,
  FaBoxes,
  FaTools,
  FaHandshake,
} from "react-icons/fa";

const processSteps = [
  {
    id: 1,
    number: "01",
    icon: FaComments,
    title: "Consultation",
    description:
      "We begin by understanding your vision, lifestyle, budget, and functional requirements to create a personalized design plan.",
  },
  {
    id: 2,
    number: "02",
    icon: FaDraftingCompass,
    title: "Design & Planning",
    description:
      "Our designers prepare detailed layouts, 3D concepts, and material selections to bring your dream home to life.",
  },
  {
    id: 3,
    number: "03",
    icon: FaBoxes,
    title: "Material Selection",
    description:
      "Choose from premium-quality materials, finishes, laminates, colors, and accessories that suit your taste.",
  },
  {
    id: 4,
    number: "04",
    icon: FaTools,
    title: "Execution",
    description:
      "Our experienced craftsmen manufacture and install every element with precision and strict quality control.",
  },
  {
    id: 5,
    number: "05",
    icon: FaHandshake,
    title: "Project Handover",
    description:
      "After thorough quality checks, we hand over your beautifully finished interiors, ready for you to enjoy.",
  },
];

export default processSteps;
