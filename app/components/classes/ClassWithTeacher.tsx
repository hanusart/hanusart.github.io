"use client";
import Link from "next/link";
import Image from "next/image";
import MoreInfoModule from "./MoreInfoModule";
import { useState } from "react";
import { startPayment } from "@/app/actions";
import { payClass } from "@/services/payment";
export default function ClassWithTeacher({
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
  tImgSrc,
  tResumeLink,
  username,
  token,
  id,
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
  tImgSrc: string;
  tResumeLink: string;
  username: string;
  token?: string;
  id: number;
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
        className={
          "flex flex-col gap-y-10 max-md:gap-y-6 bg-thislightgreen rounded-2xl w-[48%] max-md:w-full p-10 max-md:p-5 max-w-screen-xl mb-12 items-center text-thisdarkgreen"
        }
      >
        <div className="w-[300px] max-md:w-[80%] relative aspect-square -mt-24">
          <Image
            priority={true}
            src={process.env.NEXT_PUBLIC_API_URL + imgsrc}
            fill
            alt=""
          />
        </div>
        <div className="flex flex-col gap-6 items-center w-full">
          <div className="text-[40px] font-[600] text-center max-md:text-[25px]">
            {title}
          </div>
          <div className="flex items-center justify-between w-full px-10 max-md:px-0 max-md:flex-col">
            <div className="flex items-center gap-3">
              <div className="relative w-[50px] max-md:w-[40px] aspect-square bg-[#ACC86680] rounded-full overflow-hidden">
                <Image
                  priority={true}
                  src={process.env.NEXT_PUBLIC_API_URL + tImgSrc}
                  fill
                  alt={tName}
                />
              </div>
              <span className="text-[25px] font-[600] w-fit max-md:text-[18px]">
                {tName}
              </span>
            </div>
            <Link
              href={tResumeLink}
              className="max-md:hidden border border-thisdarkgreen text-[16px] px-5 py-0.5 h-fit rounded-full hover:bg-thisdarkgreen hover:text-thislightgreen max-md:"
            >
              رزومه استاد
            </Link>
          </div>
        </div>
        <div className="flex gap-5 items-center">
          <div className="h-8 max-md:h-6 aspect-square relative">
            <Image
              priority={true}
              src={"/pictures/icons/clockgreen.svg"}
              fill
              alt=""
              className="object-contain"
            />
          </div>
          <div className="text-[25px] font-[500] max-md:text-[18px]">
            {hours}
          </div>
        </div>
        <div className="mt-3 flex gap-2 items-end max-md:mt-0">
          <span className="text-[50px] font-[700]  leading-7 max-md:text-[35px] max-md:leading-5">
            {price}
          </span>
          <span className="text-[25px] font-[600] leading-3 max-md:text-[20px]">
            تومان
          </span>
        </div>
        <div
          className="text-[25px] font-[600] opacity-75 mt-3 max-md:mt-0 underline max-md:text-[18px]"
          onClick={() => {
            setModule(true);
          }}
        >
          مشاهده اطلاعات بیشتر دوره
        </div>
        <button
          onClick={async () => {
            console.log("registering a class", id);
            if (!username || !token) {
              alert("لطفا ابتدا وارد شوید");
              return;
            }
            const data = await payClass(token, id);
            if (data.url) {
              document.location = data.url;
            }
          }}
          className="text-[30px] bg-thisdarkgreen px-6 rounded-xl w-full text-thislightgreen h-[80px] flex justify-center items-center max-md:w-full max-md:h-fit py-4 max-md:text-[20px]"
        >
          ثبت‌نام کلاس
        </button>
      </div>
    </>
  );
}
// function Points({ text, imgsrc }: { text: string; imgsrc: string }) {
//   return (
//     <div className="flex gap-5 items-center">
//       <Image src={imgsrc} width={30} height={30} alt="" />
//       <div className="text-[25px] font-[500]">{text}</div>
//     </div>
//   );
// }
