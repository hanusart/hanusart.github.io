"use client";
import React from "react";
import { createUseStyles } from "react-jss";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
export default function Moshaver({
  name,
  imgsrc,
  university,
  field,
  resumeLink,
  colorCode,
}: {
  name: string;
  imgsrc: string;
  university: string;
  field: string;
  resumeLink: string;
  colorCode: string;
}) {
  // const useStyles = createUseStyles({
  //   hover: {
  //     backgroundColor: colorCode,
  //   },
  // });
  // const classes = useStyles();
  // const ref = useRef<HTMLAnchorElement>(null);
  // const handleMouseOver = () => {
  //   if (ref.current) {
  //     ref.current.style.backgroundColor = colorCode;
  //     ref.current.style.borderColor = colorCode;
  //   }
  // };

  // const handleMouseOut = () => {
  //   if (ref.current) {
  //     ref.current.style.backgroundColor = "";
  //     ref.current.style.borderColor = "";
  //   }
  // };
  return (
    <div className="group md:mb-52 max-md:mb-48">
      <div className="h-[250px] relative aspect-square max-md:h-[150px]">
        <div
          className="h-full w-full absolute z-50 mix-blend-color -mb-[250px] rounded-full"
          style={{ backgroundColor: colorCode + "3F" }}
        ></div>
        <Image
          style={{ backgroundColor: colorCode + "3F" }}
          className="rounded-full"
          src={process.env.NEXT_PUBLIC_API_URL + imgsrc}
          priority={true}
          fill
          alt=""
        />
      </div>
      <div
        className="flex flex-col mr-10 border-r-[3px] pr-5 m-[-60px] absolute z-10 max-md:mr-5"
        style={{ borderColor: colorCode }}
      >
        <div className="h-[80px] w-1"></div>
        <div className="text-[27px] font-[600] max-md:text-[18px]">{name}</div>
        <div className="text-[20px] font-[400] max-md:text-[15px] opacity-50 mt-2">
          {university}
        </div>
        <div className="max-md:w-32 text-[20px] font-[400] max-md:text-[15px] opacity-50 h-0 overflow-y-hidden md:group-hover:h-7 md:group-hover:mt-4 max-md:h-7 max-md:mt-2">
          {field}
        </div>
        {/* <Link
          ref={ref}
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
          className="text-[14px] max-md:text-[12px] px-5 rounded-full w-fit h-0 overflow-hidden md:group-hover:mt-4 md:group-hover:py-2 md:group-hover:h-fit md:group-hover:border-[0.5px] max-md:mt-2 max-md:py-1 max-md:px-3 max-md:h-fit max-md:border-[0.5px] border-thispurple"
          href={resumeLink}
        >
          مشاهده رزومه
          <span className="max-md:hidden"> مشاور</span>
        </Link> */}
      </div>
    </div>
  );
}
