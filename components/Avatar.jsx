import Image from "next/image";

const Avatar = () => {
  return (
    <div className="pointer-events-none flex w-full max-w-[260px] select-none justify-center sm:max-w-[min(90vw,380px)] xl:max-w-[737px] xl:justify-start">
      <Image
        src="/avatar2.png"
        alt="M Asjad Kashif"
        width={737}
        height={678}
        sizes="(max-width: 1279px) 90vw, 737px"
        priority
        className="h-auto w-full translate-z-0 object-contain object-bottom"
      />
    </div>
  );
};

export default Avatar;
