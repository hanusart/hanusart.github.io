"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import Link from "next/link";

import KonkourHonar from "./menuBar/KonkourHonar";
import AzmoonAmali from "./menuBar/AzmoonAmali";
import MoshaverehBarnamehRizi from "./menuBar/MoshaverehBarnamehRizi";
import KelasHayeMa from "./menuBar/KelasHayeMa";

export default function NavBar() {
  return (
    <div className="max-md:hidden w-full bg-navbarpink text-thispurple text-[15px] flex justify-center h-[76px]">
      <div className="flex text-thispurple gap-6 w-full max-w-screen-xl align-middle px-10 justify-between text-[20px] font-[600]">
        <NavItems where="/" text={"خانه"} />
        <NavCat text={"کنکور هنر"} menu={<KonkourHonar />} />
        <NavCat text={"آزمون عملی"} menu={<AzmoonAmali />} />
        <NavCat text={"کلاس‌های ما"} menu={<KelasHayeMa />} />
        <NavCat
          text={"مشاوره و برنامه‌ریزی"}
          menu={<MoshaverehBarnamehRizi />}
        />
        <NavItems where="/ranks" text={"رتبه‌های برتر"} />
        <NavItems where="/blog" text={"بلاگ"} />
        <NavItems where="/store" text={"فروشگاه"} />
        <NavItems where="/about" text={"درباره ما"} />
        <NavItems where="/contact" text={"تماس با ما"} />
      </div>
    </div>
  );
}

function NavItems({ text, where }: { text: string; where: string }) {
  const pathName = usePathname();
  return (
    <Link
      href={where}
      className={clsx(
        "flex items-center hover:border-b-2 cursor-pointer border-thispurple align-middle text-thislightpurple hover:text-thispurple",
        { "text-thispurple border-b-2": pathName == where }
      )}
    >
      <span>{text}</span>
    </Link>
  );
}
function NavCat({ text, menu }: { text: string; menu: any }) {
  return (
    <div className="group relative flex flex-col">
      <div className="flex items-center cursor-pointer gap-2 text-thislightpurple hover:text-thispurple h-full">
        <span>{text}</span>
        <Image
          className="mt-2"
          src={"/arrow.svg"}
          height={6}
          width={10}
          priority={true}
          alt=""
        />
      </div>
      <span className="hidden group-hover:block">{menu}</span>
    </div>
  );
}
