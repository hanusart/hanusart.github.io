"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import Link from "next/link";
import Show from "./menuBar/Show";
import KonkourHonar from "./menuBar/KonkourHonar";
import AzmoonAmali from "./menuBar/AzmoonAmali";
import MoshaverehBarnamehRizi from "./menuBar/MoshaverehBarnamehRizi";
import KelasHayeMa from "./menuBar/KelasHayeMa";
import { useEffect, useState } from "react";
import Signup from "./Signup";

export default function SideNav() {
  const [signup, setSignup] = useState(false);
  function NavItems({ text, where }: { text: string; where: string }) {
    const pathName = usePathname();
    return (
      <Link
        onClick={() => {
          setNav(false);
        }}
        href={where}
        className={clsx(
          "flex items-center cursor-pointer border-thispurple align-middle text-thislightpurple",
          { "text-thispurple": pathName == where }
        )}
      >
        <span>{text}</span>
      </Link>
    );
  }
  const [showNav, setNav] = useState(false);
  return (
    <div className="md:hidden w-full bg-navbarpink text-thispurple text-[15px] flex items-center h-[76px] px-5 justify-between">
      <button
        className="w-8 aspect-square relative"
        onClick={() => {
          setNav((current) => !current);
        }}
      >
        <Image src={"/Menu.svg"} fill alt=""  priority={true} />
      </button>
      <button
        onClick={() => {
          setSignup(true);
        }}
        className="bg-thispurple text-thispink rounded-xl w-[175px] text-center content-center h-fit py-3 text-[18px]"
      >
        ورود / ثبت‌نام
      </button>
      <div
        className={`${
          showNav ? "w-[100%]" : "w-[0%]"
        } h-screen fixed overflow-x-hidden z-50 right-0 top-0 bg-navbarpink`}
      >
        <div className="w-full p-10">
          <div
            className="w-10 aspect-square relative"
            onClick={() => {
              setNav((current) => !current);
            }}
          >
            <Image  priority={true} src={"/Close.svg"} fill alt="" />
          </div>
        </div>
        <div className="w-screen flex flex-col gap-4 h-fit pb-32 overflow-scroll text-thispurple max-w-screen-xl align-middle px-10 text-[20px] font-[600]">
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
      <Signup active={signup} />
    </div>
  );
}
function NavCat({ text, menu }: { text: string; menu: any }) {
  return (
    <div className="group relative flex flex-col w-fit">
      <div className="flex items-center cursor-pointer gap-2 text-thislightpurple hover:text-thispurple h-full">
        <span>{text}</span>
        <Image
          className="mt-2"
          src={"/arrow.svg"}
          priority={true}
          height={6}
          width={10}
          alt=""
        />
      </div>
      <span className="hidden group-hover:block">{menu}</span>
    </div>
  );
}
