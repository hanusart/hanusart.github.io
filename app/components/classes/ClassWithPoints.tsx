"use client";
import Link from "next/link";
import Image from "next/image";
import MoreInfoModule from "./MoreInfoModule";
import { useState } from "react";
export default function ClassWithPoints({
  title,
  desc,
  imgsrc,
  tName,
  jalasat,
  hours,
  price,
  infoLink,
  sabtNameLink,
  support,
  colorCode,
}: {
  title: any;
  desc: any;
  imgsrc: string;
  tName: string;
  jalasat: string;
  hours: string;
  price: string;
  infoLink: string;
  sabtNameLink: string;
  support: string;
  colorCode: string;
}) {
  const [showModule, setModule] = useState(false);
  function closeFunc() {
    console.log("wefwfw");
    setModule(false);
  }
  return (
    <>
      {showModule && (
        <MoreInfoModule
          title={title}
          desc={desc}
          imgsrc={imgsrc}
          tName={tName}
          jalasat={jalasat}
          hours={hours}
          support={support}
          price={price}
          sabtNameLink=""
          colorCode={colorCode}
          closeFunc={closeFunc}
        />
      )}
      <div
        className={`relative  w-full h-fit rounded-2xl flex px-10 max-md:px-5 py-20 max-md:py-5 max-w-screen-xl items-center max-md:flex-col-reverse ${colorCode}`}
      >
        <div className="flex flex-col text-right justify-around mx-10 min-h-[550px] max-md:w-full">
          <div>
            <div className="absolute text-[60px] font-[600] md:text-nowrap top-20 max-md:relative max-md:text-[30px] w-full max-md:text-center">
              {title}
            </div>
            <div className="text-[30px] font-[400] w-[620px] opacity-50 mt-32 max-md:text-[18px] max-md:w-full max-md:text-center">
              {desc}
            </div>
          </div>
          <div className="my-10">
            <div className="flex flex-col gap-2 mr-4">
              <Points text={tName} imgsrc={"/pictures/icons/teacher.svg"} />
              <Points text={jalasat} imgsrc={"/pictures/icons/clock.svg"} />
              <Points
                text={hours}
                imgsrc="/pictures/icons/calendarpurple.svg"
              />
              <Points text={support} imgsrc="/pictures/icons/userheadset.svg" />
            </div>
          </div>
          <div className="w-full flex mb-36 mt-4 max-md:mb-10 gap-2 items-end max-md:mt-0 max-md:justify-center">
            <span className="text-[50px] font-[700]  leading-7 max-md:text-[35px] max-md:leading-5">
              {price}
            </span>
            <span className="text-[25px] font-[600] leading-3 max-md:text-[20px]">
              تومان
            </span>
          </div>

          <div className="flex items-center text-[30px] gap-x-5 gap-y-5 font-[600] md:absolute md:bottom-20 max-md:text-[20px] max-md:flex-col text-nowrap">
            <div
              className="text-[25px] font-[600] opacity-75 mt-3 max-md:mt-0 underline max-md:text-[18px] md:hidden"
              onClick={() => {
                setModule(true);
              }}
            >
              مشاهده اطلاعات بیشتر دوره
            </div>
            <Link
              className="bg-thispurple px-6 rounded-xl w-[482px] text-thispink h-[80px] flex justify-center items-center max-md:w-full max-md:h-fit py-4"
              href={""}
              onClick={() => {
                console.log("here");
              }}
            >
              ثبت‌نام کلاس
            </Link>
            <div
              className="max-md:hidden border-2 px-6 border-thispurple rounded-xl w-[277px] h-[80px] flex  justify-center items-center max-md:w-full max-md:h-fit py-3"
              onClick={() => {
                setModule(true);
              }}
            >
              اطلاعات بیشتر
            </div>
          </div>
        </div>
        <div className="w-[580px] max-md:w-[80%] aspect-square relative -ml-20 max-md:ml-0 max-md:-mt-20 max-md:-mb-16">
          <Image
            priority={true}
            src={process.env.NEXT_PUBLIC_API_URL + imgsrc}
            fill
            alt=""
            className="object-contain"
          />
        </div>
      </div>
    </>
  );
}
function Points({ text, imgsrc }: { text: string; imgsrc: string }) {
  return (
    <div className="flex items-start gap-5 mt-5 max-md:mt-3 max-md:gap-3">
      <div className="h-8 max-md:h-5 max-md:mt-0.5 aspect-square relative">
        <Image priority={true} src={imgsrc} fill alt="" />
      </div>
      <div className="text-[30px] leading-8 font-[500] max-md:text-[16px] max-md:leading-6">
        {text}
      </div>
    </div>
  );
}
