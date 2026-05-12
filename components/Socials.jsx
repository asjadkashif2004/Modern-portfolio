import Link from "next/link";

import {
  RiYoutubeLine,
  RiInstagramLine,
  RiDribbbleLine,
  RiGithubLine,
  RiPinterestLine,
  RiLinkedinLine,
} from "react-icons/ri";

export const socialData = [
  {
    name: "YouTube",
    link: "https://www.youtube.com/@techmak6365",
    Icon: RiYoutubeLine,
  },
  {
    name: "Instagram",
    link: "https://instagram.com",
    Icon: RiInstagramLine,
  },
  {
    name: "Linkedin",
    link: "https://www.linkedin.com/in/muhammad-asjad-kashif-3a0866406/",
    Icon: RiLinkedinLine,
  },
  {
    name: "Github",
    link: "https://github.com/asjadkashif2004",
    Icon: RiGithubLine,
  },
];

const Socials = () => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-base sm:gap-x-5 sm:text-lg">
      {socialData.map((social, i) => (
        <Link
          key={i}
          title={social.name}
          href={social.link}
          target="_blank"
          rel="noreferrer noopener"
          className={`${
            social.name === "Github"
              ? "bg-accent rounded-full p-[5px] hover:text-white"
              : "hover:text-accent"
          } transition-all duration-300`}
        >
          <social.Icon aria-hidden />
          <span className="sr-only">{social.name}</span>
        </Link>
      ))}
    </div>
  );
};

export default Socials;
