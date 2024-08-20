"use client";
import React from "react";
import { createUseStyles } from "react-jss";
import Image from "next/image";
import Link from "next/link";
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
  const useStyles = createUseStyles({
    hover: {
      backgroundColor: colorCode,
    },
  });
  const classes = useStyles();
  return (
    <div className="group max-md:scale-[60%] max-md:-mx-[60px] max-md:mb-12">
      <div className="h-[250px] w-[250px] absolute mix-blend-color -mb-[250px] rounded-full"></div>
      <Image
        style={{ backgroundColor: colorCode + "3F" }}
        className="rounded-full"
        src={imgsrc}
        priority={true}
        height={250}
        width={250}
        alt=""
      />
      <div
        className="flex flex-col mr-10 border-r-[3px] pr-5 m-[-60px] absolute z-10 "
        style={{ borderColor: colorCode }}
      >
        <div className="h-[80px] w-1"></div>
        <div className="text-[27px] font-[600]">{name}</div>
        <div className="text-[20px] font-[400] opacity-50 mt-2">
          {university}
        </div>
        <div className="text-[20px] font-[400] opacity-50 h-0 overflow-hidden group-hover:h-7 group-hover:mt-4 max-md:h-7 max-md:mt-4">
          {field}
        </div>
        <Link
          className={`${classes.hover} text-[14px] px-5 rounded-full w-fit h-0 overflow-hidden group-hover:mt-4 group-hover:py-2 group-hover:h-fit group-hover:border-[0.5px] max-md:mt-4 max-md:py-2 max-md:h-fit max-md:border-[0.5px] border-thispurple`}
          href={resumeLink}
        >
          مشاهده رزومه مشاور
        </Link>
      </div>
    </div>
  );
}
