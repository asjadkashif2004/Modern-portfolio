import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";

import Socials from "../components/Socials";

const Header = () => {
  const { pathname } = useRouter();
  const isHome = pathname === "/";

  return (
    <header className="absolute z-30 w-full items-center px-4 sm:px-6 md:px-10 lg:px-12 xl:px-0 xl:h-[90px]">
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-between gap-y-5 py-6 sm:py-7 lg:flex-row lg:gap-y-6 lg:py-8">
          <Link href="/" className="shrink-0">
            <Image
              src="/logo3.png"
              alt="logo"
              width={220}
              height={48}
              priority
              className="h-auto w-[min(200px,72vw)] max-w-[220px] sm:w-auto"
            />
          </Link>

          {isHome ? <Socials /> : null}
        </div>
      </div>
    </header>
  );
};

export default Header;
