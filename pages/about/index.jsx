import { motion } from "framer-motion";
import { useState } from "react";
import {
  FaCss3,
  FaFigma,
  FaHtml5,
  FaJs,
  FaReact,
  FaLaravel,
} from "react-icons/fa";
import {
  SiAdobephotoshop,
  SiAdobexd,
  SiAmazonaws,
  SiC,
  SiCplusplus,
  SiDart,
  SiFirebase,
  SiFlutter,
  SiFramer,
  SiGit,
  SiGithub,
  SiJavascript,
  SiMicrosoftazure,
  SiMongodb,
  SiMysql,
  SiNeo4J,
  SiNextdotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiSupabase,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";

import Avatar from "../../components/Avatar";
import Circles from "../../components/Circles";
import { fadeIn } from "../../variants";

export const aboutData = [
  {
    title: "skills",
    info: [
      {
        title: "Web Development",
        icons: [
          FaHtml5,
          FaCss3,
          FaJs,
          FaReact,
          SiNextdotjs,
          SiFramer,
          FaLaravel,
        ],
      },
      {
        title: "UI/UX Design",
        icons: [FaFigma, SiAdobexd, SiAdobephotoshop],
      },
      {
        title: "Mobile App Development",
        icons: [SiFlutter, TbBrandReactNative],
      },
      {
        title: "Databases",
        icons: [
          SiMysql,
          SiPostgresql,
          SiMongodb,
          SiSupabase,
          SiFirebase,
          SiNeo4J,
        ],
      },
      {
        title: "Cloud & DevOps Tools",
        icons: [SiMicrosoftazure, SiAmazonaws, SiGit, SiGithub],
      },
    ],
  },
  {
    title: "languages",
    info: [
      {
        title: "Python",
        Icon: SiPython,
        iconBg: "from-[#306998] to-[#FFD43B]",
        iconClass: "text-white",
      },
      {
        title: "C++",
        Icon: SiCplusplus,
        iconBg: "from-[#004482] to-[#00599C]",
        iconClass: "text-white",
      },
      {
        title: "Dart",
        Icon: SiDart,
        iconBg: "from-[#0175C2] to-[#00B4D8]",
        iconClass: "text-white",
      },
      {
        title: "PHP",
        Icon: SiPhp,
        iconBg: "from-[#777BB3] to-[#4F5B93]",
        iconClass: "text-white",
      },
      {
        title: "JavaScript",
        Icon: SiJavascript,
        iconBg: "from-[#F7DF1E] to-[#E8CA22]",
        iconClass: "text-[#323330]",
      },
      {
        title: "C",
        Icon: SiC,
        iconBg: "from-[#2a2a2a] to-[#1a1a1a]",
        iconClass: "text-white",
      },
    ],
  },
  {
    title: "achievements",
    info: [
      {
        title: "3rd Position — NASA Space Apps Challenge (Regional Level)",
        stage:
          "Achieved 3rd place at the regional level and became a Global Nominee (2026).",
      },
      {
        title: "Ignite Regional Round Qualifier — EduWrap",
        stage:
          "Qualified for the regional rounds with EduWrap, an AI-powered educational platform focused on accessible learning, certifications, and modern student engagement.",
      },
      {
        title: "3rd Position — Speed Programming Competition",
        stage:
          "Secured 3rd position in a university-level competitive programming event.",
      },
    ],
  },
  {
    title: "experience",
    info: [
      {
        title: "Laravel Developer -UltraSoft Systems",
        stage: "July 2025 - Sept 2025",
      },
      {
        title: "Remote Quatum Computer Engineer -CETQAP",
        stage: "August 2025 - Sept 2025",
      },
      {
        title: "QA Engineer - Evezone Technologies",
        stage: "May 2026 - present",
      },
    ],
  },
];

const About = () => {
  const [index, setIndex] = useState(0);
  const activeTab = aboutData[index];

  return (
    <div className="relative min-h-full w-full bg-primary/30 py-20 sm:py-24 xl:py-28 pb-28 xl:pb-20 text-center xl:text-left">
      <Circles />

      <div className="container mx-auto flex flex-col items-stretch xl:flex-row xl:items-start gap-10 xl:gap-12 px-4 sm:px-5 max-w-[1280px]">
        <div className="flex-1 flex flex-col justify-start xl:justify-center xl:min-h-[50vh] max-w-2xl mx-auto xl:mx-0 xl:max-w-[46%]">
          <motion.h2
            variants={fadeIn("right", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h2 text-balance"
          >
            Captivating <span className="text-accent">stories</span> birth
            magnificent designs.
          </motion.h2>
          <motion.div
            variants={fadeIn("right", 0.35)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="max-w-[540px] mx-auto xl:mx-0 mt-4 space-y-4 text-white/70 text-[15px] sm:text-base leading-relaxed text-pretty text-center xl:text-left"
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
        </div>

        <motion.div
          variants={fadeIn("left", 0.4)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="flex w-full flex-1 flex-col xl:max-w-[min(100%,540px)] xl:ml-auto"
        >
          <div
            role="tablist"
            aria-label="About sections"
            className="flex flex-wrap justify-center xl:justify-start gap-x-6 gap-y-3 mb-6 sm:mb-8 border-b border-white/10 pb-4"
          >
            {aboutData.map((item, itemI) => (
              <button
                type="button"
                role="tab"
                aria-selected={index === itemI}
                key={item.title}
                className={`${
                  index === itemI
                    ? "text-accent after:w-full after:bg-accent"
                    : "text-white/70 after:bg-white/40 hover:text-white"
                } relative cursor-pointer bg-transparent border-0 px-1 pb-2 text-sm font-medium capitalize tracking-wide transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-8 after:transition-all after:duration-300 sm:text-base`}
                onClick={() => setIndex(itemI)}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            className="w-full min-w-0 text-left"
          >
            {activeTab.title === "languages" ? (
              <ul className="flex flex-col gap-3 sm:gap-3.5 w-full list-none p-0 m-0">
                {activeTab.info.map((item, itemI) => (
                  <motion.li
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: itemI * 0.05,
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-center gap-4 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-md transition-[border-color,background-color] duration-300 hover:border-white/25 hover:bg-white/[0.09] sm:px-5 sm:py-4"
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br sm:h-14 sm:w-14 ${item.iconBg}`}
                    >
                      <item.Icon
                        aria-hidden
                        className={`text-2xl sm:text-[26px] ${item.iconClass ?? "text-white"}`}
                      />
                    </div>
                    <span className="text-base font-medium tracking-tight text-white sm:text-lg">
                      {item.title}
                    </span>
                  </motion.li>
                ))}
              </ul>
            ) : activeTab.title === "achievements" ? (
              <ul className="flex flex-col gap-4 sm:gap-5 w-full list-none p-0 m-0">
                {activeTab.info.map((item, itemI) => (
                  <motion.li
                    key={item.title}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: itemI * 0.06,
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] px-4 py-4 sm:px-6 sm:py-5 shadow-[0_8px_32px_-20px_rgba(0,0,0,0.6)] transition-[border-color,box-shadow] duration-300 hover:border-accent/30 hover:shadow-[0_12px_40px_-16px_rgba(241,48,36,0.12)]"
                  >
                    <h3 className="text-white font-medium text-[15px] sm:text-base leading-snug break-words">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-[15px] text-white/60 leading-relaxed break-words">
                      {item.stage}
                    </p>
                  </motion.li>
                ))}
              </ul>
            ) : activeTab.title === "experience" ? (
              <ul className="flex flex-col gap-0 w-full list-none p-0 m-0 divide-y divide-white/10">
                {activeTab.info.map((item, itemI) => (
                  <motion.li
                    key={`${item.title}-${itemI}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: itemI * 0.06,
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex flex-col gap-1.5 py-4 first:pt-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <p className="text-[15px] sm:text-base font-medium text-white/95 leading-snug break-words sm:max-w-[65%]">
                      {item.title}
                    </p>
                    <span className="text-xs sm:text-sm text-accent/90 font-medium tabular-nums shrink-0 sm:text-right">
                      {item.stage}
                    </span>
                  </motion.li>
                ))}
              </ul>
            ) : (
              <ul className="flex flex-col gap-3 sm:gap-4 w-full list-none p-0 m-0">
                {activeTab.info.map((item, itemI) => (
                  <li
                    key={itemI}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4 sm:px-5 sm:py-4 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.05]"
                  >
                    <p className="text-center text-[15px] font-medium text-white/90 sm:text-left break-words">
                      {item.title}
                    </p>
                    {item.icons?.length ? (
                      <div className="mt-3 flex flex-wrap justify-center gap-3 sm:justify-start sm:gap-x-4 border-t border-white/5 pt-3">
                        {item.icons.map((Icon, iconI) => (
                          <span
                            key={iconI}
                            className="inline-flex text-2xl text-white transition-transform duration-200 hover:scale-110 hover:text-accent"
                          >
                            <Icon aria-hidden />
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.div>
      </div>

      <motion.div
        variants={fadeIn("right", 0.25)}
        initial="hidden"
        animate="show"
        exit="hidden"
        className="pointer-events-none mt-8 flex justify-center xl:absolute xl:bottom-0 xl:left-[-370px] xl:mt-0 xl:flex xl:justify-start"
      >
        <Avatar />
      </motion.div>
    </div>
  );
};

export default About;
