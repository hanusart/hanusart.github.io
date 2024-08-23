"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import Link from "next/link";
import KonkourHonar from "./menuBar/KonkourHonar";
import AzmoonAmali from "./menuBar/AzmoonAmali";
import MoshaverehBarnamehRizi from "./menuBar/MoshaverehBarnamehRizi";
import KelasHayeMa from "./menuBar/KelasHayeMa";
import { useEffect, useState } from "react";

export default function SideNav() {
  const [signup, setSignup] = useState(false);
  const [phone, setPhone] = useState("");
  const [finalPhone, setFinalPhone] = useState("");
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
        <Image src={"/Menu.svg"} fill alt="" priority={true} />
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
            <Image priority={true} src={"/Close.svg"} fill alt="" />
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
      {signup && (
        <div className="fixed top-0 right-0 h-screen w-screen bg-[#471959BF] flex justify-center items-center z-50 text-center">
          <div className="relative bg-white w-[80vw] aspect-[8.4/4] max-w-[1100px] rounded-2xl flex flex-col items-center justify-center px-10 py-10 max-lg:h-fit">
            <div
              className="absolute top-10 left-10 max-md:top-5 max-md:left-5 w-14 max-lg:w-7 aspect-square"
              onClick={() => {
                finalPhone == "" ? setSignup(false) : setFinalPhone("");
              }}
            >
              <Image
                priority={true}
                src={
                  finalPhone == "" ? "/Close-Outline.svg" : "/Back-Outline.svg"
                }
                fill
                alt=""
                objectFit="contain"
              />
            </div>
            <div className="h-[160px] aspect-square absolute -mt-52 max-lg:h-[100px] top-28 max-lg:top-36">
              <Image
                priority={true}
                src={"/phone.png"}
                fill
                alt=""
                objectFit="contain"
              />
            </div>
            <div className="w-full">
              <div className="my-16 text-[35px] max-lg:my-10 max-lg:text-[18px] opacity-75">
                لطفا شماره موبایل خود را وارد کنید
              </div>
              {finalPhone == "" ? (
                <div className="flex gap-5 w-full justify-center max-lg:flex-col">
                  <input
                    className="w-[60%] max-lg:w-full py-5 bg-[#4719591A]"
                    type="number"
                    name="phone"
                    id=""
                    onChange={(e) => {
                      setPhone(e.target.value);
                      console.log(phone);
                    }}
                  />
                  <button
                    onClick={() => {
                      setFinalPhone(phone);
                      console.log(finalPhone);
                    }}
                    className="bg-thispurple text-[#FFE7EF] rounded-xl px-10 text-[25px] py-3"
                  >
                    تایید
                  </button>
                </div>
              ) : null}
              {finalPhone != "" ? (
                <div className="flex gap-5 max-md:gap-2 w-full px-5 max-md:px-0 justify-center">
                  <input
                    className="bg-[#4719591A]"
                    type="text"
                    min="0"
                    maxLength={1}
                  />
                  <input
                    className="bg-[#4719591A]"
                    type="text"
                    min="0"
                    maxLength={1}
                  />
                  <input
                    className="bg-[#4719591A]"
                    type="text"
                    min="0"
                    maxLength={1}
                  />
                  <input
                    className="bg-[#4719591A]"
                    type="text"
                    min="0"
                    maxLength={1}
                  />
                  <input
                    className="bg-[#4719591A]"
                    type="text"
                    min="0"
                    maxLength={1}
                  />
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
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
