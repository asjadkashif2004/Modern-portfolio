import { motion } from "framer-motion";

import Bulb from "../../components/Bulb";
import Circles from "../../components/Circles";
import ServiceSlider from "../../components/ServiceSlider";
import { fadeIn } from "../../variants";

const Services = () => {
  return (
    <div className="relative min-h-full w-full bg-primary/30 py-20 sm:py-24 xl:py-28 pb-28 xl:pb-20">
      <Circles />
      <div className="container relative z-10 mx-auto max-w-[1280px] px-4 sm:px-5">
        <div className="flex flex-col gap-10 xl:flex-row xl:items-start xl:gap-12 2xl:gap-16">
          <header className="shrink-0 text-center xl:w-[min(100%,280px)] xl:text-left 2xl:w-[300px]">
            <motion.h2
              variants={fadeIn("up", 0.2)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="h2 text-balance xl:mt-0"
            >
              My services <span className="text-accent">.</span>
            </motion.h2>
            <motion.p
              variants={fadeIn("up", 0.35)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="mx-auto mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-white/65 sm:text-base xl:mx-0"
            >
              End-to-end delivery across web, mobile, data, and design — from
              first prototype to production-ready systems, with performance and
              clarity in mind.
            </motion.p>
          </header>

          <motion.div
            variants={fadeIn("up", 0.45)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="min-w-0 flex-1 xl:pt-1"
          >
            <ServiceSlider />
          </motion.div>
        </div>
      </div>
      <Bulb />
    </div>
  );
};

export default Services;
