import { motion } from "framer-motion";

import ParticlesContainer from "../components/ParticlesContainer";
import ProjectsBtn from "../components/ProjectsBtn";
import Avatar from "../components/Avatar";

import { fadeIn, staggerContainer, revealUp } from "../variants";

const Home = () => {
  return (
    <div className="relative min-h-full min-h-[100dvh] overflow-x-hidden bg-primary/60 pb-28 xl:pb-8">
      <div className="w-full min-h-[100dvh] bg-gradient-to-r from-primary/10 via-black/30 to-black/10">
        <div className="mx-auto flex h-full min-h-[100dvh] max-w-full flex-col justify-center px-4 pb-8 pt-24 text-center sm:px-5 sm:pt-28 xl:container xl:min-h-0 xl:pb-12 xl:pt-40 xl:text-left">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="relative z-10 max-w-full"
          >
            <motion.h1
              variants={revealUp}
              className="h1 max-w-[22ch] mx-auto xl:mx-0 transition-[text-shadow] duration-500 hover:[text-shadow:0_0_40px_rgba(241,48,36,0.12)]"
            >
              Visually Driven <br /> and{" "}
              <span className="text-accent">Technically Built</span>
            </motion.h1>

            <motion.p
              variants={revealUp}
              className="max-w-sm sm:max-w-lg xl:max-w-xl mx-auto xl:mx-0 mb-8 sm:mb-10 xl:mb-14 text-[15px] sm:text-base leading-relaxed sm:leading-[1.85] text-white/65"
            >
              I&apos;m a Full Stack Web &amp; Mobile App Developer focused on
              scalable, optimized products — Laravel, React, Flutter, Firebase,
              and modern tooling — with clean architecture and polished UX.
              I&apos;m drawn to AI/ML, intelligent systems, and thoughtful UI/UX
              and branding that make products feel as good as they perform.
            </motion.p>

            <motion.div
              variants={revealUp}
              className="flex justify-center xl:hidden relative"
            >
              <ProjectsBtn />
            </motion.div>
            <motion.div
              variants={revealUp}
              className="hidden xl:flex"
            >
              <ProjectsBtn />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="w-full max-w-[100vw] xl:w-[1280px] xl:max-w-none h-[52%] min-h-[280px] sm:h-[56%] lg:h-[62%] xl:h-full absolute right-0 bottom-0 pointer-events-none xl:pointer-events-auto">
        <div
          role="img"
          className="bg-none xl:bg-explosion xl:bg-cover xl:bg-right xl:bg-no-repeat w-full h-full absolute mix-blend-color-dodge translate-z-0 opacity-80 xl:opacity-100"
          aria-hidden
        />

        <ParticlesContainer />

        <motion.div
          variants={fadeIn("up", 0.35)}
          initial="hidden"
          animate="show"
          exit="hidden"
          transition={{ duration: 1, ease: "easeInOut" }}
          className="w-full h-full max-w-[min(100vw,737px)] max-h-[min(70vh,678px)] xl:max-w-[737px] xl:max-h-[678px] absolute left-1/2 -translate-x-1/2 xl:left-auto xl:translate-x-0 -bottom-28 sm:-bottom-24 lg:bottom-0 lg:right-[4%] xl:right-[8%] pointer-events-none select-none"
        >
          <Avatar />
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
