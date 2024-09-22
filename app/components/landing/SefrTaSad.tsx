import Image from "next/image";
import Link from "next/link";
import { ErtebatBaMoshaver, KharidPKG } from "@/Data/buttonLinks";
export default function SefrTaSad() {
  return (
    <div className="flex flex-col items-center justify-center bg-[#7DBEFF1A] w-screen py-20 max-md:py-10 md:mt-20">
      <div className="flex gap-x-12 items-center max-md:flex-col-reverse">
        <div className="w-[650px] max-md:w-full max-md:px-10">
          <div className="text-[48px] font-[600] max-md:text-[32px] max-md:text-center">
            پکیج صفر تا صد کنکور هنر
          </div>
          <div className="text-thislightpurple text-[35px] font-[400] mt-8 w-[600px] max-md:w-full max-md:text-[24px] max-md:text-center">
            فقط{" "}
            <span className="font-[600] text-thispurple ">
              با روزی ۹۰ دقیقه
            </span>{" "}
            مطالعه و دیدن ویدئوها، به بهترین نتیجه در کنکور هنر خواهید رسید.
          </div>
          <div className="flex flex-col mt-10 gap-y-7">
            <Points
              text="محتوای کامل  ویدئویی ۴ درس کنکور هنر"
              imgsrc="/play-alt.svg"
            />
            <Points
              text="۱۸۵ جلسه تدریس بر اساس متود‌های مدرن آموزشی"
              imgsrc="/book.svg"
            />
            <Points
              text="۹۰ دقیقه آموزش به صورت روزانه با بازدهی بالا "
              imgsrc="/clock-three.svg"
            />
          </div>
        </div>
        <div className="w-[500px] aspect-square relative max-md:w-[60vw] max-md:-mt-20">
          <Image
            priority={true}
            src={"/konkour.png"}
            fill
            alt=""
            className="object-contain"
          />
        </div>
      </div>
      <div className="flex text-[30px] gap-x-5 gap-y-2 font-[600] max-md:text-[20px] max-md:flex-col text-nowrap mt-10 max-md:w-full px-10">
        <Link
          className="bg-thispurple px-6 rounded-xl w-[320px] text-thispink h-[80px] flex justify-center items-center max-md:w-full max-md:h-fit py-4"
          href={KharidPKG.link}
        >
          {KharidPKG.name}
        </Link>
        <Link
          className="border-2 px-6 border-thispurple rounded-xl w-[210px] h-[80px] flex  justify-center items-center max-md:w-full max-md:h-fit py-3"
          href={ErtebatBaMoshaver.link}
        >
          {ErtebatBaMoshaver.name}
        </Link>
      </div>
    </div>
  );
}
function Points({ text, imgsrc }: { text: string; imgsrc: string }) {
  return (
    <div className="flex gap-5 items-center w-full">
      <div className="h-[30px] aspect-square relative max-md:h-[25px]">
        <Image priority={true} src={imgsrc} fill alt="" className="object-contain" />
      </div>
      <div className="text-[30px] font-[500] max-md:text-[20px]">{text}</div>
    </div>
  );
}
