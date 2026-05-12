import { motion } from "framer-motion";

import Bulb from "../../components/Bulb";
import Circles from "../../components/Circles";
import WorkSlider from "../../components/WorkSlider";
import { fadeIn } from "../../variants";

const Work = () => {
  return (
    <div className="relative min-h-full w-full bg-primary/30 py-20 sm:py-24 xl:py-28 pb-28 xl:pb-20">
      <Circles />
      <div className="container relative z-10 mx-auto max-w-[1280px] px-4 sm:px-5">
        <div className="flex flex-col gap-10 xl:flex-row xl:items-start xl:gap-12">
          <header className="shrink-0 text-center xl:w-[min(100%,320px)] xl:text-left">
            <motion.h2
              variants={fadeIn("up", 0.2)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="h2 text-balance xl:mt-0"
            >
              My work <span className="text-accent">.</span>
            </motion.h2>
            <motion.div
              variants={fadeIn("up", 0.35)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="mx-auto mt-4 max-w-md space-y-4 text-pretty text-[15px] leading-relaxed text-white/65 sm:text-base xl:mx-0"
            >
              <p>
                I design and develop modern, scalable web and mobile applications
                that turn ideas into real, working products. My work focuses on
                clean UI, strong system architecture, and optimized performance
                to deliver smooth and reliable user experiences.
              </p>
              <p>
                From full-stack platforms to mobile apps and AI-driven solutions,
                I build practical, production-ready projects using modern
                technologies with attention to detail, usability, and efficiency.
              </p>
            </motion.div>
          </header>

          <motion.div
            variants={fadeIn("down", 0.5)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="min-w-0 flex-1 xl:pt-1"
          >
            <WorkSlider />
          </motion.div>
        </div>
      </div>
      <Bulb />
    </div>
  );
};

export default Work;
