"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Signup from "./Signup";
export default function TopBar() {
  const [signup, setSignup] = useState(false);
  return (
    <div className="w-full flex justify-center">
      <div className="flex text-thispurple gap-6 w-full max-w-screen-xl align-middle px-10 max-md:px-5 my-10">
        <Image priority={true} src={"/logo.png"} height={80} width={80} alt="hanus logo" />
        <form className="flex w-full">
          <input
            className="w-full bg-thisextralightpurple h-[80px] placeholder-thislightpurple px-6 rounded-r-2xl rounded-l-none text-[18px]"
            type="search"
            name="searchBox"
            id="searchBox"
            placeholder="جستجو کنید"
          ></input>
          <button
            className="bg-thisextralightpurple h-[80px] rounded-l-2xl cursor-pointer"
            type="submit"
          >
            <Image
              className="mx-7"
              src={"/search.svg"}
              height={20}
              
              priority={true}
              width={20}
              alt="search icon"
            />
          </button>
        </form>
        <div className="max-md:hidden flex gap-6 text-[20px] font-[600]">
          <Link
            href={"/"}
            className="border border-thispurple rounded-2xl w-[175px] text-center content-center"
          >
            مشاوره رایگان
          </Link>
          <button
            onClick={() => {
              setSignup(true);
            }}
            className="bg-thispink rounded-2xl w-[175px] text-center content-center"
          >
            ورود / ثبت‌نام
          </button>
          <Signup active={signup} />
        </div>
      </div>
    </div>
  );
}
