import { motion } from "framer-motion";
import {
  FaClipboardList,
  FaDatabase,
  FaDiagramProject,
  FaHeadset,
  FaLaptopCode,
  FaMagnifyingGlassChart,
  FaMobileScreenButton,
  FaPenRuler,
} from "react-icons/fa6";

import { staggerContainer, revealUp } from "../variants";

const serviceData = [
  {
    Icon: FaLaptopCode,
    title: "Web Development",
    description:
      "Scalable, modern, and responsive web applications tailored to your goals.",
  },
  {
    Icon: FaMobileScreenButton,
    title: "Mobile App Development",
    description:
      "Cross-platform mobile experiences with performance and polish.",
  },
  {
    Icon: FaMagnifyingGlassChart,
    title: "SEO",
    description:
      "Technical and content-focused optimization for search visibility.",
  },
  {
    Icon: FaDatabase,
    title: "Database Management",
    description:
      "Secure, optimized data layers designed to grow with your product.",
  },
  {
    Icon: FaDiagramProject,
    title: "System Design",
    description:
      "Clear architecture for maintainable, high-throughput systems.",
  },
  {
    Icon: FaClipboardList,
    title: "QA & Testing",
    description:
      "Rigorous validation so releases ship with confidence.",
  },
  {
    Icon: FaHeadset,
    title: "Tech & IT Support",
    description:
      "Practical troubleshooting and dependable technical guidance.",
  },
  {
    Icon: FaPenRuler,
    title: "UI/UX Design",
    description:
      "Interfaces that feel intuitive, accessible, and on-brand.",
  },
];

const ServiceSlider = () => {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-4"
    >
      {serviceData.map((item) => (
        <motion.article
          key={item.title}
          variants={revealUp}
          className="group relative flex min-h-[168px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-primary/40 p-5 shadow-[0_4px_24px_-12px_rgba(0,0,0,0.5)] transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-[0_12px_36px_-14px_rgba(241,48,36,0.18)] sm:min-h-[178px] sm:p-6"
        >
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden
          />
          <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-xl text-accent transition-colors duration-300 group-hover:bg-accent/20 sm:h-12 sm:w-12 sm:text-2xl">
            <item.Icon aria-hidden className="shrink-0" />
          </div>
          <h3 className="text-base font-semibold leading-snug text-white sm:text-[17px]">
            {item.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-white/55 sm:text-[15px]">
            {item.description}
          </p>
        </motion.article>
      ))}
    </motion.div>
  );
};

export default ServiceSlider;
