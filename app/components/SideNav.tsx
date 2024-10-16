"use client";
import Image from "next/image";
import React, { ReactNode, useState } from "react";
import SignupButton from "./SignupButton";

export default function SideNav({ links }: { links: ReactNode }) {
  const [showNav, setNav] = useState(false);

  return (
    <div className="md:hidden w-full bg-navbarpink text-thispurple text-[15px] flex items-center h-[76px] px-5 justify-between">
      <button
        onClick={() => {
          setNav(!showNav);
        }}
        className="w-8 aspect-square relative"
      >
        <Image src={"/Menu.svg"} fill alt="" priority={true} />
      </button>
      <SignupButton />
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
        <div className="no-scrollbar w-screen flex flex-col gap-4 pr-2 h-fit pb-32 overflow-scroll text-thispurple max-w-screen-xl align-middle text-[20px] font-[600]">
          {links}
        </div>
      </div>
    </div>
  );
}
